import { useEffect, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Col,
  Descriptions,
  Form,
  Input,
  Modal,
  Row,
  Select,
  Space,
  Tag,
  message,
} from "antd";
import {
  createStrategy,
  fetchBacktestsByStrategy,
  fetchStrategies,
  triggerBacktest,
} from "../api";
import type { BacktestTask, Strategy } from "../types";

interface StrategyFormValues {
  name: string;
  market: string;
  style: string;
  tags: string[];
  summary: string;
  parameters: { key: string; value: string }[];
}

const marketOptions = [
  { label: "中国 A 股", value: "CN" },
  { label: "美国市场", value: "US" },
];

const styleOptions = [
  { label: "多因子", value: "多因子" },
  { label: "动量", value: "动量" },
  { label: "价值", value: "价值" },
  { label: "事件驱动", value: "事件驱动" },
];

export function StrategyDevelopment() {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<StrategyFormValues>();
  const [selectedStrategy, setSelectedStrategy] = useState<Strategy | null>(
    null
  );
  const [backtests, setBacktests] = useState<BacktestTask[]>([]);
  const [backtestModalOpen, setBacktestModalOpen] = useState(false);
  const [backtestOverrides, setBacktestOverrides] = useState<
    Record<string, string>
  >({});
  const [backtestLoading, setBacktestLoading] = useState(false);

  const loadStrategies = () => {
    setLoading(true);
    fetchStrategies()
      .then(setStrategies)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStrategies();
  }, []);

  const handleCreateStrategy = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        name: values.name,
        market: values.market,
        style: values.style,
        tags: values.tags ?? [],
        summary: values.summary ?? "",
        parameters: Object.fromEntries(
          (values.parameters ?? [])
            .filter((param) => param.key)
            .map((param) => [param.key, param.value])
        ),
      };
      await createStrategy(payload);
      message.success("策略创建成功");
      form.resetFields();
      loadStrategies();
    } catch (error) {
      // 验证失败或接口错误时不处理
    }
  };

  const openBacktestModal = async (strategy: Strategy) => {
    setSelectedStrategy(strategy);
    setBacktestModalOpen(true);
    const result = await fetchBacktestsByStrategy(strategy.id);
    setBacktests(result);
    const defaultOverrides: Record<string, string> = {};
    strategy.parameters.forEach((param) => {
      if (param.name) {
        defaultOverrides[param.name] = String(param.value ?? "");
      }
    });
    setBacktestOverrides(defaultOverrides);
  };

  const submitBacktest = async () => {
    if (!selectedStrategy) return;
    setBacktestLoading(true);
    try {
      await triggerBacktest(selectedStrategy.id, backtestOverrides);
      message.success("回测任务已提交");
      const result = await fetchBacktestsByStrategy(selectedStrategy.id);
      setBacktests(result);
    } catch (error) {
      message.error("回测提交失败");
    } finally {
      setBacktestLoading(false);
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card title="策略创建" loading={loading}>
        <Form layout="vertical" form={form}>
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="name"
                label="策略名称"
                rules={[{ required: true, message: "请输入策略名称" }]}
              >
                <Input placeholder="例如：多因子 Alpha" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="market"
                label="适用市场"
                rules={[{ required: true, message: "请选择市场" }]}
              >
                <Select options={marketOptions} placeholder="选择市场" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                name="style"
                label="策略风格"
                rules={[{ required: true, message: "请选择策略风格" }]}
              >
                <Select options={styleOptions} placeholder="选择风格" />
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
              <Form.Item name="summary" label="策略摘要">
                <Input.TextArea rows={3} placeholder="简要描述策略逻辑与目标" />
              </Form.Item>
            </Col>
          </Row>
          <Form.List
            name="parameters"
            initialValue={[{ key: "holding_days", value: "10" }]}
          >
            {(fields, { add, remove }) => (
              <Card
                size="small"
                title="参数配置"
                extra={<Button onClick={() => add()}>新增参数</Button>}
              >
                {fields.map((field) => (
                  <Row gutter={16} key={field.key} style={{ marginBottom: 8 }}>
                    <Col span={10}>
                      <Form.Item
                        {...field}
                        name={[field.name, "key"]}
                        rules={[{ required: true, message: "参数名" }]}
                        label={field.name === 0 ? "参数名" : undefined}
                      >
                        <Input placeholder="参数名" />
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
          <div style={{ textAlign: "right", marginTop: 24 }}>
            <Button type="primary" onClick={handleCreateStrategy}>
              创建策略
            </Button>
          </div>
        </Form>
      </Card>

      <Row gutter={[16, 16]}>
        {strategies.map((strategy) => (
          <Col span={12} key={strategy.id}>
            <Card
              title={strategy.name}
              extra={
                <Badge
                  status={
                    strategy.status === "ready" ? "success" : "processing"
                  }
                  text={strategy.status}
                />
              }
              actions={[
                <Button
                  type="link"
                  onClick={() => openBacktestModal(strategy)}
                  key="backtest"
                >
                  配置回测
                </Button>,
              ]}
            >
              <Space
                direction="vertical"
                size="small"
                style={{ width: "100%" }}
              >
                <div>市场：{strategy.market}</div>
                <div>
                  标签：
                  {strategy.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
                <div>摘要：{strategy.summary || "暂无描述"}</div>
                <Descriptions size="small" column={2} title="参数">
                  {strategy.parameters.map((param) => (
                    <Descriptions.Item label={param.name} key={param.name}>
                      {String(param.value)}
                    </Descriptions.Item>
                  ))}
                </Descriptions>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Modal
        title={
          selectedStrategy ? `${selectedStrategy.name} 回测配置` : "回测配置"
        }
        open={backtestModalOpen}
        onCancel={() => setBacktestModalOpen(false)}
        onOk={submitBacktest}
        confirmLoading={backtestLoading}
        width={720}
      >
        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          {selectedStrategy ? (
            <Card size="small" title="参数覆盖">
              {selectedStrategy.parameters.map((param) => (
                <Form.Item
                  key={param.name}
                  label={param.name}
                  style={{ marginBottom: 12 }}
                >
                  <Input
                    value={backtestOverrides[param.name] ?? ""}
                    onChange={(event) =>
                      setBacktestOverrides((prev) => ({
                        ...prev,
                        [param.name]: event.target.value,
                      }))
                    }
                  />
                </Form.Item>
              ))}
            </Card>
          ) : null}
          <Card size="small" title="历史回测">
            {backtests.length === 0 ? (
              <div>尚无回测记录</div>
            ) : (
              <Space direction="vertical" style={{ width: "100%" }}>
                {backtests.map((bt) => (
                  <Card key={bt.id} size="small">
                    <Space direction="vertical" size={4}>
                      <div>任务 ID：{bt.id}</div>
                      <div>状态：{bt.status}</div>
                      {bt.metrics ? (
                        <div>
                          指标：年化{" "}
                          {Math.round(bt.metrics.annual_return * 100)}%，夏普{" "}
                          {bt.metrics.sharpe_ratio}
                        </div>
                      ) : null}
                    </Space>
                  </Card>
                ))}
              </Space>
            )}
          </Card>
        </Space>
      </Modal>
    </Space>
  );
}
