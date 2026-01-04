import os
from functools import lru_cache
from langchain_community.vectorstores import Chroma

from App.Core.config import settings
from App.Services.embeddings import get_embeddings
from App.Services.knowledge_base import load_knowledge_base, parse_categories_flat
from App.Services.documents import create_documents_from_categories

def warmup_vectorstore():
    get_vectorstore()
    get_retriever()

@lru_cache(maxsize=1)
def get_vectorstore() -> Chroma:
    embeddings = get_embeddings()

    # If a persisted Chroma DB exists, load it
    if os.path.exists(settings.CHROMA_PERSIST_DIR) and os.listdir(settings.CHROMA_PERSIST_DIR):
        return Chroma(persist_directory=settings.CHROMA_PERSIST_DIR, embedding_function=embeddings)

    # Else build once and persist
    kb = load_knowledge_base(settings.KNOWLEDGE_BASE_PATH)
    categories = parse_categories_flat(kb)
    documents = create_documents_from_categories(categories)

    return Chroma.from_documents(
        documents=documents,
        embedding=embeddings,
        persist_directory=settings.CHROMA_PERSIST_DIR,
    )

@lru_cache(maxsize=1)
def get_retriever():
    vs = get_vectorstore()
    search_type = settings.RETRIEVER_SEARCH_TYPE

    if search_type == "mmr":
        return vs.as_retriever(
            search_type="mmr",
            search_kwargs={
                "k": settings.RETRIEVER_K,
                "fetch_k": settings.RETRIEVER_FETCH_K,
                "lambda_mult": settings.RETRIEVER_LAMBDA_MULT,
            },
        )

    return vs.as_retriever(
        search_type="similarity",
        search_kwargs={"k": settings.RETRIEVER_K},
    )