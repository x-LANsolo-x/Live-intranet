import React, { useEffect, useState } from 'react';
import { Table, Modal, Descriptions, Button, Tag, Space, Card, Typography, Select, message, Form, Input } from 'antd';
import { MdOutlineVisibility, MdEdit } from 'react-icons/md';

const { Title } = Typography;
const { Option } = Select;

const DataAnalystEventApproval = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedForm, setSelectedForm] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [editForm] = Form.useForm();
  
  const [eventTypeFilter, setEventTypeFilter] = useState('All');
  const [entityTypeFilter, setEntityTypeFilter] = useState('All');
  
  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5005/api/approval-forms');
      if (!response.ok) throw new Error('Failed to fetch approval forms');
      const data = await response.json();
      setForms(data.forms || []);
    } catch (error) {
      console.error('Error fetching forms:', error);
      message.error('Failed to load approval forms.');
    } finally {
      setLoading(false);
    }
  };

  const showModal = (form) => {
    setSelectedForm(form);
    setIsModalVisible(true);
  };

  const showEditModal = (form) => {
    setSelectedForm(form);
    editForm.setFieldsValue(form);
    setIsEditModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedForm(null);
  };

  const handleEditCancel = () => {
    setIsEditModalVisible(false);
    setSelectedForm(null);
  };

  const handleEditSubmit = (values) => {
    const updatedForms = forms.map(f => f.key === selectedForm.key ? { ...f, ...values } : f);
    setForms(updatedForms);
    message.success('Form details updated locally!');
    setIsEditModalVisible(false);
  };

  const handleStatusChange = async (newStatus, record) => {
    const eventName = record['Event Name'] || Object.values(record)[6];
    const entityName = record['Entity Name'] || Object.values(record)[5];
    
    try {
      message.loading({ content: 'Updating status...', key: 'updateStatus' });
      const response = await fetch('http://localhost:5005/api/update-master-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventName: eventName,
          entityName: entityName,
          newStatus: newStatus
        })
      });
      
      if (!response.ok) {
        throw new Error('Failed to update status');
      }
      
      message.success({ content: 'Status updated successfully!', key: 'updateStatus', duration: 2 });
    } catch (error) {
      console.error(error);
      message.error({ content: 'Error updating status', key: 'updateStatus', duration: 3 });
    }
  };

  const columns = [
    {
      title: 'Submission Time',
      dataIndex: Object.keys(forms[0] || {})[0],
      key: 'timestamp',
      render: (text) => text ? new Date(text).toLocaleString() : 'N/A',
    },
    {
      title: 'Entity Name',
      key: 'entityName',
      render: (_, record) => record['Entity Name'] || Object.values(record)[5],
    },
    {
      title: 'Event Name',
      key: 'eventName',
      render: (_, record) => record['Event Name'] || Object.values(record)[6],
    },
    {
      title: 'Event Type',
      key: 'eventType',
      render: (_, record) => record['Event Type'] || Object.values(record)[7] || 'Unknown',
    },
    {
      title: 'Venue',
      key: 'venue',
      render: (_, record) => record['Venue'] || Object.values(record)[10],
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button 
            type="default" 
            icon={<MdOutlineVisibility />} 
            onClick={() => showModal(record)}
            size="small"
          >
            View
          </Button>
          <Button 
            type="primary" 
            icon={<MdEdit />} 
            onClick={() => showEditModal(record)}
            size="small"
          >
            Edit
          </Button>
        </Space>
      ),
    },
    {
      title: 'Approval Status',
      key: 'approvalStatus',
      render: (_, record) => (
        <Select 
          defaultValue="Pending" 
          style={{ width: 160 }} 
          onChange={(val) => handleStatusChange(val, record)}
        >
          <Option value="Pending">Pending</Option>
          <Option value="Approved by DAA">Approved by DAA</Option>
          <Option value="Rejected">Rejected</Option>
        </Select>
      )
    }
  ];

  const filteredForms = forms.filter(form => {
    const eType = (form['Event Type'] || Object.values(form)[7] || 'Regular').toLowerCase().trim();
    const entType = (form['Entity Type'] || Object.values(form)[4] || '').toLowerCase().trim();
    
    const matchesEventType = eventTypeFilter === 'All' || eType.includes(eventTypeFilter.toLowerCase());
    const matchesEntityType = entityTypeFilter === 'All' || entType.includes(entityTypeFilter.toLowerCase());
    
    return matchesEventType && matchesEntityType;
  });

  return (
    <div style={{ padding: '24px', background: '#f5f7fa', minHeight: '100vh' }}>
      <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Title level={2} style={{ marginBottom: '8px', color: '#182848' }}>Event Approvals</Title>
        <p style={{ color: '#666', marginBottom: '24px' }}>
          Review event approval forms, edit details if necessary, and update the approval status to sync with the master tracker.
        </p>
        
        <div style={{ marginBottom: 16, display: 'flex', gap: '16px' }}>
          <Select 
            value={eventTypeFilter} 
            onChange={setEventTypeFilter}
            style={{ width: 200 }}
            options={[
              { value: 'All', label: 'All Event Types' },
              { value: 'Regular', label: 'Regular' },
              { value: 'Core', label: 'Core' },
              { value: 'Flagship', label: 'Flagship' },
            ]}
          />

          <Select 
            value={entityTypeFilter} 
            onChange={setEntityTypeFilter}
            style={{ width: 200 }}
            options={[
              { value: 'All', label: 'All Entity Types' },
              { value: 'Club', label: 'Clubs' },
              { value: 'Department', label: 'Departments' },
            ]}
          />
        </div>

        <Table 
          columns={columns} 
          dataSource={filteredForms.map((f, i) => ({ ...f, key: i }))} 
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 'max-content' }}
        />
      </Card>

      {/* View Details Modal */}
      <Modal
        title={<div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#182848' }}>Approval Form Details</div>}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[<Button key="close" onClick={handleCancel}>Close</Button>]}
        width={900}
        style={{ top: 20 }}
      >
        {selectedForm && (
          <Descriptions bordered column={{ xxl: 2, xl: 2, lg: 2, md: 1, sm: 1, xs: 1 }} size="small">
            {Object.entries(selectedForm).map(([key, value], index) => {
              if (!key || key.trim() === '' || key === 'key') return null;
              return (
                <Descriptions.Item label={<span style={{ fontWeight: 500 }}>{key}</span>} key={index}>
                  {value ? (
                    value === 'Yes' || value === 'No' ? (
                      <Tag color={value === 'Yes' ? 'green' : 'default'}>{value}</Tag>
                    ) : value
                  ) : <span style={{ color: '#aaa' }}>-</span>}
                </Descriptions.Item>
              );
            })}
          </Descriptions>
        )}
      </Modal>

      {/* Edit Details Modal */}
      <Modal
        title={<div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#182848' }}>Edit Form Details</div>}
        open={isEditModalVisible}
        onCancel={handleEditCancel}
        onOk={() => editForm.submit()}
        width={800}
        style={{ top: 20 }}
        okText="Save Changes"
      >
        {selectedForm && (
          <Form form={editForm} layout="vertical" onFinish={handleEditSubmit}>
            {Object.entries(selectedForm).map(([key, value], index) => {
              if (!key || key.trim() === '' || key === 'key') return null;
              return (
                <Form.Item label={key} name={key} key={index} style={{ marginBottom: '12px' }}>
                  <Input.TextArea autoSize={{ minRows: 1, maxRows: 4 }} />
                </Form.Item>
              );
            })}
          </Form>
        )}
      </Modal>
    </div>
  );
};

export default DataAnalystEventApproval;
