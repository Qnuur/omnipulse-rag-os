import os
import logging
from minio import Minio

logger = logging.getLogger("OmniPulse_Worker_Storage")

class WorkerStorage:
    def __init__(self):
        minio_endpoint = os.getenv("MINIO_ENDPOINT", "minio:9000")
        access_key = os.getenv("MINIO_ACCESS_KEY", "admin")
        secret_key = os.getenv("MINIO_SECRET_KEY", "SuperSecretPass123!")

        self.client = Minio(
            endpoint=minio_endpoint,
            access_key=access_key,
            secret_key=secret_key,
            secure=False
        )
        self.bucket_name = "omnipulse-documents"

    def download_file(self, object_name: str) -> bytes:
        response = self.client.get_object(self.bucket_name, object_name)
        try:
            return response.read()
        finally:
            response.close()
            response.release_conn()

worker_storage = WorkerStorage()