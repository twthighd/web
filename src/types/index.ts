export type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled' | 'rejected';

export interface Order {
  id: string;
  orderNo: string;
  transformerArea: string;
  accountNo: string;
  customerName: string;
  address: string;
  orderType: string;
  status: OrderStatus;
  createdAt: string;
}

export interface FilterParams {
  orderNo: string;
  status: OrderStatus | '';
  dateRange: [string, string] | null;
}
