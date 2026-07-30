import io
import logging
from minio import Minio
from app.core.config import settings

logger = logging.getLogger("OmniPulse_Gateway_Storage")

class MinIOStorage:
    def __init__(self):
        self.client = Minio(
            endpoint=settings.MINIO_ENDPOINT,
            access_key=settings.MINIO_ACCESS_KEY,
            secret_key=settings.MINIO_SECRET_KEY,
            secure=False
        )
        self.bucket_name = "omnipulse-documents"
        self._ensure_bucket()

    def _ensure_bucket(self):
        try:
            if not self.client.bucket_exists(self.bucket_name):
                self.client.make_bucket(self.bucket_name)
                logger.info(f"MinIO Bucket '{self.bucket_name}' oluşturuldu.")
        except Exception as e:
            logger.error(f"MinIO Bucket doğrulama hatası: {e}")

    def upload_file(self, object_name: str, file_data: bytes, content_type: str) -> str:
        self.client.put_object(
            bucket_name=self.bucket_name,
            object_name=object_name,
            data=io.BytesIO(file_data),
            length=len(file_data),
            content_type=content_type
        )
        logger.info(f"Dosya MinIO'ya yüklendi: {object_name}")
        return object_name

storage_client = MinIOStorage()