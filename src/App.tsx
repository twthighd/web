import { useState } from 'react';
import { ConfigProvider, Layout, theme } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import type { FilterParams } from './types';
import { mockOrders } from './mock/orders';
import { useOrderFilter } from './hooks/useOrderFilter';
import StatCards from './components/StatCards/StatCards';
import SearchBar from './components/SearchBar/SearchBar';
import OrderTable from './components/OrderTable/OrderTable';
import './App.css';

const { Header, Content } = Layout;

export default function App() {
  const [filterParams, setFilterParams] = useState<FilterParams>({
    orderNo: '',
    status: '',
    dateRange: null,
  });

  const filteredOrders = useOrderFilter(mockOrders, filterParams);

  return (
    <ConfigProvider
      locale={zhCN}
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: '#1a4a8a',
          borderRadius: 6,
        },
      }}
    >
      <Layout className="app-layout">
        <Header className="app-header">
          <div className="app-logo" />
          <span className="app-title">电力营销管理系统</span>
        </Header>
        <Content className="app-content">
          <StatCards orders={mockOrders} />
          <SearchBar value={filterParams} onChange={setFilterParams} />
          <OrderTable dataSource={filteredOrders} />
        </Content>
      </Layout>
    </ConfigProvider>
  );
}
