import React from 'react';
import { Spin } from 'antd';

const Loading = () => (
  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '50px' }}>
    <Spin size="large" />
  </div>
);

export default Loading;
