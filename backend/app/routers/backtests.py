from typing import List

from fastapi import APIRouter, HTTPException

from ..schemas import BacktestTask
from ..services.datastore import store

router = APIRouter(prefix="/api/backtests", tags=["backtests"])


@router.get("", response_model=List[BacktestTask])
def list_backtests() -> List[BacktestTask]:
    return store.list_backtests()


@router.get("/{task_id}", response_model=BacktestTask)
def get_backtest(task_id: str) -> BacktestTask:
    backtest = store.get_backtest(task_id)
    if not backtest:
        raise HTTPException(status_code=404, detail="回测任务不存在")
    return backtest
