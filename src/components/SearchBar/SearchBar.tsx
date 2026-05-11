import dayjs from 'dayjs';
import { Input, Select, DatePicker, Button, Row, Col } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';
import type { FilterParams, OrderStatus } from '../../types';
import { STATUS_OPTIONS } from '../../utils/status';
import './SearchBar.css';

interface Props {
  value: FilterParams;
  onChange: (params: FilterParams) => void;
}

export default function SearchBar({ value, onChange }: Props) {
  const handleOrderNoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({ ...value, orderNo: e.target.value });
  };

  const handleStatusChange = (v: unknown) => {
    onChange({ ...value, status: (v ?? '') as OrderStatus | '' });
  };

  const handleDateChange = (_: unknown, dateStrings: [string, string]) => {
    if (dateStrings[0] && dateStrings[1]) {
      onChange({ ...value, dateRange: [dateStrings[0], dateStrings[1]] });
    } else {
      onChange({ ...value, dateRange: null });
    }
  };

  const handleReset = () => {
    onChange({ orderNo: '', status: '', dateRange: null });
  };

  return (
    <div className="search-bar">
      <Row gutter={[16, 12]} align="middle">
        <Col xs={24} sm={12} md={8} lg={6}>
          <div className="search-field-label">工单号</div>
          <Input
            placeholder="请输入工单号"
            allowClear
            value={value.orderNo}
            onChange={handleOrderNoChange}
            prefix={<SearchOutlined />}
          />
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <div className="search-field-label">状态</div>
          <Select
            placeholder="全部状态"
            allowClear
            style={{ width: '100%' }}
            value={value.status || undefined}
            onChange={handleStatusChange}
            options={STATUS_OPTIONS}
          />
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <div className="search-field-label">创建时间</div>
          <DatePicker.RangePicker
            style={{ width: '100%' }}
            value={value.dateRange ? [dayjs(value.dateRange[0]), dayjs(value.dateRange[1])] : null}
            onChange={handleDateChange}
          />
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <div className="search-actions">
            <Button icon={<ReloadOutlined />} onClick={handleReset}>
              重置
            </Button>
          </div>
        </Col>
      </Row>
    </div>
  );
}
