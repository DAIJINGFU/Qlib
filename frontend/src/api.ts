import axios from "axios";
import type {
  BacktestTask,
  Dataset,
  DatasetPreview,
  DatasetQueueItem,
  NotificationItem,
  Model,
  ModelVersion,
  Strategy,
} from "./types";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8100/api";

const client = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10_000,
});

export async function fetchDatasets(): Promise<Dataset[]> {
  const { data } = await client.get<Dataset[]>("/datasets");
  return data;
}

export async function fetchDatasetPreview(
  datasetId: string
): Promise<DatasetPreview> {
  const { data } = await client.get<DatasetPreview>(
    `/datasets/${datasetId}/preview`
  );
  return data;
}

export async function enqueueDataset(
  datasetId: string
): Promise<DatasetQueueItem> {
  const { data } = await client.post<DatasetQueueItem>(
    `/datasets/${datasetId}/queue`
  );
  return data;
}

export async function fetchDatasetQueue(): Promise<DatasetQueueItem[]> {
  const { data } = await client.get<DatasetQueueItem[]>("/datasets/queue");
  return data;
}

export async function fetchStrategies(): Promise<Strategy[]> {
  const { data } = await client.get<Strategy[]>("/strategies");
  return data;
}

export async function createStrategy(payload: {
  name: string;
  market: string;
  style: string;
  tags: string[];
  summary: string;
  parameters: Record<string, unknown>;
}): Promise<Strategy> {
  const { data } = await client.post<Strategy>("/strategies", payload);
  return data;
}

export async function triggerBacktest(
  strategyId: string,
  overrides: Record<string, unknown>
): Promise<BacktestTask> {
  const { data } = await client.post<BacktestTask>(
    `/strategies/${strategyId}/backtests`,
    {
      parameters_override: overrides,
    }
  );
  return data;
}

export async function fetchBacktestsByStrategy(
  strategyId: string
): Promise<BacktestTask[]> {
  const { data } = await client.get<BacktestTask[]>(
    `/strategies/${strategyId}/backtests`
  );
  return data;
}

export async function fetchNotifications(): Promise<NotificationItem[]> {
  const { data } = await client.get<NotificationItem[]>("/notifications");
  return data;
}

export async function markNotificationRead(
  notificationId: string
): Promise<NotificationItem> {
  const { data } = await client.post<NotificationItem>(
    `/notifications/${notificationId}/read`
  );
  return data;
}

export async function fetchModels(): Promise<Model[]> {
  const { data } = await client.get<Model[]>("/models");
  return data;
}

export async function createModel(payload: {
  name: string;
  template: string;
  description: string;
  tags: string[];
  visibility: string;
}): Promise<Model> {
  const { data } = await client.post<Model>("/models", payload);
  return data;
}

export async function fetchModelVersions(
  modelId: string
): Promise<ModelVersion[]> {
  const { data } = await client.get<ModelVersion[]>(
    `/models/${modelId}/versions`
  );
  return data;
}

export async function createModelVersion(
  modelId: string,
  payload: {
    dataset_ids: string[];
    config: Record<string, unknown>;
    notes: string;
  }
): Promise<ModelVersion> {
  const { data } = await client.post<ModelVersion>(
    `/models/${modelId}/versions`,
    payload
  );
  return data;
}
