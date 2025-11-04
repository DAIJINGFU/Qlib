import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Modal,
  Progress,
  Row,
  Space,
  Table,
  Tag,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  enqueueDataset,
  fetchDatasetPreview,
  fetchDatasets,
  fetchDatasetQueue,
} from "../api";
import type { Dataset, DatasetPreview, DatasetQueueItem } from "../types";

const statusColorMap: Record<string, string> = {
  ready: "green",
  updating: "blue",
  error: "red",
};

export function DataManagement() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [queue, setQueue] = useState<DatasetQueueItem[]>([]);
  const [preview, setPreview] = useState<DatasetPreview | null>(null);
  const [loadingDataset, setLoadingDataset] = useState<string | null>(null);
  const [queueLoading, setQueueLoading] = useState(false);

  useEffect(() => {
    fetchDatasets()
      .then(setDatasets)
      .catch(() => message.error("加载数据集失败"));
  }, []);

  useEffect(() => {
    setQueueLoading(true);
    fetchDatasetQueue()
      .then(setQueue)
      .finally(() => setQueueLoading(false));
    const handle = setInterval(() => {
      fetchDatasetQueue()
        .then(setQueue)
        .catch(() => undefined);
    }, 4000);
    return () => clearInterval(handle);
  }, []);

  const queueColumns = useMemo<ColumnsType<DatasetQueueItem>>(
    () => [
      { title: "任务 ID", dataIndex: "task_id", key: "task_id" },
      { title: "数据集", dataIndex: "dataset_id", key: "dataset_id" },
      {
        title: "进度",
        key: "progress",
        render: (_, record) => (
          <Progress
            percent={Math.round(record.progress * 100)}
            size="small"
            status={record.status === "completed" ? "success" : "active"}
          />
        ),
      },
      { title: "状态", dataIndex: "status", key: "status" },
    ],
    []
  );

  const handlePreview = async (datasetId: string) => {
    try {
      const data = await fetchDatasetPreview(datasetId);
      setPreview(data);
    } catch (error) {
      message.error("预览数据失败");
    }
  };

  const handleQueue = async (datasetId: string) => {
    try {
      setLoadingDataset(datasetId);
      const task = await enqueueDataset(datasetId);
      message.success(`已加入下载队列：${task.task_id}`);
      const updatedQueue = await fetchDatasetQueue();
      setQueue(updatedQueue);
    } catch (error) {
      message.error("加入队列失败");
    } finally {
      setLoadingDataset(null);
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Row gutter={[16, 16]}>
        {datasets.map((dataset) => (
          <Col span={8} key={dataset.id}>
            <Card
              title={dataset.name}
              extra={
                <Tag color={statusColorMap[dataset.status] ?? "default"}>
                  {dataset.status}
                </Tag>
              }
            >
              <Space direction="vertical" size="small">
                <div>市场：{dataset.market}</div>
                <div>频率：{dataset.frequency}</div>
                <div>
                  更新时间：{new Date(dataset.last_updated).toLocaleString()}
                </div>
                <div>记录数：{dataset.records.toLocaleString()}</div>
                <Space>
                  <Button onClick={() => handlePreview(dataset.id)}>
                    预览
                  </Button>
                  <Button
                    type="primary"
                    loading={loadingDataset === dataset.id}
                    onClick={() => handleQueue(dataset.id)}
                  >
                    加入下载队列
                  </Button>
                </Space>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="下载队列" loading={queueLoading}>
        <Table
          columns={queueColumns}
          dataSource={queue.map((item) => ({ ...item, key: item.task_id }))}
          pagination={false}
          locale={{ emptyText: "暂无下载任务" }}
        />
      </Card>

      <Modal
        open={Boolean(preview)}
        onCancel={() => setPreview(null)}
        footer={null}
        title="数据预览"
        width={720}
      >
        {preview ? (
          <Table
            columns={preview.columns.map((col) => ({
              title: col,
              dataIndex: col,
              key: col,
            }))}
            dataSource={preview.sample_rows.map((row, index) => ({
              ...row,
              key: index,
            }))}
            pagination={false}
            size="small"
          />
        ) : null}
      </Modal>
    </Space>
  );
}
