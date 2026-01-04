import json
import re
from typing import Any, Dict
from App.Services.llm import get_openrouter_client
from App.Core.config import settings

QUERY_NORMALIZER_SYSTEM = """
You are a query normalizer for a career-interest matching system.

Extract:
- include_terms: things the user wants (topics/industries/roles/skills)
- exclude_terms: things the user dislikes or wants to avoid
- clean_query: short phrase focusing ONLY on include_terms (no negations/filler)
- intent: one of ["explore_new","recommend_alternatives","choose_stream","choose_exam","choose_college","skills","jobs","unknown"]

Rules:
- Handle negation ("don't like X", "avoid X", "not X") => X in exclude_terms.
- Keep terms short (1-4 words).
- If include_terms is empty, set clean_query to "career options".
Return STRICT JSON ONLY (no markdown).
""".strip()

def _strip_code_fences(text: str) -> str:
    return re.sub(r"^```(?:json)?\s*|\s*```$", "", text, flags=re.MULTILINE).strip()

def normalize_query(user_query: str) -> Dict[str, Any]:
    client = get_openrouter_client()
    resp = client.chat.completions.create(
        model=settings.NORMALIZER_MODEL,
        messages=[
            {"role": "system", "content": QUERY_NORMALIZER_SYSTEM},
            {"role": "user", "content": user_query},
        ],
        temperature=0.0,
        max_tokens=400,
    )
    raw = resp.choices[0].message.content.strip()
    raw = _strip_code_fences(raw)

    try:
        return json.loads(raw)
    except Exception:
        # Safe fallback if the model ever returns malformed JSON
        return {
            "include_terms": [],
            "exclude_terms": [],
            "clean_query": "career options",
            "intent": "unknown",
        }