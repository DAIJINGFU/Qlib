import asyncio
from datetime import datetime
from typing import Dict, List

from fastapi import APIRouter, BackgroundTasks, HTTPException

from ..schemas import (
    BacktestCreate,
    BacktestTask,
    NotificationItem,
    Strategy,
    StrategyCreate,
)
from ..services.datastore import store

router = APIRouter(prefix="/api/strategies", tags=["strategies"])


@router.get("", response_model=List[Strategy])
def list_strategies() -> List[Strategy]:
    return store.list_strategies()


@router.post("", response_model=Strategy, status_code=201)
def create_strategy(payload: StrategyCreate) -> Strategy:
    strategy = store.create_strategy(payload)
    return strategy


@router.get("/{strategy_id}", response_model=Strategy)
def get_strategy(strategy_id: str) -> Strategy:
    strategy = store.get_strategy(strategy_id)
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    return strategy


async def _simulate_backtest_completion(task_id: str, strategy_id: str, overrides: Dict[str, object]) -> None:
    await asyncio.sleep(2.5)
    finished = store.complete_backtest(task_id)
    if not finished:
        return
    strategy = store.get_strategy(strategy_id)
    if not strategy:
        return
    store.update_strategy_timestamp(strategy_id)
    notification = NotificationItem(
        id=f"notice-{task_id}",
        category="任务",
        title=f"策略 {strategy.name} 回测完成",
        content="点击查看详细指标与收益曲线。",
        created_at=datetime.utcnow(),
        read=False,
        payload={
            "strategy_id": strategy_id,
            "backtest_id": task_id,
            "overrides": overrides,
        },
    )
    store.add_notification(notification)


@router.post("/{strategy_id}/backtests", response_model=BacktestTask, status_code=202)
def trigger_backtest(
    strategy_id: str,
    payload: BacktestCreate,
    background_tasks: BackgroundTasks,
) -> BacktestTask:
    strategy = store.get_strategy(strategy_id)
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    task = store.create_backtest(strategy_id, payload.parameters_override)
    background_tasks.add_task(
        _simulate_backtest_completion,
        task.id,
        strategy_id,
        payload.parameters_override,
    )
    return task


@router.get("/{strategy_id}/backtests", response_model=List[BacktestTask])
def list_backtests_for_strategy(strategy_id: str) -> List[BacktestTask]:
    strategy = store.get_strategy(strategy_id)
    if not strategy:
        raise HTTPException(status_code=404, detail="策略不存在")
    backtests = [bt for bt in store.list_backtests() if bt.strategy_id == strategy_id]
    return backtests
