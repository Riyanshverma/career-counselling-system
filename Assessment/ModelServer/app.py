import uvicorn
from App.Core.config import settings

if __name__ == "__main__":
    uvicorn.run("App.main:app", host="0.0.0.0", port=settings.PORT)