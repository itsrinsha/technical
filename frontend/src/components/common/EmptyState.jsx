import React from 'react';
import { Empty } from 'antd';

const EmptyState = ({ description }) => (
  <Empty description={description || "No data available"} />
);

export default EmptyState;
