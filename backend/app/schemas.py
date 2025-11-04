from datetime import datetime
from typing import Any, Dict, List, Optional

from pydantic import BaseModel, Field


class Dataset(BaseModel):
    id: str
    name: str
    market: str
    frequency: str
    last_updated: datetime
    records: int = Field(..., description="数据条目数量")
    status: str


class DatasetPreview(BaseModel):
    dataset_id: str
    columns: List[str]
    sample_rows: List[Dict[str, Any]]


class DatasetQueueItem(BaseModel):
    task_id: str
    dataset_id: str
    status: str
    progress: float
    requested_at: datetime


class StrategyParameter(BaseModel):
    name: str
    value: Any
    description: Optional[str] = None


class Strategy(BaseModel):
    id: str
    name: str
    market: str
    style: str
    owner: str
    created_at: datetime
    updated_at: datetime
    tags: List[str]
    status: str
    summary: str
    parameters: List[StrategyParameter]


class StrategyCreate(BaseModel):
    name: str
    market: str
    style: str
    tags: List[str] = Field(default_factory=list)
    summary: str = ""
    parameters: Dict[str, Any] = Field(default_factory=dict)


class Metrics(BaseModel):
    annual_return: float
    max_drawdown: float
    sharpe_ratio: float
    win_rate: float


class BacktestLogEntry(BaseModel):
    timestamp: datetime
    level: str
    message: str


class BacktestTask(BaseModel):
    id: str
    strategy_id: str
    status: str
    created_at: datetime
    updated_at: datetime
    metrics: Optional[Metrics] = None
    curve: Optional[List[Dict[str, Any]]] = None
    trades: Optional[List[Dict[str, Any]]] = None
    parameters_snapshot: Dict[str, Any] = Field(default_factory=dict)
    logs: List[BacktestLogEntry] = Field(default_factory=list)


class BacktestCreate(BaseModel):
    parameters_override: Dict[str, Any] = Field(default_factory=dict)


class NotificationItem(BaseModel):
    id: str
    category: str
    title: str
    content: str
    created_at: datetime
    read: bool = False
    payload: Optional[Dict[str, Any]] = None


class TrainingLogEntry(BaseModel):
    timestamp: datetime
    level: str
    message: str


class ModelMetrics(BaseModel):
    train_loss: float
    valid_loss: float
    ic: float
    accuracy: float


class Model(BaseModel):
    id: str
    name: str
    template: str
    owner: str
    visibility: str
    description: str
    tags: List[str]
    status: str
    created_at: datetime
    updated_at: datetime
    latest_version_id: Optional[str] = None


class ModelCreate(BaseModel):
    name: str
    template: str
    description: str = ""
    tags: List[str] = Field(default_factory=list)
    visibility: str = "private"


class ModelTrainingCreate(BaseModel):
    dataset_ids: List[str] = Field(default_factory=list)
    config: Dict[str, Any] = Field(default_factory=dict)
    notes: str = ""


class ModelVersion(BaseModel):
    id: str
    model_id: str
    version: str
    status: str
    created_at: datetime
    updated_at: datetime
    metrics: Optional[ModelMetrics] = None
    config: Dict[str, Any] = Field(default_factory=dict)
    dataset_ids: List[str] = Field(default_factory=list)
    notes: str = ""
    artifacts: List[str] = Field(default_factory=list)
    logs: List[TrainingLogEntry] = Field(default_factory=list)
