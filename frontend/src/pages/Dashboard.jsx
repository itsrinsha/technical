import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Table, Typography } from 'antd';
import { CheckCircleOutlined, SyncOutlined, FileTextOutlined } from '@ant-design/icons';
import useAuth from '../hooks/useAuth';
import PageTitle from '../components/common/PageTitle';
import StatCard from '../components/common/StatCard';
import { getTasks } from '../services/taskService';
import { getAttendance } from '../services/employeeService';
import FadeInContainer from '../components/common/FadeInContainer';

const { Title, Text } = Typography;

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [attendance, setAttendance] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksData, attendanceData] = await Promise.all([
          getTasks(),
          getAttendance()
        ]);
        setTasks(tasksData);
        setAttendance(attendanceData);
      } catch (error) {
        console.error("Failed to fetch dashboard data");
      }
    };
    fetchData();
  }, []);

  const completed = tasks.filter(t => t.status === 'Completed').length;
  const pending = tasks.length - completed;

  const taskColumns = [
    { title: 'Title', dataIndex: 'title', key: 'title', render: text => <span style={{ fontWeight: 500 }}>{text}</span> },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'Priority', dataIndex: 'priority', key: 'priority' },
  ];

  return (
    <FadeInContainer className="page-container">
      <PageTitle title={`Welcome back, ${user?.email?.split('@')[0]}!`} subtitle="Here is what's happening with your projects today." />
      
      <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
        <Col xs={24} sm={8}>
          <StatCard title="Total Tasks" value={tasks.length} icon={<FileTextOutlined />} color="#111111" trend="up" trendValue="+12%" />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard title="Completed" value={completed} icon={<CheckCircleOutlined />} color="#1E8E3E" trend="up" trendValue="+5%" />
        </Col>
        <Col xs={24} sm={8}>
          <StatCard title="Pending" value={pending} icon={<SyncOutlined spin />} color="#C58A00" trend="down" trendValue="-2%" />
        </Col>
      </Row>

      <Row gutter={[24, 24]}>
        <Col xs={24} lg={16}>
          <Card title={<span style={{ fontWeight: 600 }}>Recent Tasks</span>} style={{ borderRadius: 12 }}>
            <Table 
              dataSource={tasks.slice(0, 5)} 
              columns={taskColumns} 
              rowKey="id" 
              pagination={false} 
              size="middle"
            />
          </Card>
        </Col>
        <Col xs={24} lg={8}>
          <Card title={<span style={{ fontWeight: 600 }}>Attendance Summary</span>} style={{ borderRadius: 12, height: '100%' }}>
            {attendance ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid #E5E5E5' }}>
                  <Text type="secondary">Present Days</Text>
                  <Text style={{ fontWeight: 600 }}>{attendance.presentDays}</Text>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: 16, borderBottom: '1px solid #E5E5E5' }}>
                  <Text type="secondary">Absent Days</Text>
                  <Text style={{ fontWeight: 600 }}>{attendance.absentDays}</Text>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Text type="secondary">Leave Days</Text>
                  <Text style={{ fontWeight: 600 }}>{attendance.leaveDays}</Text>
                </div>
              </div>
            ) : <p>Loading...</p>}
          </Card>
        </Col>
      </Row>
    </FadeInContainer>
  );
};

export default Dashboard;
