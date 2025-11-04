import random
import uuid
from datetime import datetime, timedelta
from typing import Dict, List, Optional

from ..schemas import (
    BacktestLogEntry,
    BacktestTask,
    Dataset,
    DatasetPreview,
    DatasetQueueItem,
    Metrics,
    Model,
    ModelCreate,
    ModelMetrics,
    ModelTrainingCreate,
    ModelVersion,
    NotificationItem,
    Strategy,
    StrategyCreate,
    StrategyParameter,
    TrainingLogEntry,
)


class DataStore:
    """简易内存数据仓库，模拟真实数据层行为。"""

    def __init__(self) -> None:
        self.datasets: Dict[str, Dataset] = {}
        self.dataset_queue: Dict[str, DatasetQueueItem] = {}
        self.strategies: Dict[str, Strategy] = {}
        self.backtests: Dict[str, BacktestTask] = {}
        self.notifications: Dict[str, NotificationItem] = {}
        self.models: Dict[str, Model] = {}
        self.model_versions: Dict[str, ModelVersion] = {}
        self._seed_datasets()
        self._seed_strategies()
        self._seed_models()

    def _seed_datasets(self) -> None:
        now = datetime.utcnow()
        samples = [
            Dataset(
                id="cn_daily",
                name="中国 A 股日线",
                market="CN",
                frequency="1d",
                last_updated=now - timedelta(hours=6),
                records=2_400_000,
                status="ready",
            ),
            Dataset(
                id="cn_minute",
                name="中国 A 股分钟",
                market="CN",
                frequency="1m",
                last_updated=now - timedelta(days=1),
                records=48_000_000,
                status="updating",
            ),
            Dataset(
                id="us_daily",
                name="美国股票日线",
                market="US",
                frequency="1d",
                last_updated=now - timedelta(hours=12),
                records=3_100_000,
                status="ready",
            ),
        ]
        for dataset in samples:
            self.datasets[dataset.id] = dataset

    def _seed_strategies(self) -> None:
        now = datetime.utcnow()
        strategies = [
            Strategy(
                id="strat-factor-alpha",
                name="多因子 Alpha",
                market="CN",
                style="多因子",
                owner="quant_user",
                created_at=now - timedelta(days=12),
                updated_at=now - timedelta(days=1),
                tags=["alpha", "mid-term"],
                status="ready",
                summary="结合质量与动量因子的股票多头策略。",
                parameters=[
                    StrategyParameter(name="universe", value="沪深300"),
                    StrategyParameter(name="holding_days", value=10),
                    StrategyParameter(name="top_n", value=30),
                ],
            ),
            Strategy(
                id="strat-momentum",
                name="动量轮动",
                market="US",
                style="动量",
                owner="quant_user",
                created_at=now - timedelta(days=30),
                updated_at=now - timedelta(days=5),
                tags=["momentum", "etf"],
                status="draft",
                summary="ETF 动量轮动策略，按月调仓。",
                parameters=[
                    StrategyParameter(name="lookback_months", value=6),
                    StrategyParameter(name="rebalance_freq", value="M"),
                ],
            ),
        ]
        for strategy in strategies:
            self.strategies[strategy.id] = strategy

    def _seed_models(self) -> None:
        now = datetime.utcnow()
        sample_models = [
            Model(
                id="model-lightgbm-alpha",
                name="LightGBM Alpha 模型",
                template="lightgbm",
                owner="quant_user",
                visibility="team",
                description="用于多因子策略的 LightGBM 排序模型。",
                tags=["alpha", "lightgbm"],
                status="ready",
                created_at=now - timedelta(days=20),
                updated_at=now - timedelta(days=2),
                latest_version_id=None,
            ),
            Model(
                id="model-linear-cn",
                name="线性回归模型",
                template="linear",
                owner="quant_user",
                visibility="private",
                description="针对中国市场Alpha预测的线性模型。",
                tags=["baseline"],
                status="training",
                created_at=now - timedelta(days=5),
                updated_at=now - timedelta(hours=12),
                latest_version_id=None,
            ),
        ]

        for model in sample_models:
            self.models[model.id] = model

        # 预填充一个完成和一个进行中的版本
        completed_version = ModelVersion(
            id="ver-alpha-001",
            model_id="model-lightgbm-alpha",
            version="v1",
            status="completed",
            created_at=now - timedelta(days=18),
            updated_at=now - timedelta(days=2),
            metrics=ModelMetrics(
                train_loss=0.182,
                valid_loss=0.197,
                ic=0.048,
                accuracy=0.61,
            ),
            config={"learning_rate": 0.05, "num_leaves": 96},
            dataset_ids=["cn_daily"],
            notes="首版模型，基于沪深300数据训练。",
            artifacts=["models/model-lightgbm-alpha/v1/model.pkl"],
            logs=[
                TrainingLogEntry(
                    timestamp=now - timedelta(days=18),
                    level="INFO",
                    message="开始训练 LightGBM 模型",
                ),
                TrainingLogEntry(
                    timestamp=now - timedelta(days=17, hours=23),
                    level="INFO",
                    message="训练完成，指标已生成。",
                ),
            ],
        )
        self.model_versions[completed_version.id] = completed_version
        self.models["model-lightgbm-alpha"] = self.models["model-lightgbm-alpha"].copy(
            update={"latest_version_id": completed_version.id}
        )

        running_version = ModelVersion(
            id="ver-linear-001",
            model_id="model-linear-cn",
            version="v1",
            status="training",
            created_at=now - timedelta(hours=14),
            updated_at=now - timedelta(hours=12),
            metrics=None,
            config={"ridge_alpha": 0.1},
            dataset_ids=["cn_daily"],
            notes="初始化线性模型",
            artifacts=[],
            logs=[
                TrainingLogEntry(
                    timestamp=now - timedelta(hours=14),
                    level="INFO",
                    message="训练任务进入队列。",
                ),
                TrainingLogEntry(
                    timestamp=now - timedelta(hours=12),
                    level="INFO",
                    message="训练中，正在计算特征权重。",
                ),
            ],
        )
        self.model_versions[running_version.id] = running_version
        self.models["model-linear-cn"] = self.models["model-linear-cn"].copy(
            update={"latest_version_id": running_version.id}
        )

    # Dataset operations -------------------------------------------------
    def list_datasets(self) -> List[Dataset]:
        return list(self.datasets.values())

    def get_dataset(self, dataset_id: str) -> Optional[Dataset]:
        return self.datasets.get(dataset_id)

    def preview_dataset(self, dataset_id: str) -> Optional[DatasetPreview]:
        dataset = self.get_dataset(dataset_id)
        if not dataset:
            return None
        columns = ["instrument", "date", "open", "close", "volume"]
        rows = []
        for i in range(5):
            rows.append(
                {
                    "instrument": f"{dataset.market}000{i:02d}",
                    "date": (datetime.utcnow() - timedelta(days=i)).strftime("%Y-%m-%d"),
                    "open": round(10 + random.random() * 5, 2),
                    "close": round(10 + random.random() * 5, 2),
                    "volume": random.randint(100000, 500000),
                }
            )
        return DatasetPreview(dataset_id=dataset_id, columns=columns, sample_rows=rows)

    def enqueue_dataset_download(self, dataset_id: str) -> DatasetQueueItem:
        task_id = str(uuid.uuid4())
        queue_item = DatasetQueueItem(
            task_id=task_id,
            dataset_id=dataset_id,
            status="pending",
            progress=0.0,
            requested_at=datetime.utcnow(),
        )
        self.dataset_queue[task_id] = queue_item
        return queue_item

    def update_queue_progress(self, task_id: str, progress: float, status: str) -> None:
        item = self.dataset_queue.get(task_id)
        if not item:
            return
        self.dataset_queue[task_id] = item.copy(update={"progress": progress, "status": status})

    def list_queue(self) -> List[DatasetQueueItem]:
        return list(self.dataset_queue.values())

    # Strategy operations ------------------------------------------------
    def list_strategies(self) -> List[Strategy]:
        return list(self.strategies.values())

    def create_strategy(self, payload: StrategyCreate) -> Strategy:
        now = datetime.utcnow()
        strategy_id = f"strat-{uuid.uuid4().hex[:8]}"
        parameters = [
            StrategyParameter(name=key, value=value) for key, value in payload.parameters.items()
        ]
        strategy = Strategy(
            id=strategy_id,
            name=payload.name,
            market=payload.market,
            style=payload.style,
            owner="quant_user",
            created_at=now,
            updated_at=now,
            tags=payload.tags,
            status="draft",
            summary=payload.summary,
            parameters=parameters,
        )
        self.strategies[strategy_id] = strategy
        return strategy

    def get_strategy(self, strategy_id: str) -> Optional[Strategy]:
        return self.strategies.get(strategy_id)

    def update_strategy_timestamp(self, strategy_id: str) -> None:
        strategy = self.strategies.get(strategy_id)
        if not strategy:
            return
        strategy.updated_at = datetime.utcnow()
        self.strategies[strategy_id] = strategy

    # Backtest operations ------------------------------------------------
    def create_backtest(self, strategy_id: str, parameters_override: Dict[str, object]) -> BacktestTask:
        now = datetime.utcnow()
        task_id = f"bt-{uuid.uuid4().hex[:8]}"
        strategy = self.get_strategy(strategy_id)
        if not strategy:
            raise ValueError("strategy not found")
        parameters_snapshot: Dict[str, object] = {param.name: param.value for param in strategy.parameters}
        parameters_snapshot.update(parameters_override)
        task = BacktestTask(
            id=task_id,
            strategy_id=strategy_id,
            status="running",
            created_at=now,
            updated_at=now,
            metrics=None,
            curve=[],
            trades=[],
            parameters_snapshot=parameters_snapshot,
            logs=[
                BacktestLogEntry(
                    timestamp=now,
                    level="INFO",
                    message="回测任务已提交，等待资源调度。",
                )
            ],
        )
        self.backtests[task_id] = task
        return task

    def complete_backtest(self, task_id: str) -> Optional[BacktestTask]:
        task = self.backtests.get(task_id)
        if not task:
            return None
        now = datetime.utcnow()
        curve = [
            {"date": (now - timedelta(days=i)).strftime("%Y-%m-%d"), "value": 1 + random.random() * 0.2}
            for i in range(30, -1, -1)
        ]
        trades = [
            {
                "date": (now - timedelta(days=i * 3)).strftime("%Y-%m-%d"),
                "instrument": f"CN{i:04d}",
                "side": random.choice(["BUY", "SELL"]),
                "price": round(10 + random.random() * 5, 2),
                "quantity": random.randint(100, 1000),
            }
            for i in range(10)
        ]
        metrics = Metrics(
            annual_return=round(0.2 + random.random() * 0.05, 4),
            max_drawdown=round(0.1 + random.random() * 0.05, 4),
            sharpe_ratio=round(1.2 + random.random() * 0.3, 4),
            win_rate=round(0.55 + random.random() * 0.1, 4),
        )
        updated_logs = task.logs + [
            BacktestLogEntry(
                timestamp=now,
                level="INFO",
                message="回测完成，指标已生成。",
            )
        ]
        completed = task.copy(
            update={
                "status": "completed",
                "metrics": metrics,
                "curve": curve,
                "trades": trades,
                "updated_at": now,
                "logs": updated_logs,
            }
        )
        self.backtests[task_id] = completed
        return completed

    def list_backtests(self) -> List[BacktestTask]:
        return list(self.backtests.values())

    def get_backtest(self, task_id: str) -> Optional[BacktestTask]:
        return self.backtests.get(task_id)

    # Notification operations -------------------------------------------
    def add_notification(self, notification: NotificationItem) -> None:
        self.notifications[notification.id] = notification

    def list_notifications(self) -> List[NotificationItem]:
        return sorted(self.notifications.values(), key=lambda n: n.created_at, reverse=True)

    def mark_notification_read(self, notification_id: str) -> Optional[NotificationItem]:
        item = self.notifications.get(notification_id)
        if not item:
            return None
        updated = item.copy(update={"read": True})
        self.notifications[notification_id] = updated
        return updated

    # Model operations --------------------------------------------------
    def list_models(self) -> List[Model]:
        return list(self.models.values())

    def get_model(self, model_id: str) -> Optional[Model]:
        return self.models.get(model_id)

    def list_model_versions(self, model_id: str) -> List[ModelVersion]:
        versions = [version for version in self.model_versions.values() if version.model_id == model_id]
        return sorted(versions, key=lambda v: v.created_at, reverse=True)

    def get_model_version(self, version_id: str) -> Optional[ModelVersion]:
        return self.model_versions.get(version_id)

    def create_model(self, payload: ModelCreate) -> Model:
        now = datetime.utcnow()
        model_id = f"model-{uuid.uuid4().hex[:8]}"
        model = Model(
            id=model_id,
            name=payload.name,
            template=payload.template,
            owner="quant_user",
            visibility=payload.visibility,
            description=payload.description,
            tags=payload.tags,
            status="draft",
            created_at=now,
            updated_at=now,
            latest_version_id=None,
        )
        self.models[model_id] = model
        return model

    def create_model_version(self, model_id: str, payload: ModelTrainingCreate) -> ModelVersion:
        model = self.models.get(model_id)
        if not model:
            raise ValueError("model not found")

        now = datetime.utcnow()
        existing_versions = [version for version in self.model_versions.values() if version.model_id == model_id]
        next_index = len(existing_versions) + 1
        version_label = f"v{next_index}"
        version_id = f"ver-{uuid.uuid4().hex[:8]}"

        version = ModelVersion(
            id=version_id,
            model_id=model_id,
            version=version_label,
            status="training",
            created_at=now,
            updated_at=now,
            metrics=None,
            config=payload.config,
            dataset_ids=payload.dataset_ids,
            notes=payload.notes,
            artifacts=[],
            logs=[
                TrainingLogEntry(
                    timestamp=now,
                    level="INFO",
                    message="训练任务已提交，等待资源调度。",
                )
            ],
        )

        self.model_versions[version_id] = version
        self.models[model_id] = model.copy(update={"status": "training", "updated_at": now, "latest_version_id": version_id})
        return version

    def complete_model_training(self, version_id: str) -> Optional[ModelVersion]:
        version = self.model_versions.get(version_id)
        if not version:
            return None

        now = datetime.utcnow()
        metrics = ModelMetrics(
            train_loss=round(0.15 + random.random() * 0.05, 4),
            valid_loss=round(0.16 + random.random() * 0.05, 4),
            ic=round(0.04 + random.random() * 0.02, 4),
            accuracy=round(0.58 + random.random() * 0.08, 4),
        )
        updated_logs = version.logs + [
            TrainingLogEntry(timestamp=now, level="INFO", message="训练完成，模型指标已生成。")
        ]
        completed_version = version.copy(
            update={
                "status": "completed",
                "updated_at": now,
                "metrics": metrics,
                "artifacts": [f"models/{version.model_id}/{version.version}/model.bin"],
                "logs": updated_logs,
            }
        )

        self.model_versions[version_id] = completed_version

        model = self.models.get(version.model_id)
        if model:
            updated_model = model.copy(update={"status": "ready", "updated_at": now, "latest_version_id": version_id})
            self.models[model.id] = updated_model

            notification = NotificationItem(
                id=f"notice-{version_id}",
                category="模型",
                title=f"模型 {model.name} 训练完成",
                content="点击查看模型指标与训练日志。",
                created_at=now,
                read=False,
                payload={"model_id": model.id, "model_version_id": version_id},
            )
            self.add_notification(notification)

        return completed_version


store = DataStore()
