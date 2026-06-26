import React, { useEffect, useState } from 'react';
import { Card, Progress, Row, Col, Typography } from 'antd';
import PageTitle from '../components/common/PageTitle';
import { getPerformance } from '../services/employeeService';
import FadeInContainer from '../components/common/FadeInContainer';

const { Text } = Typography;

const Performance = () => {
  const [perf, setPerf] = useState(null);

  useEffect(() => {
    getPerformance().then(setPerf);
  }, []);

  return (
    <FadeInContainer className="page-container">
      <PageTitle title="Performance" subtitle="KPI and metric-surfacing." />
      
      <Row gutter={[24, 24]}>
        <Col xs={24} md={12}>
          <Card title={<span style={{ fontWeight: 600 }}>Monthly Performance</span>} style={{ borderRadius: 12 }}>
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <Progress type="dashboard" percent={perf?.rating ? (perf.rating / 5) * 100 : 90} format={() => `${perf?.rating || 4.5} / 5`} strokeColor="#000000" />
              <p style={{ marginTop: 24, color: '#111111', fontSize: 16 }}>{perf?.feedback || 'Excellent work this quarter. Keep it up.'}</p>
            </div>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title={<span style={{ fontWeight: 600 }}>KPI Breakdown</span>} style={{ borderRadius: 12 }}>
            <div style={{ marginBottom: 24 }}>
              <Text style={{ fontWeight: 500, display: 'block', marginBottom: 8 }}>Productivity</Text>
              <Progress percent={85} status="active" strokeColor="#000000" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <Text style={{ fontWeight: 500, display: 'block', marginBottom: 8 }}>Attendance</Text>
              <Progress percent={95} status="active" strokeColor="#000000" />
            </div>
            <div style={{ marginBottom: 24 }}>
              <Text style={{ fontWeight: 500, display: 'block', marginBottom: 8 }}>Completed Tasks</Text>
              <Progress percent={100} strokeColor="#1E8E3E" />
            </div>
          </Card>
        </Col>
      </Row>
    </FadeInContainer>
  );
};

export default Performance;
