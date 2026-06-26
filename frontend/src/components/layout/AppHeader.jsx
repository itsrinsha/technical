import React, { useRef } from 'react';
import { Layout, Avatar, Badge, Space, Dropdown, Breadcrumb } from 'antd';
import { BellOutlined, UserOutlined } from '@ant-design/icons';
import { useLocation } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const { Header } = Layout;

const AppHeader = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const headerRef = useRef(null);

  useGSAP(() => {
    gsap.from(headerRef.current, {
      y: -20,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      delay: 0.1
    });
  }, []);

  const userMenu = {
    items: [
      {
        key: '1',
        label: 'Logout',
        onClick: logout,
      },
    ],
  };

  const pathSnippets = location.pathname.split('/').filter(i => i);
  const breadcrumbItems = pathSnippets.map((snippet, index) => {
    return {
      title: snippet.charAt(0).toUpperCase() + snippet.slice(1),
    };
  });

  return (
    <div ref={headerRef}>
      <Header style={{ 
        padding: '0 32px', 
        background: '#FFFFFF', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        borderBottom: '1px solid #E5E5E5',
        height: 72,
      }}>
        <div>
          <Breadcrumb items={[{ title: 'Home' }, ...breadcrumbItems]} />
        </div>
        <Space size="large">
          <Badge count={2} size="small" color="#000000">
            <BellOutlined style={{ fontSize: '20px', color: '#111111', cursor: 'pointer' }} />
          </Badge>
          <Dropdown menu={userMenu} placement="bottomRight" trigger={['click']}>
            <Space style={{ cursor: 'pointer', padding: '4px 8px', borderRadius: 8, transition: 'background 150ms' }} className="user-dropdown-hover">
              <Avatar style={{ backgroundColor: '#000000', color: '#FFFFFF' }} icon={<UserOutlined />} />
              <span style={{ fontWeight: 500, color: '#111111' }}>{user?.email?.split('@')[0]}</span>
            </Space>
          </Dropdown>
        </Space>
      </Header>
    </div>
  );
};

export default AppHeader;
