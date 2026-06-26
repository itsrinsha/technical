import api from './api';

export const getAttendance = async () => {
  const response = await api.get('/employee/attendance');
  return response.data;
};

export const getReports = async () => {
  const response = await api.get('/employee/reports');
  return response.data;
};

export const getSchedule = async () => {
  const response = await api.get('/employee/schedule');
  return response.data;
};

export const getPerformance = async () => {
  const response = await api.get('/employee/performance');
  return response.data;
};

export const getSalary = async () => {
  const response = await api.get('/employee/salary');
  return response.data;
};
