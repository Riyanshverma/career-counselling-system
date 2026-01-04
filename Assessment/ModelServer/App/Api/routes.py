from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field
from typing import Any, Dict, List, Optional
import json

from App.Services.query_normalizer import normalize_query
from App.Services.vectorstore import get_retriever
from App.Services.category_selector import select_best_category
from App.Services.documents import build_context_from_docs

router = APIRouter()

class QueryRequest(BaseModel):
    query: str = Field(..., min_length=1)
    debug: bool = False

class QueryResponse(BaseModel):
    answer: Any
    sources: List[str] = []
    normalized_query: Optional[Dict[str, Any]] = None
    retrieval_query: Optional[str] = None

@router.get("/health")
def health():
    return {"ok": True}

@router.post("/query", response_model=QueryResponse)
def query_endpoint(payload: QueryRequest):
    query = payload.query.strip()
    if not query:
        raise HTTPException(status_code=400, detail="Query is required.")

    nq = normalize_query(query)
    retrieval_query = (nq.get("clean_query") or "").strip() or query

    retriever = get_retriever()
    docs = retriever.invoke(retrieval_query)

    if len(docs) < 3 and nq.get("include_terms"):
        docs = retriever.invoke(nq["include_terms"][0])

    context = build_context_from_docs(docs)
    answer = select_best_category(normalized_query=nq, context=context)
    answer = json.loads(answer)

    resp = QueryResponse(
        answer=answer,
        sources=[d.metadata.get("category_name", "") for d in docs],
    )

    if payload.debug:
        resp.normalized_query = nq
        resp.retrieval_query = retrieval_query

    return resp