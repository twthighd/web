import { Card, Statistic, Row, Col } from 'antd';
import { CheckCircleOutlined, ClockCircleOutlined, SyncOutlined, FileTextOutlined } from '@ant-design/icons';
import type { Order } from '../../types';

interface Props {
  orders: Order[];
}

export default function StatCards({ orders }: Props) {
  const total = orders.length;
  const pending = orders.filter((o) => o.status === 'pending').length;
  const processing = orders.filter((o) => o.status === 'processing').length;
  const completed = orders.filter((o) => o.status === 'completed').length;

  const cards = [
    { title: '工单总数', value: total, icon: <FileTextOutlined />, color: '#1677ff' },
    { title: '待处理', value: pending, icon: <ClockCircleOutlined />, color: '#fa8c16' },
    { title: '处理中', value: processing, icon: <SyncOutlined />, color: '#1677ff' },
    { title: '已完成', value: completed, icon: <CheckCircleOutlined />, color: '#52c41a' },
  ];

  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
      {cards.map((card) => (
        <Col xs={12} sm={12} md={6} key={card.title}>
          <Card styles={{ body: { padding: '20px 24px' } }}>
            <Statistic
              title={card.title}
              value={card.value}
              prefix={<span style={{ color: card.color }}>{card.icon}</span>}
              valueStyle={{ color: card.color }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
