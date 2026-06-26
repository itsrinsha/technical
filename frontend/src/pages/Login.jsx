import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Typography, message, Row, Col } from 'antd';
import { useNavigate, Navigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const onFinish = async (values) => {
    setLoading(true);
    try {
      await login(values.email, values.password);
      message.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      message.error(error.response?.data?.error || 'Invalid credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ height: '100vh', background: '#F6F7F9' }}>
      <Row style={{ height: '100%' }}>
        <Col xs={0} md={10} lg={12} style={{ 
          background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', 
          display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', color: 'white', padding: '0 10%' 
        }}>
          <div style={{ width: 48, height: 48, background: 'white', borderRadius: 12, marginBottom: 32 }}></div>
          <Title level={1} style={{ color: 'white', fontSize: 48, fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>ERP Portal</Title>
          <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 20, marginTop: 16 }}>The enterprise operating system for your team.</Text>
        </Col>
        <Col xs={24} md={14} lg={12} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: 24 }}>
          <div style={{ width: '100%', maxWidth: 400 }}>
            <div style={{ marginBottom: 32 }}>
              <Title level={2} style={{ fontSize: 32, fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>Sign in</Title>
              <Text type="secondary" style={{ fontSize: 16 }}>Please enter your details to continue.</Text>
            </div>
            
            <Form name="login" layout="vertical" initialValues={{ remember: true }} onFinish={onFinish} size="large" requiredMark={false}>
              <Form.Item label={<span style={{ fontWeight: 500 }}>Email Address</span>} name="email" rules={[{ required: true, message: 'Please input your email!' }, { type: 'email', message: 'Invalid email' }]}>
                <Input placeholder="admin@example.com" />
              </Form.Item>
              
              <Form.Item label={<span style={{ fontWeight: 500 }}>Password</span>} name="password" rules={[{ required: true, message: 'Please input your password!' }]}>
                <Input.Password placeholder="••••••••" />
              </Form.Item>
              
              <Form.Item style={{ marginBottom: 24 }}>
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>Remember me</Checkbox>
                </Form.Item>
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" style={{ width: '100%', height: 44, fontSize: 16, fontWeight: 500 }} loading={loading}>
                  Sign in
                </Button>
              </Form.Item>
            </Form>
          </div>
        </Col>
      </Row>
    </div>
  );
};

export default Login;
