from fastapi import FastAPI
from App.Api.routes import router as api_router
from App.Services.vectorstore import warmup_vectorstore

app = FastAPI(title="Trajectory ModelServer", version="1.0.0")
app.include_router(api_router)

@app.on_event("startup")
def _startup():
    warmup_vectorstore()