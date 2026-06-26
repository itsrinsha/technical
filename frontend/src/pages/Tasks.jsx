import React, { useEffect, useState } from 'react';
import { Card, Button, message, Input, Drawer, Typography, Tag, Divider } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import PageTitle from '../components/common/PageTitle';
import TaskTable from '../components/tasks/TaskTable';
import TaskForm from '../components/tasks/TaskForm';
import { getTasks, createTask, updateTask, deleteTask } from '../services/taskService';
import FadeInContainer from '../components/common/FadeInContainer';

const { Search } = Input;
const { Title, Text, Paragraph } = Typography;

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  
  // Drawer state
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [viewingTask, setViewingTask] = useState(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (e) {
      message.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateOrUpdate = async (values) => {
    setFormLoading(true);
    try {
      if (editingTask) {
        await updateTask(editingTask.id, values);
        message.success("Task updated successfully");
      } else {
        await createTask({ ...values, createdAt: new Date().toISOString() });
        message.success("Task created successfully");
      }
      setModalVisible(false);
      fetchTasks();
      if (drawerVisible) setDrawerVisible(false);
    } catch (e) {
      message.error("Action failed");
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      message.success("Task deleted");
      fetchTasks();
      if (viewingTask?.id === id) setDrawerVisible(false);
    } catch(e) {
      message.error("Failed to delete task");
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setModalVisible(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setModalVisible(true);
  };

  const openViewDrawer = (task) => {
    setViewingTask(task);
    setDrawerVisible(true);
  };

  const filteredTasks = tasks.filter(t => t.title.toLowerCase().includes(searchText.toLowerCase()) || (t.description && t.description.toLowerCase().includes(searchText.toLowerCase())));

  return (
    <FadeInContainer className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <PageTitle title="Task Management" subtitle="Manage your assignments across the board." />
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal} size="large" style={{ fontWeight: 500 }}>
          Create Task
        </Button>
      </div>
      
      <Card style={{ borderRadius: 12 }}>
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Search 
            placeholder="Search tasks..." 
            allowClear 
            onChange={(e) => setSearchText(e.target.value)}
            style={{ width: 300 }} 
          />
        </div>
        <TaskTable 
          tasks={filteredTasks} 
          loading={loading} 
          onEdit={openEditModal} 
          onDelete={handleDelete} 
          onView={openViewDrawer}
        />
      </Card>

      <TaskForm 
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onSubmit={handleCreateOrUpdate}
        initialValues={editingTask}
        loading={formLoading}
      />

      <Drawer
        title={<span style={{ fontWeight: 600 }}>Task Details</span>}
        placement="right"
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={400}
      >
        {viewingTask && (
          <div>
            <Title level={4} style={{ marginBottom: 8, color: '#111111' }}>{viewingTask.title}</Title>
            <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
              <Tag color={viewingTask.status === 'Completed' ? '#1E8E3E' : viewingTask.status === 'In Progress' ? '#000000' : '#6B7280'} style={{ borderRadius: 12, border: 0 }}>
                {viewingTask.status}
              </Tag>
              <Tag color={viewingTask.priority === 'High' ? '#C62828' : viewingTask.priority === 'Medium' ? '#C58A00' : '#1E8E3E'} style={{ borderRadius: 12, border: 0 }}>
                {viewingTask.priority} Priority
              </Tag>
            </div>
            
            <Text type="secondary" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Description</Text>
            <Paragraph style={{ marginTop: 8, color: '#111111', fontSize: 14 }}>
              {viewingTask.description || 'No description provided.'}
            </Paragraph>

            <Divider style={{ margin: '24px 0' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <Text type="secondary" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 4, fontWeight: 600 }}>Due Date</Text>
                <Text style={{ color: '#111111', fontWeight: 500 }}>{viewingTask.dueDate || 'No Date'}</Text>
              </div>
              <div>
                <Text type="secondary" style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block', marginBottom: 4, fontWeight: 600 }}>Created At</Text>
                <Text style={{ color: '#111111', fontWeight: 500 }}>{viewingTask.createdAt ? new Date(viewingTask.createdAt).toLocaleDateString() : 'Unknown'}</Text>
              </div>
            </div>

            <div style={{ marginTop: 40, display: 'flex', gap: 12 }}>
              <Button type="primary" onClick={() => { setDrawerVisible(false); openEditModal(viewingTask); }} style={{ fontWeight: 500 }}>Edit Task</Button>
            </div>
          </div>
        )}
      </Drawer>
    </FadeInContainer>
  );
};

export default Tasks;
