import React, { useEffect, useState } from 'react';
import { Table, Card, Tag } from 'antd';
import PageTitle from '../components/common/PageTitle';
import { getSchedule } from '../services/employeeService';
import FadeInContainer from '../components/common/FadeInContainer';

const Schedule = () => {
  const [schedule, setSchedule] = useState([]);

  useEffect(() => {
    getSchedule().then(setSchedule);
  }, []);

  const columns = [
    { title: 'Day', dataIndex: 'day', key: 'day', render: text => <span style={{ fontWeight: 500 }}>{text}</span> },
    { title: 'Shift', dataIndex: 'shift', key: 'shift', render: text => <Tag style={{ borderRadius: 12, border: 0, padding: '0 8px', background: '#F8F8F8', color: '#111111', fontWeight: 500 }}>{text}</Tag> },
    { title: 'Department', dataIndex: 'department', key: 'department', render: text => <Tag color="#000000" style={{ borderRadius: 12, border: 0, padding: '0 8px' }}>{text}</Tag> }
  ];

  const dataSource = schedule.length > 0 ? schedule.map((s, i) => ({ ...s, key: i, department: 'Engineering' })) : [
    { key: 1, day: 'Monday', shift: 'Morning', department: 'Engineering' },
    { key: 2, day: 'Tuesday', shift: 'Morning', department: 'Engineering' },
  ];

  return (
    <FadeInContainer className="page-container">
      <PageTitle title="Schedule" subtitle="Temporal and shift-allocation surface." />
      
      <Card style={{ borderRadius: 12, padding: 0 }} styles={{ body: { padding: 0 } }}>
        <Table columns={columns} dataSource={dataSource} pagination={false} />
      </Card>
    </FadeInContainer>
  );
};

export default Schedule;
