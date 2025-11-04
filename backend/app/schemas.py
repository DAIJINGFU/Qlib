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
    tags: List[str] = []
    summary: str = ""
    parameters: Dict[str, Any] = {}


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
    parameters_snapshot: Dict[str, Any] = {}
    logs: List[BacktestLogEntry] = []


class BacktestCreate(BaseModel):
    parameters_override: Dict[str, Any] = {}


class NotificationItem(BaseModel):
    id: str
    category: str
    title: str
    content: str
    created_at: datetime
    read: bool = False
    payload: Optional[Dict[str, Any]] = None
