import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { Layout, Menu, Typography } from "antd";
import {
  DatabaseOutlined,
  ExperimentOutlined,
  LineChartOutlined,
  NotificationOutlined,
  ProfileOutlined,
  DeploymentUnitOutlined,
} from "@ant-design/icons";
import { DataManagement } from "./pages/DataManagement";
import { StrategyDevelopment } from "./pages/StrategyDevelopment";
import { BacktestAnalysis } from "./pages/BacktestAnalysis";
import { StrategyLibrary } from "./pages/StrategyLibrary";
import { Notifications } from "./pages/Notifications";
import { ModelWorkbench } from "./pages/ModelWorkbench";
import "./App.css";

const { Header, Content, Footer, Sider } = Layout;

interface MenuItem {
  key: string;
  label: string;
  path: string;
  icon: React.ReactNode;
}

const menuItems: MenuItem[] = [
  { key: "data", label: "数据管理", path: "/data", icon: <DatabaseOutlined /> },
  {
    key: "develop",
    label: "策略开发",
    path: "/strategies",
    icon: <ExperimentOutlined />,
  },
  {
    key: "analysis",
    label: "回测分析",
    path: "/backtests",
    icon: <LineChartOutlined />,
  },
  {
    key: "models",
    label: "模型工坊",
    path: "/models",
    icon: <DeploymentUnitOutlined />,
  },
  {
    key: "library",
    label: "策略库与复用",
    path: "/library",
    icon: <ProfileOutlined />,
  },
  {
    key: "notifications",
    label: "通知与消息",
    path: "/notifications",
    icon: <NotificationOutlined />,
  },
];

function Shell() {
  const location = useLocation();
  const navigate = useNavigate();

  const currentItem = menuItems.find((item) =>
    location.pathname.startsWith(item.path)
  );
  const selectedKeys = currentItem ? [currentItem.key] : [];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={220} breakpoint="lg" collapsedWidth={72}>
        <div
          style={{
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <LineChartOutlined style={{ fontSize: 20, color: "#1890ff" }} />
          <Typography.Title level={4} style={{ margin: 0, color: "#fff" }}>
            Qlib 平台
          </Typography.Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          items={menuItems.map((item) => ({
            key: item.key,
            label: item.label,
            icon: item.icon,
          }))}
          selectedKeys={selectedKeys}
          onClick={({ key }) => {
            const menuItem = menuItems.find((item) => item.key === key);
            if (menuItem) {
              navigate(menuItem.path);
            }
          }}
        />
      </Sider>
      <Layout>
        <Header style={{ background: "#fff", padding: "0 24px" }}>
          <Typography.Title level={3} style={{ margin: 0 }}>
            量化策略工作台
          </Typography.Title>
        </Header>
        <Content style={{ margin: "24px", minHeight: 280 }}>
          <Routes>
            <Route path="/data" element={<DataManagement />} />
            <Route path="/strategies" element={<StrategyDevelopment />} />
            <Route path="/backtests" element={<BacktestAnalysis />} />
            <Route path="/models" element={<ModelWorkbench />} />
            <Route path="/library" element={<StrategyLibrary />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/" element={<Navigate to="/data" replace />} />
            <Route path="*" element={<Navigate to="/data" replace />} />
          </Routes>
        </Content>
        <Footer style={{ textAlign: "center" }}>
          Qlib 策略平台 © {new Date().getFullYear()}
        </Footer>
      </Layout>
    </Layout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
