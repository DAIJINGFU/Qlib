import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Card,
  Col,
  Row,
  Select,
  Space,
  Statistic,
  Table,
  Tabs,
  Tag,
  Typography,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import { Line } from "@ant-design/plots";
import { fetchBacktestsByStrategy, fetchStrategies } from "../api";
import type { BacktestTask, Strategy } from "../types";

const { Title, Paragraph } = Typography;

export function BacktestAnalysis() {
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [selectedStrategyId, setSelectedStrategyId] = useState<string>();
  const [backtests, setBacktests] = useState<BacktestTask[]>([]);
  const [selectedBacktestId, setSelectedBacktestId] = useState<string>();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedStrategyId = searchParams.get("strategy") ?? undefined;
  const requestedBacktestId = searchParams.get("backtest") ?? undefined;

  useEffect(() => {
    fetchStrategies()
      .then((data) => {
        setStrategies(data);
        if (data.length === 0) {
          setSelectedStrategyId(undefined);
          return;
        }
        if (
          requestedStrategyId &&
          data.some((strategy) => strategy.id === requestedStrategyId)
        ) {
          setSelectedStrategyId(requestedStrategyId);
        } else {
          const fallbackId = data[0].id;
          setSelectedStrategyId(fallbackId);
          if (requestedStrategyId !== fallbackId) {
            setSearchParams({ strategy: fallbackId });
          }
        }
      })
      .catch(() => message.error("加载策略失败"));
  }, [requestedStrategyId, setSearchParams]);

  useEffect(() => {
    if (!selectedStrategyId) return;
    fetchBacktestsByStrategy(selectedStrategyId)
      .then((items) => {
        setBacktests(items);
        if (items.length === 0) {
          setSelectedBacktestId(undefined);
          return;
        }
        if (
          requestedBacktestId &&
          items.some((bt) => bt.id === requestedBacktestId)
        ) {
          setSelectedBacktestId(requestedBacktestId);
        } else {
          const fallbackBacktestId = items[0].id;
          setSelectedBacktestId(fallbackBacktestId);
          const params = new URLSearchParams();
          params.set("strategy", selectedStrategyId);
          params.set("backtest", fallbackBacktestId);
          setSearchParams(params);
        }
      })
      .catch(() => message.error("加载回测失败"));
  }, [selectedStrategyId, requestedBacktestId, setSearchParams]);

  const selectedBacktest = useMemo(
    () => backtests.find((item) => item.id === selectedBacktestId),
    [backtests, selectedBacktestId]
  );

  const curveConfig = useMemo(() => {
    const data = (selectedBacktest?.curve ?? []).map((point) => {
      const percent = Number(((point.value ?? 0) * 100).toFixed(2));
      return {
        date: point.date,
        value: percent,
      };
    });
    return {
      data,
      xField: "date",
      yField: "value",
      smooth: true,
      height: 320,
      yAxis: {
        label: {
          formatter: (v: string) => `${v}%`,
        },
      },
      tooltip: {
        formatter: (datum: { date: string; value: string }) => ({
          name: "累计收益",
          value: `${datum.value}%`,
        }),
      },
    } as const;
  }, [selectedBacktest]);

  const tradeColumns: ColumnsType<Record<string, unknown>> = [
    { title: "日期", dataIndex: "date", key: "date" },
    { title: "证券", dataIndex: "instrument", key: "instrument" },
    { title: "方向", dataIndex: "side", key: "side" },
    { title: "价格", dataIndex: "price", key: "price" },
    { title: "数量", dataIndex: "quantity", key: "quantity" },
  ];

  return (
    <Space direction="vertical" size="large" style={{ width: "100%" }}>
      <Card size="small">
        <Space>
          <div>
            策略：
            <Select
              style={{ width: 240 }}
              value={selectedStrategyId}
              onChange={(value) => {
                setSelectedStrategyId(value);
                setSearchParams({ strategy: value });
              }}
              options={strategies.map((strategy) => ({
                label: strategy.name,
                value: strategy.id,
              }))}
            />
          </div>
          <div>
            回测记录：
            <Select
              style={{ width: 260 }}
              value={selectedBacktestId}
              onChange={(value) => {
                setSelectedBacktestId(value);
                if (selectedStrategyId) {
                  const params = new URLSearchParams();
                  params.set("strategy", selectedStrategyId);
                  params.set("backtest", value);
                  setSearchParams(params);
                }
              }}
              options={backtests.map((bt) => ({
                label: `${bt.id} (${bt.status})`,
                value: bt.id,
              }))}
            />
          </div>
        </Space>
      </Card>

      {selectedBacktest ? (
        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Row gutter={16}>
            <Col span={6}>
              <Card>
                <Statistic
                  title="年化收益"
                  value={
                    selectedBacktest.metrics
                      ? selectedBacktest.metrics.annual_return * 100
                      : 0
                  }
                  suffix="%"
                  precision={2}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="最大回撤"
                  value={
                    selectedBacktest.metrics
                      ? selectedBacktest.metrics.max_drawdown * 100
                      : 0
                  }
                  suffix="%"
                  precision={2}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="夏普比率"
                  value={selectedBacktest.metrics?.sharpe_ratio ?? 0}
                  precision={2}
                />
              </Card>
            </Col>
            <Col span={6}>
              <Card>
                <Statistic
                  title="胜率"
                  value={
                    selectedBacktest.metrics
                      ? selectedBacktest.metrics.win_rate * 100
                      : 0
                  }
                  suffix="%"
                  precision={2}
                />
              </Card>
            </Col>
          </Row>

          <Card title="收益曲线">
            {selectedBacktest.curve && selectedBacktest.curve.length > 0 ? (
              <Line {...curveConfig} />
            ) : (
              <Paragraph>暂无收益曲线数据</Paragraph>
            )}
          </Card>

          <Tabs
            items={[
              {
                key: "trades",
                label: "交易明细",
                children: (
                  <Table
                    columns={tradeColumns}
                    dataSource={(selectedBacktest.trades ?? []).map(
                      (trade, index) => ({ ...trade, key: index })
                    )}
                    pagination={{ pageSize: 5 }}
                    size="small"
                  />
                ),
              },
              {
                key: "logs",
                label: "日志",
                children: (
                  <Card size="small">
                    {(selectedBacktest.logs ?? []).map((log) => (
                      <Paragraph
                        key={`${log.timestamp}-${log.message}`}
                        style={{ marginBottom: 8 }}
                      >
                        <Tag color={log.level === "ERROR" ? "red" : "blue"}>
                          {log.level}
                        </Tag>
                        {new Date(log.timestamp).toLocaleString()} -{" "}
                        {log.message}
                      </Paragraph>
                    ))}
                  </Card>
                ),
              },
              {
                key: "params",
                label: "参数快照",
                children: (
                  <Card size="small">
                    {Object.entries(
                      selectedBacktest.parameters_snapshot ?? {}
                    ).map(([key, value]) => (
                      <Paragraph key={key}>
                        <strong>{key}：</strong>
                        {String(value)}
                      </Paragraph>
                    ))}
                  </Card>
                ),
              },
            ]}
          />
        </Space>
      ) : (
        <Card>
          <Title level={4}>暂无回测数据</Title>
          <Paragraph>请先在策略开发界面提交回测任务。</Paragraph>
        </Card>
      )}
    </Space>
  );
}
