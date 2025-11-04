import { useEffect, useState } from "react";
import { Badge, Card, Empty, List, Space, Tag } from "antd";
import { fetchNotifications } from "../api";
import type { NotificationItem } from "../types";

export function Notifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  useEffect(() => {
    fetchNotifications().then(setNotifications);
    const timer = setInterval(() => {
      fetchNotifications()
        .then(setNotifications)
        .catch(() => undefined);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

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
