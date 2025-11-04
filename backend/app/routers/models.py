import asyncio
from typing import List

from fastapi import APIRouter, BackgroundTasks, HTTPException

from ..schemas import Model, ModelCreate, ModelTrainingCreate, ModelVersion
from ..services.datastore import store

router = APIRouter(prefix="/api/models", tags=["models"])


@router.get("", response_model=List[Model])
def list_models() -> List[Model]:
    return store.list_models()


@router.post("", response_model=Model, status_code=201)
def create_model(payload: ModelCreate) -> Model:
    return store.create_model(payload)


@router.get("/{model_id}", response_model=Model)
def get_model(model_id: str) -> Model:
    model = store.get_model(model_id)
    if not model:
        raise HTTPException(status_code=404, detail="模型不存在")
    return model


@router.get("/{model_id}/versions", response_model=List[ModelVersion])
def list_model_versions(model_id: str) -> List[ModelVersion]:
    model = store.get_model(model_id)
    if not model:
        raise HTTPException(status_code=404, detail="模型不存在")
    return store.list_model_versions(model_id)


async def _simulate_model_training(version_id: str) -> None:
    await asyncio.sleep(3.0)
    store.complete_model_training(version_id)


@router.post("/{model_id}/versions", response_model=ModelVersion, status_code=202)
def create_model_version(
    model_id: str,
    payload: ModelTrainingCreate,
    background_tasks: BackgroundTasks,
) -> ModelVersion:
    model = store.get_model(model_id)
    if not model:
        raise HTTPException(status_code=404, detail="模型不存在")
    version = store.create_model_version(model_id, payload)
    background_tasks.add_task(_simulate_model_training, version.id)
    return version


@router.get("/{model_id}/versions/{version_id}", response_model=ModelVersion)
def get_model_version(model_id: str, version_id: str) -> ModelVersion:
    model = store.get_model(model_id)
    if not model:
        raise HTTPException(status_code=404, detail="模型不存在")
    version = store.get_model_version(version_id)
    if not version or version.model_id != model_id:
        raise HTTPException(status_code=404, detail="模型版本不存在")
    return version
