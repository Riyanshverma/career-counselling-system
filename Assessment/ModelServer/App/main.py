from fastapi import FastAPI
from App.Api.routes import router as api_router
from App.Services.vectorstore import warmup_vectorstore
from fastapi.middleware.cors import CORSMiddleware
from App.Core.config import settings

app = FastAPI(title="Trajectory ModelServer", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.CORS_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(api_router)

@app.on_event("startup")
def _startup():
    warmup_vectorstore()