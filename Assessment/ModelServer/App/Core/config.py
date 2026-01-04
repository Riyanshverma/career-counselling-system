import os
from dotenv import load_dotenv

load_dotenv()

def _get_int(name: str, default: int) -> int:
    try:
        return int(os.getenv(name, str(default)))
    except Exception:
        return default

def _get_float(name: str, default: float) -> float:
    try:
        return float(os.getenv(name, str(default)))
    except Exception:
        return default

class Settings:
    OPENROUTER_API_KEY: str = os.getenv("OPENROUTER_API_KEY")
    OPENROUTER_BASE_URL: str = os.getenv("OPENROUTER_BASE_URL")
    CORS_ORIGIN: str = os.getenv("CORS_ORIGIN")
    KNOWLEDGE_BASE_PATH: str = os.getenv("KNOWLEDGE_BASE_PATH")
    CHROMA_PERSIST_DIR: str = os.getenv("CHROMA_PERSIST_DIR")
    EMBEDDINGS_MODEL: str = os.getenv("EMBEDDINGS_MODEL")
    RETRIEVER_SEARCH_TYPE: str = os.getenv("RETRIEVER_SEARCH_TYPE")
    RETRIEVER_K: int = _get_int("RETRIEVER_K", 8)
    RETRIEVER_FETCH_K: int = _get_int("RETRIEVER_FETCH_K", 30)
    RETRIEVER_LAMBDA_MULT: float = _get_float("RETRIEVER_LAMBDA_MULT", 0.5)
    NORMALIZER_MODEL: str = os.getenv("NORMALIZER_MODEL")
    SELECTOR_MODEL: str = os.getenv("SELECTOR_MODEL")
    PORT: int = _get_int("PORT", 8001)

settings = Settings()