import type { OrderStatus } from '../types';

interface StatusConfig {
  label: string;
  color: string;
}

export const STATUS_MAP: Record<OrderStatus, StatusConfig> = {
  pending: { label: '待处理', color: 'orange' },
  processing: { label: '处理中', color: 'blue' },
  completed: { label: '已完成', color: 'green' },
  cancelled: { label: '已取消', color: 'default' },
  rejected: { label: '已退回', color: 'red' },
};

export const STATUS_OPTIONS = Object.entries(STATUS_MAP).map(([value, config]) => ({
  value,
  label: config.label,
}));
