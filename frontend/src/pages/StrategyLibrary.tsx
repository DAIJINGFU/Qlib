import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Divider,
  Radio,
  Select,
  Space,
  Switch,
  Table,
  Tag,
  Tooltip,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { fetchStrategies, triggerBacktest } from "../api";
import type { Strategy } from "../types";

const markets = [
  { label: "全部市场", value: "all" },
  { label: "中国 A 股", value: "CN" },
  { label: "美国市场", value: "US" },
];

const styles = [
  { label: "全部风格", value: "all" },
  { label: "多因子", value: "多因子" },
  { label: "动量", value: "动量" },
  { label: "价值", value: "价值" },
  { label: "套利", value: "套利" },
];

export function StrategyLibrary() {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [marketFilter, setMarketFilter] = useState("all");
  const [styleFilter, setStyleFilter] = useState("all");
  const [onlyReady, setOnlyReady] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadData = () => {
    setLoading(true);
    fetchStrategies()
      .then(setStrategies)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredStrategies = useMemo(() => {
    return strategies.filter((strategy) => {
      if (marketFilter !== "all" && strategy.market !== marketFilter)
        return false;
      if (styleFilter !== "all" && strategy.style !== styleFilter) return false;
      if (onlyReady && strategy.status !== "ready") return false;
      return true;
    });
  }, [strategies, marketFilter, styleFilter, onlyReady]);

  const columns: ColumnsType<Strategy> = [
    { title: "策略名称", dataIndex: "name", key: "name" },
    { title: "市场", dataIndex: "market", key: "market" },
    { title: "风格", dataIndex: "style", key: "style" },
    {
      title: "标签",
      dataIndex: "tags",
      key: "tags",
      render: (tags: string[]) => tags.map((tag) => <Tag key={tag}>{tag}</Tag>),
    },
    { title: "状态", dataIndex: "status", key: "status" },
    {
      title: "最近更新",
      dataIndex: "updated_at",
      key: "updated_at",
      render: (text: string) => new Date(text).toLocaleString(),
    },
    {
      title: "操作",
      key: "actions",
      render: (_, record) => (
        <Button type="link" onClick={() => quickBacktest(record)}>
          快速回测
        </Button>
      ),
    },
  ];

  const quickBacktest = async (strategy: Strategy) => {
    try {
      await triggerBacktest(strategy.id, {});
      message.success("已提交快速回测");
    } catch (error) {
      message.error("提交失败");
    }
  };

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card size="small">
        <Space split={<Divider type="vertical" />}>
          <Space>
            市场：
            <Select
              size="small"
              value={marketFilter}
              options={markets}
              onChange={(value) => setMarketFilter(value)}
              style={{ width: 160 }}
            />
          </Space>
          <Space>
            风格：
            <Select
              size="small"
              value={styleFilter}
              options={styles}
              onChange={(value) => setStyleFilter(value)}
              style={{ width: 160 }}
            />
          </Space>
          <Space>
            仅显示可复用：
            <Switch checked={onlyReady} onChange={setOnlyReady} />
          </Space>
          <Space>
            视图：
            <Radio.Group
              value={viewMode}
              onChange={(event) => setViewMode(event.target.value)}
              size="small"
            >
              <Radio.Button value="card">卡片</Radio.Button>
              <Radio.Button value="table">表格</Radio.Button>
            </Radio.Group>
          </Space>
          <Button onClick={loadData} size="small" loading={loading}>
            刷新
          </Button>
        </Space>
      </Card>

      {viewMode === "card" ? (
        <Space size="middle" wrap>
          {filteredStrategies.map((strategy) => (
            <Card
              key={strategy.id}
              title={strategy.name}
              style={{ width: 300 }}
              extra={
                <Tag color={strategy.status === "ready" ? "green" : "gold"}>
                  {strategy.status}
                </Tag>
              }
              actions={[
                <Tooltip title="复制策略至个人空间" key="copy">
                  <Button type="link">复制</Button>
                </Tooltip>,
                <Tooltip title="发起快速回测" key="quick">
                  <Button type="link" onClick={() => quickBacktest(strategy)}>
                    回测
                  </Button>
                </Tooltip>,
              ]}
            >
              <Space direction="vertical" size="small">
                <div>市场：{strategy.market}</div>
                <div>风格：{strategy.style}</div>
                <div>
                  标签：
                  {strategy.tags.length > 0
                    ? strategy.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)
                    : "无"}
                </div>
                <div>简介：{strategy.summary || "暂无简介"}</div>
                <div>
                  最近更新：{new Date(strategy.updated_at).toLocaleString()}
                </div>
              </Space>
            </Card>
          ))}
          {filteredStrategies.length === 0 ? (
            <div>暂无策略，请调整筛选条件。</div>
          ) : null}
        </Space>
      ) : (
        <Card>
          <Table
            rowKey="id"
            columns={columns}
            dataSource={filteredStrategies}
            pagination={{ pageSize: 5 }}
          />
        </Card>
      )}
    </Space>
  );
}
