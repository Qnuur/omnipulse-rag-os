from sentence_transformers import SentenceTransformer

class Embedder:
    def __init__(self):
        # 384 boyutlu vektör çıkaran hafif ve hızlı model
        self.model = SentenceTransformer("sentence-transformers/all-MiniLM-L6-v2")
    
    def generate_embedding(self, text: str):
        return self.model.encode(text).tolist()

embedder = Embedder()