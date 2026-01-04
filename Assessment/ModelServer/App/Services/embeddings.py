from functools import lru_cache
from langchain_community.embeddings import HuggingFaceEmbeddings
from App.Core.config import settings

@lru_cache(maxsize=1)
def get_embeddings():
    return HuggingFaceEmbeddings(
        model_name=settings.EMBEDDINGS_MODEL,
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True},
    )