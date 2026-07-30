🚀 OmniPulse AI — On-Premise Event-Driven RAG OS

📌 PROJE ÖZETİ
OmniPulse AI, şirketlerin ve araştırmacıların hassas verilerini dış bulut servislerine sızdırmadan (zero data leakage) kendi altyapılarında (On-Premise / Edge) çalıştırabilecekleri; olay odaklı (event-driven), çoklu modlu (multimodal) ve RAG (Retrieval-Augmented Generation) tabanlı otonom bir yapay zeka işletim sistemidir. Tüm mimari $0 bütçe prensibiyle tamamen açık kaynaklı teknolojiler ve Docker konteynerleri kullanılarak kurgulanmıştır.

🛠️ KULLANILAN TEKNOLOJİLER VE MİMARİ YIĞIN (TECH STACK)

1. Yapay Zeka & LLM Motoru (Local AI Engine)
• Ollama (Llama 3 / Phi-3): Yerel LLM çıkarım ve sentez motoru (GCP Vertex AI / AWS Bedrock muadili).
• HuggingFace & Sentence-Transformers (BERT): Metinleri ve belgeleri vektör uzayına taşıyan yerel embedding modelleri.

2. Veritabanı & Vektör Arama (Database & Vector Search)
• PostgreSQL + pgvector: İlişkisel veri yönetimi ve yüksek performanslı vektör (semantic) arama motoru (GCP Cloud SQL muadili).

3. Olay Yönetimi & Mesaj Kuyruğu (Event-Driven & Queue)
• RabbitMQ: Ağır vektörizasyon ve RAG işlemlerini arka plana alarak asenkron (async) işleyen mesaj ve görev kuyruğu (GCP Pub/Sub / AWS SQS muadili).

4. Nesne Depolama (Object Storage)
• MinIO: Dokümanların ve görsellerin güvenli şekilde saklandığı S3 uyumlu yerel depolama çözümü (GCP Cloud Storage / AWS S3 muadili).

5. Arka Yüz & API Gateway (Backend)
• Python FastAPI: Asenkron (async/await), tip güvenli (type hints) ve yüksek hızlı REST API gateway mimarisi.

6. Ön Yüz & Kullanıcı Arayüzü (Frontend)
• React & Next.js: Modern, modüler ve performanslı kullanıcı arayüzü.
• Tailwind CSS & Lucide Icons: Apple Vision Pro estetiğinde, 3D tilt efektli, dinamik ışıklı ve ferah (crystal-glass) nöral çalışma alanı tasarımı.

7. DevOps & Konteyner Orkestrasyonu
• Docker & Docker Compose: Tüm servislerin (Postgres, RabbitMQ, MinIO, FastAPI, Frontend) izole ve tek komutla çalışmasını sağlayan orkestrasyon altyapısı.
• GitHub & Git: Versiyon kontrolü, güvenli `.gitignore` mimarisi ve kod arşivleme.

💡 ÖNE ÇIKAN MİMARİ ÖZELLİKLER
• %100 Veri Gizliliği: Hiçbir veri dış ortama veya ücretli API'lere (OpenAI vb.) gitmez.
• Asenkron Mimari: RabbitMQ ile API kilitlenmeleri önlenir, işlemler arka plan worker'larına devredilir.
• Canlı Token Akışı (Streaming): Yanıtlar ekrana kelime kelime akar (Terminal hissi).
• Gerçek Zamanlı Telemetri: Yanıt gecikmesi (latency), token hızı (tokens/sec) ve sistem servis durumları anlık izlenebilir.
