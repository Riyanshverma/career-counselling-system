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
    OPENROUTER_API_KEY: str = os.getenv("OPENROUTER_API_KEY", "")
    OPENROUTER_BASE_URL: str = os.getenv("OPENROUTER_BASE_URL", "https://openrouter.ai/api/v1")

    KNOWLEDGE_BASE_PATH: str = os.getenv("KNOWLEDGE_BASE_PATH", "../Assessment/knowledge-base.txt")
    CHROMA_PERSIST_DIR: str = os.getenv("CHROMA_PERSIST_DIR", "../Assessment/chroma_db")

    EMBEDDINGS_MODEL: str = os.getenv("EMBEDDINGS_MODEL", "sentence-transformers/all-MiniLM-L6-v2")

    RETRIEVER_SEARCH_TYPE: str = os.getenv("RETRIEVER_SEARCH_TYPE", "mmr")
    RETRIEVER_K: int = _get_int("RETRIEVER_K", 8)
    RETRIEVER_FETCH_K: int = _get_int("RETRIEVER_FETCH_K", 30)
    RETRIEVER_LAMBDA_MULT: float = _get_float("RETRIEVER_LAMBDA_MULT", 0.5)

    NORMALIZER_MODEL: str = os.getenv("NORMALIZER_MODEL", "mistralai/mistral-7b-instruct:free")
    SELECTOR_MODEL: str = os.getenv("SELECTOR_MODEL", "meta-llama/llama-3.3-70b-instruct:free")

settings = Settings()