import React, { useEffect, useState } from 'react';
import { Table, Card, Tag, Row, Col, Statistic } from 'antd';
import PageTitle from '../components/common/PageTitle';
import { getAttendance } from '../services/employeeService';
import FadeInContainer from '../components/common/FadeInContainer';
import StatCard from '../components/common/StatCard';

const Attendance = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    getAttendance().then(setData);
  }, []);

  const sampleHistory = Array.from({ length: 10 }).map((_, i) => ({
    key: i,
    date: `2026-06-${20 - i}`,
    checkIn: '09:00 AM',
    checkOut: '05:00 PM',
    status: i % 7 === 0 ? 'Absent' : 'Present',
    hours: i % 7 === 0 ? 0 : 8
  }));

  const columns = [
    { title: 'Date', dataIndex: 'date', key: 'date', render: text => <span style={{ fontWeight: 500 }}>{text}</span> },
    { title: 'Check In', dataIndex: 'checkIn', key: 'checkIn', render: text => <span style={{ color: '#6B7280' }}>{text}</span> },
    { title: 'Check Out', dataIndex: 'checkOut', key: 'checkOut', render: text => <span style={{ color: '#6B7280' }}>{text}</span> },
    { 
      title: 'Status', 
      dataIndex: 'status', 
      key: 'status',
      render: (status) => (
        <Tag color={status === 'Present' ? '#1E8E3E' : '#C62828'} style={{ borderRadius: 12, border: 0, padding: '0 8px' }}>{status}</Tag>
      )
    },
    { title: 'Hours', dataIndex: 'hours', key: 'hours', align: 'right' },
  ];

  return (
    <FadeInContainer className="page-container">
      <PageTitle title="Attendance History" subtitle="View your presence tracking and historical logs." />
      
      <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
        <Col xs={8}>
          <StatCard title="Present" value={data?.presentDays || 0} color="#1E8E3E" />
        </Col>
        <Col xs={8}>
          <StatCard title="Absent" value={data?.absentDays || 0} color="#C62828" />
        </Col>
        <Col xs={8}>
          <StatCard title="On Leave" value={data?.leaveDays || 0} color="#C58A00" />
        </Col>
      </Row>

      <Card style={{ borderRadius: 12, padding: 0 }} styles={{ body: { padding: 0 } }}>
        <Table columns={columns} dataSource={sampleHistory} pagination={false} />
      </Card>
    </FadeInContainer>
  );
};

export default Attendance;
