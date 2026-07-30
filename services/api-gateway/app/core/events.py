import json
import logging
import aio_pika
from app.core.config import settings

logger = logging.getLogger("OmniPulse_Gateway_Events")

class EventPublisher:
    def __init__(self):
        self.connection = None
        self.channel = None

    async def connect(self):
        try:
            self.connection = await aio_pika.connect_robust(settings.RABBITMQ_URL)
            self.channel = await self.connection.channel()
            logger.info("RabbitMQ bağlantısı başarıyla kuruldu.")
        except Exception as e:
            logger.error(f"RabbitMQ bağlantı hatası: {e}")

    async def close(self):
        if self.connection and not self.connection.is_closed:
            await self.connection.close()

    async def publish_event(self, routing_key: str, message: dict):
        if not self.channel or self.channel.is_closed:
            await self.connect()
        
        await self.channel.default_exchange.publish(
            aio_pika.Message(body=json.dumps(message).encode("utf-8")),
            routing_key=routing_key
        )

event_publisher = EventPublisher()