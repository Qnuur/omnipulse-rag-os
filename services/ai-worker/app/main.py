import asyncio
import json
import logging
import aio_pika

# Docker WORKDIR izolasyonuna uygun importlar
from core.config import settings
from core.db import engine, get_db_session
from core.storage import worker_storage
from rag.models import Base, DocumentChunk
from rag.embedder import embedder
from rag.parser import parse_and_chunk_file

logging.basicConfig(level=logging.INFO, format="%(asctime)s - [%(levelname)s] - %(name)s - %(message)s")
logger = logging.getLogger("OmniPulse_Worker")

async def init_db():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    logger.info("PostgreSQL (pgvector) şemaları doğrulandı.")

async def process_message(message: aio_pika.abc.AbstractIncomingMessage):
    async with message.process():
        payload = json.loads(message.body.decode("utf-8"))
        logger.info(f"YENİ EVENT YAKALANDI: {payload}")
        
        doc_id = payload.get("document_id")
        file_name = payload.get("file_name")
        object_name = payload.get("object_name")

        logger.info(f"MinIO'dan indiriliyor: {object_name}")
        file_bytes = worker_storage.download_file(object_name)

        chunks = parse_and_chunk_file(file_bytes, file_name)
        logger.info(f"Doküman parçalandı: {len(chunks)} chunk.")

        async for session in get_db_session():
            for chunk_text in chunks:
                vector = embedder.generate_embedding(chunk_text)
                new_chunk = DocumentChunk(
                    document_id=doc_id,
                    content=chunk_text,
                    embedding=vector
                )
                session.add(new_chunk)
            await session.commit()
            break
        
        logger.info(f"BAŞARILI: {file_name} vektörleştirildi ve pgvector'e yazıldı!")

async def main():
    await init_db()
    connection = await aio_pika.connect_robust(settings.RABBITMQ_URL)
    channel = await connection.channel()
    queue = await channel.declare_queue("ingestion_queue", auto_delete=False)
    
    logger.info("OmniPulse AI Worker Başlatıldı. RabbitMQ dinleniyor...")
    await queue.consume(process_message)
    await asyncio.Future()

if __name__ == "__main__":
    asyncio.run(main())