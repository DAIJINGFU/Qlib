import { useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Col,
  Descriptions,
  Drawer,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Space,
  Tag,
  Timeline,
  Typography,
  message,
} from "antd";
import {
  createModel,
  createModelVersion,
  fetchModelVersions,
  fetchModels,
} from "../api";
import type { Model, ModelVersion } from "../types";

interface ModelFormValues {
  name: string;
  template: string;
  tags: string[];
  description: string;
  visibility: string;
}

interface TrainingFormValues {
  datasetIds: string[];
  notes: string;
  parameters: { key: string; value: string }[];
}

const templateOptions = [
  { label: "LightGBM 排序", value: "lightgbm" },
  { label: "线性回归", value: "linear" },
  { label: "XGBoost", value: "xgboost" },
  { label: "MLP", value: "mlp" },
];

const visibilityOptions = [
  { label: "私有", value: "private" },
  { label: "团队共享", value: "team" },
  { label: "公开", value: "public" },
];

const statusColorMap: Record<
  string,
  "processing" | "success" | "warning" | "default"
> = {
  training: "processing",
  ready: "success",
  draft: "default",
  failed: "warning",
};

export function ModelWorkbench() {
  const [models, setModels] = useState<Model[]>([]);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [createForm] = Form.useForm<ModelFormValues>();
  const [trainingForm] = Form.useForm<TrainingFormValues>();
  const [selectedModel, setSelectedModel] = useState<Model | null>(null);
  const [versions, setVersions] = useState<ModelVersion[]>([]);
  const [versionDrawerOpen, setVersionDrawerOpen] = useState(false);
  const [versionsLoading, setVersionsLoading] = useState(false);
  const [trainingModalOpen, setTrainingModalOpen] = useState(false);
  const [trainingSubmitting, setTrainingSubmitting] = useState(false);

  const loadModels = () => {
    setModelsLoading(true);
    fetchModels()
      .then(setModels)
      .finally(() => setModelsLoading(false));
  };

  useEffect(() => {
    loadModels();
  }, []);

  const handleCreateModel = async () => {
    try {
      const values = await createForm.validateFields();
      await createModel({
        name: values.name,
        template: values.template,
        description: values.description ?? "",
        tags: values.tags ?? [],
        visibility: values.visibility ?? "private",
      });
      message.success("模型创建成功");
      createForm.resetFields();
      loadModels();
    } catch (error) {
      // ignore validation errors
    }
  };

  const openVersionDrawer = async (model: Model) => {
    setSelectedModel(model);
    setVersionDrawerOpen(true);
    await loadVersions(model.id);
  };

  const loadVersions = async (modelId: string) => {
    setVersionsLoading(true);
    try {
      const result = await fetchModelVersions(modelId);
      setVersions(result);
    } catch (error) {
      message.error("加载模型版本失败");
    } finally {
      setVersionsLoading(false);
    }
  };

  const openTrainingModal = (model: Model) => {
    setSelectedModel(model);
    setTrainingModalOpen(true);
    trainingForm.resetFields();
    trainingForm.setFieldsValue({
      datasetIds: model.tags?.includes("alpha") ? ["cn_daily"] : [],
      parameters: [{ key: "learning_rate", value: "0.05" }],
    });
  };

  const submitTraining = async () => {
    if (!selectedModel) return;
    setTrainingSubmitting(true);
    try {
      const values = await trainingForm.validateFields();
      const configEntries = (values.parameters ?? []).filter(
        (item) => item.key
      );
      const config = Object.fromEntries(
        configEntries.map((item) => [item.key, item.value])
      );
      await createModelVersion(selectedModel.id, {
        dataset_ids: values.datasetIds ?? [],
        notes: values.notes ?? "",
        config,
      });
      message.success("训练任务已提交");
      setTrainingModalOpen(false);
      await loadModels();
      await loadVersions(selectedModel.id);
    } catch (error) {
      // already handled by form validation
    } finally {
      setTrainingSubmitting(false);
    }
  };

  const selectedModelVersions = useMemo(() => versions, [versions]);

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card title="模型创建" loading={modelsLoading}>
        <Form layout="vertical" form={createForm}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="name"
                label="模型名称"
                rules={[{ required: true, message: "请输入模型名称" }]}
              >
                <Input placeholder="例如：LightGBM Alpha" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="template"
                label="模型模板"
                rules={[{ required: true, message: "请选择模型模板" }]}
              >
                <Select options={templateOptions} placeholder="选择模板" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="visibility"
                label="可见范围"
                initialValue="private"
              >
                <Select options={visibilityOptions} />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="tags" label="标签">
                <Select mode="tags" placeholder="输入标签后回车" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="description" label="模型描述">
                <Input.TextArea rows={3} placeholder="简要描述模型应用场景" />
              </Form.Item>
            </Col>
          </Row>
          <div style={{ textAlign: "right", marginTop: 24 }}>
            <Button type="primary" onClick={handleCreateModel}>
              创建模型
            </Button>
          </div>
        </Form>
      </Card>

      <Row gutter={[16, 16]}>
        {models.map((model) => (
          <Col span={12} key={model.id}>
            <Card
              title={model.name}
              extra={
                <Badge
                  status={statusColorMap[model.status] ?? "default"}
                  text={model.status}
                />
              }
              actions={[
                <Button
                  type="link"
                  onClick={() => openVersionDrawer(model)}
                  key="versions"
                >
                  查看版本
                </Button>,
                <Button
                  type="link"
                  onClick={() => openTrainingModal(model)}
                  key="train"
                >
                  启动训练
                </Button>,
              ]}
            >
              <Space
                direction="vertical"
                size="small"
                style={{ width: "100%" }}
              >
                <div>模板：{model.template}</div>
                <div>可见范围：{model.visibility}</div>
                <div>
                  标签：
                  {model.tags.length > 0
                    ? model.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)
                    : "无"}
                </div>
                <div>简介：{model.description || "暂无描述"}</div>
                <Descriptions size="small" column={1} title="基本信息">
                  <Descriptions.Item label="创建时间">
                    {new Date(model.created_at).toLocaleString()}
                  </Descriptions.Item>
                  <Descriptions.Item label="最近更新">
                    {new Date(model.updated_at).toLocaleString()}
                  </Descriptions.Item>
                </Descriptions>
                {model.latest_version_id ? (
                  <Typography.Text type="secondary">
                    最新版本：{model.latest_version_id}
                  </Typography.Text>
                ) : null}
              </Space>
            </Card>
          </Col>
        ))}
        {models.length === 0 ? (
          <Col span={24}>
            <Card>
              <Typography.Paragraph>暂无模型，请先创建。</Typography.Paragraph>
            </Card>
          </Col>
        ) : null}
      </Row>

      <Drawer
        title={selectedModel ? `${selectedModel.name} 版本历史` : "模型版本"}
        open={versionDrawerOpen}
        onClose={() => setVersionDrawerOpen(false)}
        width={720}
      >
        {versionsLoading ? (
          <Typography.Paragraph>加载中...</Typography.Paragraph>
        ) : selectedModelVersions.length === 0 ? (
          <Typography.Paragraph>暂无训练记录。</Typography.Paragraph>
        ) : (
          <Space direction="vertical" size="middle" style={{ width: "100%" }}>
            {selectedModelVersions.map((version) => (
              <Card
                key={version.id}
                title={`${version.version} (${version.id})`}
                extra={
                  <Badge
                    status={statusColorMap[version.status] ?? "default"}
                    text={version.status}
                  />
                }
              >
                <Space
                  direction="vertical"
                  size="small"
                  style={{ width: "100%" }}
                >
                  <div>
                    提交时间：{new Date(version.created_at).toLocaleString()}
                  </div>
                  <div>
                    最近更新：{new Date(version.updated_at).toLocaleString()}
                  </div>
                  <div>
                    数据集：
                    {version.dataset_ids.length > 0
                      ? version.dataset_ids.join("，")
                      : "未指定"}
                  </div>
                  <div>备注：{version.notes || "无"}</div>
                  {version.metrics ? (
                    <Descriptions size="small" column={2} title="训练指标">
                      <Descriptions.Item label="训练损失">
                        {version.metrics.train_loss}
                      </Descriptions.Item>
                      <Descriptions.Item label="验证损失">
                        {version.metrics.valid_loss}
                      </Descriptions.Item>
                      <Descriptions.Item label="IC">
                        {version.metrics.ic}
                      </Descriptions.Item>
                      <Descriptions.Item label="准确率">
                        {(version.metrics.accuracy * 100).toFixed(1)}%
                      </Descriptions.Item>
                    </Descriptions>
                  ) : null}
                  {version.artifacts.length > 0 ? (
                    <div>产物：{version.artifacts.join("，")}</div>
                  ) : null}
                  <Timeline
                    items={version.logs.map((log) => ({
                      color: log.level === "ERROR" ? "red" : "blue",
                      children: `${new Date(
                        log.timestamp
                      ).toLocaleString()} - ${log.message}`,
                    }))}
                  />
                </Space>
              </Card>
            ))}
          </Space>
        )}
      </Drawer>

      <Modal
        title={selectedModel ? `${selectedModel.name} 训练配置` : "训练配置"}
        open={trainingModalOpen}
        onCancel={() => setTrainingModalOpen(false)}
        onOk={submitTraining}
        confirmLoading={trainingSubmitting}
        width={640}
      >
        <Form layout="vertical" form={trainingForm}>
          <Form.Item
            name="datasetIds"
            label="训练数据集"
            rules={[{ required: true, message: "请选择至少一个数据集" }]}
          >
            <Select
              mode="tags"
              placeholder="例如：cn_daily"
              tokenSeparators={[",", " "]}
            />
          </Form.Item>
          <Form.Item name="notes" label="备注">
            <Input.TextArea rows={3} placeholder="对本次训练的说明" />
          </Form.Item>
          <Form.List
            name="parameters"
            initialValue={[{ key: "learning_rate", value: "0.05" }]}
          >
            {(fields, { add, remove }) => (
              <Card
                size="small"
                title="训练参数"
                extra={<Button onClick={() => add()}>新增参数</Button>}
              >
                {fields.map((field) => (
                  <Row gutter={12} key={field.key} style={{ marginBottom: 8 }}>
                    <Col span={10}>
                      <Form.Item
                        {...field}
                        name={[field.name, "key"]}
                        rules={[{ required: true, message: "参数名" }]}
                        label={field.name === 0 ? "参数名" : undefined}
                      >
                        <Input placeholder="例如：learning_rate" />
                      </Form.Item>
                    </Col>
                    <Col span={10}>
                      <Form.Item
                        {...field}
                        name={[field.name, "value"]}
                        label={field.name === 0 ? "参数值" : undefined}
                      >
                        <Input placeholder="参数值" />
                      </Form.Item>
                    </Col>
                    <Col
                      span={4}
                      style={{ display: "flex", alignItems: "flex-end" }}
                    >
                      <Button danger onClick={() => remove(field.name)}>
                        删除
                      </Button>
                    </Col>
                  </Row>
                ))}
              </Card>
            )}
          </Form.List>
        </Form>
      </Modal>
    </Space>
  );
}
