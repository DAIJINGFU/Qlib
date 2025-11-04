export interface Dataset {
  id: string;
  name: string;
  market: string;
  frequency: string;
  last_updated: string;
  records: number;
  status: string;
}

export interface DatasetPreview {
  dataset_id: string;
  columns: string[];
  sample_rows: Record<string, unknown>[];
}

export interface DatasetQueueItem {
  task_id: string;
  dataset_id: string;
  status: string;
  progress: number;
  requested_at: string;
}

export interface StrategyParameter {
  name: string;
  value: unknown;
  description?: string;
}

export interface Strategy {
  id: string;
  name: string;
  market: string;
  style: string;
  owner: string;
  created_at: string;
  updated_at: string;
  tags: string[];
  status: string;
  summary: string;
  parameters: StrategyParameter[];
}

export interface BacktestTask {
  id: string;
  strategy_id: string;
  status: string;
  created_at: string;
  updated_at: string;
  metrics?: {
    annual_return: number;
    max_drawdown: number;
    sharpe_ratio: number;
    win_rate: number;
  };
  curve?: Array<{ date: string; value: number }>;
  trades?: Array<Record<string, unknown>>;
  parameters_snapshot: Record<string, unknown>;
  logs: Array<{ timestamp: string; level: string; message: string }>;
}

export interface NotificationItem {
  id: string;
  category: string;
  title: string;
  content: string;
  created_at: string;
  read: boolean;
  payload?: Record<string, unknown> | null;
}

export interface ModelMetrics {
  train_loss: number;
  valid_loss: number;
  ic: number;
  accuracy: number;
}

export interface TrainingLogEntry {
  timestamp: string;
  level: string;
  message: string;
}

export interface Model {
  id: string;
  name: string;
  template: string;
  owner: string;
  visibility: string;
  description: string;
  tags: string[];
  status: string;
  created_at: string;
  updated_at: string;
  latest_version_id?: string | null;
}

export interface ModelVersion {
  id: string;
  model_id: string;
  version: string;
  status: string;
  created_at: string;
  updated_at: string;
  metrics?: ModelMetrics;
  config: Record<string, unknown>;
  dataset_ids: string[];
  notes: string;
  artifacts: string[];
  logs: TrainingLogEntry[];
}
