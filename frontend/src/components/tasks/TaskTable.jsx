import React from 'react';
import { Table, Tag, Button, Space, Popconfirm } from 'antd';
import { EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons';

const TaskTable = ({ tasks, loading, onEdit, onDelete, onView }) => {
  
  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      sorter: (a, b) => a.title.localeCompare(b.title),
      render: (text, record) => (
        <span 
          style={{ fontWeight: 500, color: '#111111', cursor: 'pointer' }} 
          onClick={() => onView(record)}
        >
          {text}
        </span>
      )
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      filters: [
        { text: 'Pending', value: 'Pending' },
        { text: 'In Progress', value: 'In Progress' },
        { text: 'Completed', value: 'Completed' },
      ],
      onFilter: (value, record) => record.status === value,
      render: status => {
        let color = status === 'Completed' ? '#1E8E3E' : status === 'In Progress' ? '#000000' : '#6B7280';
        return <Tag color={color} style={{ borderRadius: 12, padding: '0 8px', border: 0 }}>{status}</Tag>;
      }
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      filters: [
        { text: 'Low', value: 'Low' },
        { text: 'Medium', value: 'Medium' },
        { text: 'High', value: 'High' },
      ],
      onFilter: (value, record) => record.priority === value,
      render: priority => {
        let color = priority === 'High' ? '#C62828' : priority === 'Medium' ? '#C58A00' : '#1E8E3E';
        return <Tag color={color} style={{ borderRadius: 12, padding: '0 8px', border: 0 }}>{priority}</Tag>;
      }
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      sorter: (a, b) => new Date(a.dueDate) - new Date(b.dueDate),
      render: date => <span style={{ color: '#6B7280' }}>{date || 'No Date'}</span>
    },
    {
      title: '',
      key: 'actions',
      align: 'right',
      render: (_, record) => (
        <Space size="small">
          <Button type="text" icon={<EyeOutlined />} onClick={() => onView(record)} style={{ color: '#6B7280' }} />
          <Button type="text" icon={<EditOutlined />} onClick={() => onEdit(record)} style={{ color: '#6B7280' }} />
          <Popconfirm title="Delete Task" description="Are you sure?" onConfirm={() => onDelete(record.id)}>
            <Button type="text" danger icon={<DeleteOutlined />} style={{ color: '#C62828' }} />
          </Popconfirm>
        </Space>
      )
    }
  ];

  return (
    <Table 
      columns={columns} 
      dataSource={tasks} 
      rowKey="id" 
      loading={loading}
      pagination={{ pageSize: 10 }}
    />
  );
};

export default TaskTable;
