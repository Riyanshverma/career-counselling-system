import json
from typing import Any, Dict
from App.Services.llm import get_openrouter_client
from App.Core.config import settings

CATEGORY_SELECTOR_SYSTEM = """
You are an expert retrieval assistant for Indian class 11-12 career guidance.

You will receive:
1) A JSON 'normalized_query' containing include_terms and exclude_terms.
2) A context containing multiple candidate category JSON objects.

Task:
- Select the SINGLE best category for the user's intent.
- Consider synonyms and abbreviations (e.g., "CA" means "Chartered Accountancy/Chartered Accountant") when matching to job_interests.
- Strongly avoid categories whose job_interests match exclude_terms, unless there is no other reasonable option.
- Output ONLY the complete JSON object for the chosen category, copied verbatim from the context.
- If no relevant match exists, output exactly:
I don't have specific information about this in my knowledge base.

Do NOT add explanations, headers, markdown, or extra text.
""".strip()

def select_best_category(normalized_query: Dict[str, Any], context: str) -> str:
    client = get_openrouter_client()

    user_message = f"""normalized_query:
{json.dumps(normalized_query, ensure_ascii=False)}

context:
{context}
""".strip()

    resp = client.chat.completions.create(
        model=settings.SELECTOR_MODEL,
        messages=[
            {"role": "system", "content": CATEGORY_SELECTOR_SYSTEM},
            {"role": "user", "content": user_message},
        ],
        temperature=0.0,
        max_tokens=6000,
    )
    return resp.choices[0].message.content.strip()