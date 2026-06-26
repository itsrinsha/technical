import React, { useState } from 'react';
import { Card, Statistic, Typography } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const { Text } = Typography;

const StatCard = ({ title, value, icon, color, trend, trendValue }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useGSAP(() => {
    const obj = { val: 0 };
    gsap.to(obj, {
      val: value,
      duration: 1,
      ease: 'power2.out',
      onUpdate: () => setDisplayValue(Math.round(obj.val))
    });
  }, [value]);

  return (
    <Card style={{ borderRadius: 12 }}>
      <Statistic 
        title={<span style={{ fontSize: 14, fontWeight: 600, color: '#6B7280' }}>{title}</span>} 
        value={displayValue} 
        prefix={icon} 
        valueStyle={{ color, fontSize: 32, fontWeight: 600, marginTop: 8 }} 
      />
      {(trend || trendValue) && (
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 4 }}>
          {trend === 'up' ? <ArrowUpOutlined style={{ color: '#1E8E3E', fontSize: 12 }} /> : <ArrowDownOutlined style={{ color: '#C62828', fontSize: 12 }} />}
          <Text style={{ fontSize: 12, color: trend === 'up' ? '#1E8E3E' : '#C62828', fontWeight: 500 }}>{trendValue}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>vs last week</Text>
        </div>
      )}
    </Card>
  );
};

export default StatCard;
