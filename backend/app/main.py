import os
from typing import List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routers import backtests, datasets, models, notifications, strategies

app = FastAPI(title="Qlib 策略平台 API", version="0.1.0")


def _build_allowed_origins() -> List[str]:
    default_origins = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5300",
        "http://127.0.0.1:5300",
    ]
    extra_origins = os.getenv("FRONTEND_ORIGINS", "")
    if extra_origins:
        default_origins.extend(
            origin.strip()
            for origin in extra_origins.split(",")
            if origin.strip()
        )
    # 利用 dict 去重并保持顺序
    return list(dict.fromkeys(default_origins))


origins = _build_allowed_origins()

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(datasets.router)
app.include_router(strategies.router)
app.include_router(backtests.router)
app.include_router(models.router)
app.include_router(notifications.router)


@app.get("/")
def healthcheck() -> dict:
    return {"message": "Qlib 策略平台 API 正常运行"}


if __name__ == "__main__":
    import uvicorn

    default_port = int(os.getenv("PORT", "8100"))
    reload_enabled = os.getenv("RELOAD", "true").lower() == "true"
    uvicorn.run("app.main:app", host="0.0.0.0", port=default_port, reload=reload_enabled)
