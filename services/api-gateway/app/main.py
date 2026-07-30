import uuid
import logging
from contextlib import asynccontextmanager
from typing import Dict, Any

from fastapi import FastAPI, UploadFile, File, status, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.core.config import settings
from app.core.events import event_publisher
from app.core.storage import storage_client
from app.core.rag import rag_service

# --- 1. Loglama (Observability) ---
logging.basicConfig(
    level=logging.INFO, 
    format="%(asctime)s - [%(levelname)s] - %(name)s - %(message)s"
)
logger = logging.getLogger("OmniPulse_API_Gateway")

# --- 2. Pydantic Veri Modelleri (Data Validation & OpenAPI) ---
class QueryRequest(BaseModel):
    prompt: str = Field(..., min_length=2, description="Kullanıcının RAG motoruna soracağı soru")

class HealthResponse(BaseModel):
    status: str
    service: str
    version: str

class UploadResponse(BaseModel):
    message: str
    document_id: str
    file_name: str
    status: str

# --- 3. Yaşam Döngüsü (Lifespan) Yönetimi ---
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("OmniPulse API Gateway başlatılıyor... RabbitMQ Event Broker'a bağlanılıyor.")
    try:
        await event_publisher.connect()
        yield
    finally:
        logger.info("OmniPulse API Gateway kapatılıyor... RabbitMQ bağlantısı güvenle kesiliyor.")
        await event_publisher.close()

# --- 4. API Tanımı ---
app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="OmniPulse AI - Event-Driven, On-Premise AI Operating System",
    openapi_url="/api/v1/openapi.json",
    lifespan=lifespan
)

# --- 5. Güvenlik ve CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=getattr(settings, "CORS_ORIGINS", ["*"]), # Canlıda env'den okunmalı
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- 6. Uç Noktalar (Endpoints) ---

@app.get("/health", response_model=HealthResponse, status_code=status.HTTP_200_OK)
async def health_check():
    """Sistemin ayakta olup olmadığını kontrol eder."""
    return HealthResponse(
        status="healthy",
        service=settings.PROJECT_NAME,
        version=settings.VERSION
    )

@app.post("/api/v1/documents/upload", response_model=UploadResponse, status_code=status.HTTP_202_ACCEPTED)
async def upload_document(file: UploadFile = File(...)):
    """MinIO (Storage) katmanına dosya yükler ve RabbitMQ (Queue) üzerinden Worker'ı tetikler."""
    if not file.filename:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Dosya adı bulunamadı.")

    try:
        content = await file.read()
        doc_id = f"doc-{uuid.uuid4().hex[:8]}"
        object_name = f"{doc_id}_{file.filename}"
        
        logger.info(f"[MINIO] Dosya yükleniyor: {object_name}")
        storage_client.upload_file(
            object_name=object_name,
            file_data=content,
            content_type=file.content_type or "application/octet-stream"
        )

        event_payload = {
            "event_type": "DOCUMENT_INGEST_REQUESTED",
            "document_id": doc_id,
            "file_name": file.filename,
            "object_name": object_name
        }
        
        logger.info(f"[RABBITMQ] Event fırlatılıyor: {doc_id} -> ingestion_queue")
        await event_publisher.publish_event(
            routing_key="ingestion_queue",
            message=event_payload
        )

        return UploadResponse(
            message="Doküman başarıyla yüklendi ve işleme kuyruğuna alındı.",
            document_id=doc_id,
            file_name=file.filename,
            status="QUEUED"
        )
    except Exception as e:
        logger.error(f"Dosya işleme hatası: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail="Sunucu kaynaklı bir hata oluştu. Lütfen logları kontrol edin."
        )
    finally:
        await file.close() # Bellek (RAM) sızıntısını önlemek için hayati önem taşır.

@app.post("/api/v1/chat/query", status_code=status.HTTP_200_OK)
async def ask_rag_question(body: QueryRequest):
    """
    Soruyu vektörleştirir, pgvector'den Context (Bağlam) çeker ve Ollama'ya besleyip yanıt döner.
    """
    logger.info(f"[RAG ENGINE] Sorgu alındı: {body.prompt[:50]}...")
    
    try:
        result = await rag_service.generate_response(body.prompt)
        return result
    except Exception as e:
        logger.error(f"Yapay Zeka Motoru Hatası: {str(e)}", exc_info=True)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, 
            detail="Yerel LLM (Ollama) motoru yanıt üretemedi."
        )