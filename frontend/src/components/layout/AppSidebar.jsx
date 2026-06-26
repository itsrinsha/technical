import React, { useRef } from 'react';
import { Layout, Menu, ConfigProvider } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  DashboardOutlined,
  ProjectOutlined,
  UserOutlined,
  FileTextOutlined,
  CalendarOutlined,
  LineChartOutlined,
  DollarOutlined,
  LogoutOutlined
} from '@ant-design/icons';
import useAuth from '../../hooks/useAuth';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const { Sider } = Layout;

const AppSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const siderRef = useRef(null);

  useGSAP(() => {
    gsap.from(siderRef.current, {
      x: -260,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    });
  }, []);

  const handleMenuClick = ({ key }) => {
    if (key === 'logout') {
      logout();
      navigate('/');
    } else {
      navigate(key);
    }
  };

  const menuItems = [
    { key: '/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: '/tasks', icon: <ProjectOutlined />, label: 'Task Management' },
    { key: '/attendance', icon: <UserOutlined />, label: 'Attendance' },
    { key: '/report', icon: <FileTextOutlined />, label: 'Daily Report' },
    { key: '/schedule', icon: <CalendarOutlined />, label: 'Schedule' },
    { key: '/performance', icon: <LineChartOutlined />, label: 'Performance' },
    { key: '/salary', icon: <DollarOutlined />, label: 'Salary' },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Logout' },
  ];

  return (
    <div ref={siderRef} style={{ zIndex: 10 }}>
      <Sider
        breakpoint="lg"
        collapsedWidth="0"
        width={260}
        style={{ background: '#0F0F0F', height: '100vh', position: 'sticky', top: 0, left: 0 }}
      >
        <div style={{ height: '32px', margin: '24px 16px', color: '#FFFFFF', fontSize: '20px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 24, height: 24, background: '#FFFFFF', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: '#0F0F0F', fontSize: 14, fontWeight: 800 }}>E</span>
          </div>
          ERP Portal
        </div>
        <ConfigProvider
          theme={{
            components: {
              Menu: {
                itemBg: '#0F0F0F',
                itemColor: '#6B7280',
                itemHoverColor: '#FFFFFF',
                itemHoverBg: '#1C1C1C',
                itemSelectedColor: '#000000',
                itemSelectedBg: '#FFFFFF',
                itemBorderRadius: 8,
                itemMarginInline: 12,
              }
            }
          }}
        >
          <Menu
            mode="inline"
            selectedKeys={[location.pathname]}
            onClick={handleMenuClick}
            items={menuItems}
            style={{ background: '#0F0F0F', borderRight: 0 }}
          />
        </ConfigProvider>
      </Sider>
    </div>
  );
};

export default AppSidebar;
