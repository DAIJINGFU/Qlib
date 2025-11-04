import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Badge, Card, Empty, List, Space, Tag, message } from "antd";
import { fetchNotifications, markNotificationRead } from "../api";
import type { NotificationItem } from "../types";

export function Notifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotifications().then(setNotifications);
    const timer = setInterval(() => {
      fetchNotifications()
        .then(setNotifications)
        .catch(() => undefined);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleOpen = async (notification: NotificationItem) => {
    let current = notification;
    try {
      if (!notification.read && loadingId !== notification.id) {
        setLoadingId(notification.id);
        const updated = await markNotificationRead(notification.id);
        setNotifications((prev) =>
          prev.map((item) => (item.id === updated.id ? updated : item))
        );
        current = updated;
      }
    } catch (error) {
      message.error("更新通知状态失败");
      setLoadingId(null);
      return;
    } finally {
      setLoadingId(null);
    }

    const payload = (current.payload ?? {}) as Record<string, unknown>;
    const strategyId =
      typeof payload.strategy_id === "string" ? payload.strategy_id : undefined;
    const backtestId =
      typeof payload.backtest_id === "string" ? payload.backtest_id : undefined;

    if (strategyId) {
      const params = new URLSearchParams();
      params.set("strategy", strategyId);
      if (backtestId) {
        params.set("backtest", backtestId);
      }
      navigate(`/backtests?${params.toString()}`);
    } else {
      message.info("该通知暂未绑定详细页面，可在回测分析中手动查看。");
    }
  };

  return (
    <Card title="通知中心">
      {notifications.length === 0 ? (
        <Empty description="暂无通知" />
      ) : (
        <List
          itemLayout="vertical"
          dataSource={notifications}
          renderItem={(item) => (
            <List.Item
              key={item.id}
              onClick={() => handleOpen(item)}
              style={{ cursor: "pointer" }}
              extra={
                <Space direction="vertical" size="small">
                  <Badge
                    status={item.read ? "default" : "processing"}
                    text={item.read ? "已读" : "未读"}
                  />
                  <div>{new Date(item.created_at).toLocaleString()}</div>
                </Space>
              }
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Tag color="blue">{item.category}</Tag>
                    {item.title}
                  </Space>
                }
                description={item.content}
              />
            </List.Item>
          )}
        />
      )}
    </Card>
  );
}
