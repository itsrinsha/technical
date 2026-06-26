import React, { useEffect, useState } from 'react';
import { Card, Timeline, Typography } from 'antd';
import PageTitle from '../components/common/PageTitle';
import { getReports } from '../services/employeeService';
import FadeInContainer from '../components/common/FadeInContainer';

const { Text } = Typography;

const DailyReport = () => {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    getReports().then(setReports);
  }, []);

  const timelineItems = reports.length > 0 ? reports.map(r => ({
    color: '#000000',
    children: (
      <div style={{ marginBottom: 16 }}>
        <p style={{ margin: 0, fontSize: 16, color: '#111111' }}><strong style={{ fontWeight: 600 }}>{r.date}</strong> - {r.title}</p>
        <Text type="secondary" style={{ fontSize: 14 }}>Generated and submitted successfully.</Text>
      </div>
    )
  })) : [
    { color: '#000000', children: <div style={{ marginBottom: 16 }}><p style={{ margin: 0, fontSize: 16, color: '#111111' }}><strong style={{ fontWeight: 600 }}>Today</strong> - Reviewed PRs for 3 hours</p><Text type="secondary">All tests passed.</Text></div> },
    { color: '#1E8E3E', children: <div style={{ marginBottom: 16 }}><p style={{ margin: 0, fontSize: 16, color: '#111111' }}><strong style={{ fontWeight: 600 }}>Yesterday</strong> - Updated Technical Documentation</p><Text type="secondary">Merged into main.</Text></div> }
  ];

  return (
    <FadeInContainer className="page-container">
      <PageTitle title="Daily Report" subtitle="Your daily activity and summary logs." />
      
      <Card style={{ borderRadius: 12, paddingTop: 24 }}>
        <Timeline items={timelineItems} />
      </Card>
    </FadeInContainer>
  );
};

export default DailyReport;
