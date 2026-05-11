import { useMemo } from 'react';
import type { Order, FilterParams } from '../types';

export function useOrderFilter(orders: Order[], filters: FilterParams): Order[] {
  return useMemo(() => {
    return orders.filter((order) => {
      if (filters.orderNo && !order.orderNo.includes(filters.orderNo)) return false;
      if (filters.status && order.status !== filters.status) return false;
      if (filters.dateRange) {
        const [start, end] = filters.dateRange;
        if (order.createdAt < start || order.createdAt > end + ' 23:59:59') return false;
      }
      return true;
    });
  }, [orders, filters]);
}
