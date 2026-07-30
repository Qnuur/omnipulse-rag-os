from sqlalchemy.orm import declarative_base, mapped_column
from sqlalchemy import Column, Integer, String, Text
from pgvector.sqlalchemy import Vector

Base = declarative_base()

class DocumentChunk(Base):
    __tablename__ = "document_chunks"
    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(String, index=True)
    content = Column(Text)
    embedding = mapped_column(Vector(384))