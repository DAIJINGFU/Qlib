import asyncio
from typing import List

from fastapi import APIRouter, BackgroundTasks, HTTPException

from ..schemas import Dataset, DatasetQueueItem, DatasetPreview
from ..services.datastore import store

router = APIRouter(prefix="/api/datasets", tags=["datasets"])


@router.get("", response_model=List[Dataset])
def list_datasets() -> List[Dataset]:
    datasets = store.list_datasets()
    return datasets


@router.get("/{dataset_id}")
def get_dataset(dataset_id: str):
    dataset = store.get_dataset(dataset_id)
    if not dataset:
        raise HTTPException(status_code=404, detail="数据集不存在")
    return dataset


@router.get("/{dataset_id}/preview", response_model=DatasetPreview)
def preview_dataset(dataset_id: str):
    preview = store.preview_dataset(dataset_id)
    if not preview:
        raise HTTPException(status_code=404, detail="数据集不存在或无法预览")
    return preview


async def _simulate_queue_progress(task_id: str) -> None:
    progress_points = [0.2, 0.45, 0.7, 0.9, 1.0]
    statuses = ["running", "running", "running", "running", "completed"]
    for progress, status in zip(progress_points, statuses):
        store.update_queue_progress(task_id, progress, status)
        await asyncio.sleep(1.0)


@router.post("/{dataset_id}/queue", response_model=DatasetQueueItem)
def enqueue_dataset(dataset_id: str, background_tasks: BackgroundTasks) -> DatasetQueueItem:
    dataset = store.get_dataset(dataset_id)
    if not dataset:
        raise HTTPException(status_code=404, detail="数据集不存在")
    task = store.enqueue_dataset_download(dataset_id)
    background_tasks.add_task(_simulate_queue_progress, task.task_id)
    return task


@router.get("/queue", response_model=List[DatasetQueueItem])
def list_queue() -> List[DatasetQueueItem]:
    queue = store.list_queue()
    return queue
