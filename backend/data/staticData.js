const staticData = {
  attendance: {
    presentDays: 20,
    absentDays: 2,
    leaveDays: 1
  },
  schedule: [
    { day: 'Monday', shift: 'Morning' },
    { day: 'Tuesday', shift: 'Morning' },
    { day: 'Wednesday', shift: 'Evening' },
    { day: 'Thursday', shift: 'Evening' },
    { day: 'Friday', shift: 'Morning' }
  ],
  salary: {
    base: 5000,
    bonus: 500,
    deductions: 200,
    net: 5300
  },
  performance: {
    rating: 4.5,
    feedback: 'Excellent work this quarter.'
  },
  reports: [
    { id: 1, title: 'Q1 Report', date: '2026-03-31' },
    { id: 2, title: 'Q2 Report', date: '2026-06-30' }
  ],
  info: {
    department: 'Engineering',
    role: 'Software Engineer',
    joinDate: '2024-01-15'
  }
};

module.exports = staticData;
