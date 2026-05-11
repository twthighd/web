import { Table, Empty } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type { Order } from '../../types';
import StatusTag from '../StatusTag/StatusTag';
import './OrderTable.css';

interface Props {
  dataSource: Order[];
}

const columns: ColumnsType<Order> = [
  {
    title: '工单号',
    dataIndex: 'orderNo',
    key: 'orderNo',
    width: 160,
    fixed: 'left',
  },
  {
    title: '台区',
    dataIndex: 'transformerArea',
    key: 'transformerArea',
    width: 150,
  },
  {
    title: '户号',
    dataIndex: 'accountNo',
    key: 'accountNo',
    width: 140,
  },
  {
    title: '用户名称',
    dataIndex: 'customerName',
    key: 'customerName',
    width: 120,
  },
  {
    title: '用电地址',
    dataIndex: 'address',
    key: 'address',
    width: 220,
    className: 'hide-on-md',
    ellipsis: true,
  },
  {
    title: '工单类型',
    dataIndex: 'orderType',
    key: 'orderType',
    width: 100,
    className: 'hide-on-sm',
  },
  {
    title: '状态',
    dataIndex: 'status',
    key: 'status',
    width: 90,
    render: (status: Order['status']) => <StatusTag status={status} />,
  },
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    key: 'createdAt',
    width: 170,
    className: 'hide-on-sm',
  },
];

export default function OrderTable({ dataSource }: Props) {
  return (
    <div className="order-table-wrapper">
      <Table<Order>
        rowKey="id"
        columns={columns}
        dataSource={dataSource}
        scroll={{ x: 900 }}
        pagination={{
          pageSize: 10,
          showSizeChanger: true,
          showTotal: (total) => `共 ${total} 条工单`,
          pageSizeOptions: ['10', '20', '50'],
        }}
        locale={{
          emptyText: <Empty description="暂无匹配工单" />,
        }}
      />
    </div>
  );
}
