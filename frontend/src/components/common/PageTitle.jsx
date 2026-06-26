import React from 'react';
import { Typography } from 'antd';

const { Title, Text } = Typography;

const PageTitle = ({ title, subtitle }) => (
  <div style={{ marginBottom: 32 }}>
    <Title level={2} style={{ margin: 0, fontSize: 32, fontWeight: 700, color: '#111827', letterSpacing: '-0.02em' }}>{title}</Title>
    {subtitle && <Text style={{ fontSize: 16, color: '#6B7280', marginTop: 4, display: 'block' }}>{subtitle}</Text>}
  </div>
);

export default PageTitle;
