from functools import lru_cache
from openai import OpenAI
from App.Core.config import settings

@lru_cache(maxsize=1)
def get_openrouter_client() -> OpenAI:
    if not settings.OPENROUTER_API_KEY:
        raise RuntimeError("OPENROUTER_API_KEY is missing. Set it in environment/.env.")
    return OpenAI(base_url=settings.OPENROUTER_BASE_URL, api_key=settings.OPENROUTER_API_KEY)