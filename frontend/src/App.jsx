import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import { ConfigProvider } from 'antd';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          fontFamily: "'Inter', sans-serif",
          colorPrimary: '#000000',
          colorTextBase: '#111111',
          colorTextSecondary: '#6B7280',
          colorBgBase: '#FFFFFF',
          colorBgLayout: '#F8F8F8',
          borderRadius: 12,
          colorSuccess: '#1E8E3E',
          colorWarning: '#C58A00',
          colorError: '#C62828',
          colorInfo: '#000000',
          colorBorder: '#E5E5E5',
        },
        components: {
          Card: {
            paddingLG: 24,
          },
          Table: {
            headerBg: '#F8F8F8',
            headerColor: '#6B7280',
            rowHoverBg: '#F8F8F8',
          }
        }
      }}
    >
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ConfigProvider>
  );
}

export default App;
