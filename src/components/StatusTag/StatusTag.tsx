import { Tag } from 'antd';
import type { OrderStatus } from '../../types';
import { STATUS_MAP } from '../../utils/status';

interface Props {
  status: OrderStatus;
}

export default function StatusTag({ status }: Props) {
  const config = STATUS_MAP[status];
  return <Tag color={config.color}>{config.label}</Tag>;
}
