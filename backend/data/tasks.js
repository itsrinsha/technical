const { v4: uuidv4 } = require('uuid');

let tasks = [
  {
    id: uuidv4(),
    userId: 1, // Admin
    title: 'Review PRs',
    description: 'Review pull requests for the backend team',
    status: 'Pending',
    priority: 'High',
    dueDate: '2026-07-01',
    createdAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    userId: 2, // Employee
    title: 'Update documentation',
    description: 'Update the technical assessment documentation',
    status: 'In Progress',
    priority: 'Medium',
    dueDate: '2026-06-30',
    createdAt: new Date().toISOString()
  }
];

module.exports = tasks;
