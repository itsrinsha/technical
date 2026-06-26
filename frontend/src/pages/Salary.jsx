import React, { useEffect, useState } from 'react';
import { Card, Table, Typography } from 'antd';
import PageTitle from '../components/common/PageTitle';
import { getSalary } from '../services/employeeService';
import FadeInContainer from '../components/common/FadeInContainer';

const { Title, Text } = Typography;

const Salary = () => {
  const [salary, setSalary] = useState(null);

  useEffect(() => {
    getSalary().then(setSalary);
  }, []);

  const columns = [
    { title: 'Component', dataIndex: 'component', key: 'component' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount', align: 'right' }
  ];

  const dataSource = [
    { key: '1', component: 'Basic Salary', amount: `$${salary?.base || 5000}` },
    { key: '2', component: 'Bonus', amount: `$${salary?.bonus || 500}` },
    { key: '3', component: 'Allowance', amount: `$150` },
    { key: '4', component: 'Deductions', amount: <span style={{ color: '#C62828' }}>-${salary?.deductions || 200}</span> },
    { key: '5', component: <strong style={{ color: '#111111' }}>Net Salary</strong>, amount: <strong style={{ color: '#111111' }}>${salary?.net || 5300}</strong> }
  ];

  return (
    <FadeInContainer className="page-container">
      <PageTitle title="Salary" subtitle="Compensation breakdown." />
      
      <Card style={{ borderRadius: 12, maxWidth: 600, padding: 0 }} styles={{ body: { padding: 0 } }}>
        <div style={{ padding: '32px 24px', textAlign: 'center', borderBottom: '1px solid #E5E5E5', background: '#F8F8F8', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}>
          <Text type="secondary" style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Net Salary</Text>
          <Title level={2} style={{ margin: '8px 0 0 0', color: '#111111', fontSize: 48, fontWeight: 700, letterSpacing: '-0.02em' }}>${salary?.net || 5300}</Title>
        </div>
        <Table columns={columns} dataSource={dataSource} pagination={false} />
      </Card>
    </FadeInContainer>
  );
};

export default Salary;
