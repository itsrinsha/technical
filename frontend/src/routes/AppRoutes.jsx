import { Routes, Route } from 'react-router-dom';
import Login from '../pages/Login';
import DashboardLayout from '../components/layout/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import Dashboard from '../pages/Dashboard';
import Tasks from '../pages/Tasks';
import Attendance from '../pages/Attendance';
import DailyReport from '../pages/DailyReport';
import Schedule from '../pages/Schedule';
import Performance from '../pages/Performance';
import Salary from '../pages/Salary';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="report" element={<DailyReport />} />
        <Route path="schedule" element={<Schedule />} />
        <Route path="performance" element={<Performance />} />
        <Route path="salary" element={<Salary />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
