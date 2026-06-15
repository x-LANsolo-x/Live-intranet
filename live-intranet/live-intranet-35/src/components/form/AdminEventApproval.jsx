import React, { useEffect, useState } from 'react';
import { Table, Modal, Descriptions, Button, Tag, Space, Card, Typography } from 'antd';
import { MdOutlineVisibility } from 'react-icons/md';

const { Title } = Typography;

const AdminEventApproval = () => {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedForm, setSelectedForm] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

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
    } finally {
      setLoading(false);
    }
  };

  const showModal = (form) => {
    setSelectedForm(form);
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    setSelectedForm(null);
  };

  // Extract columns dynamically if needed, but we define static ones for the table view
  const columns = [
    {
      title: 'Submission Time',
      dataIndex: Object.keys(forms[0] || {})[0], // the first column is Timestamp
      key: 'timestamp',
      render: (text) => new Date(text).toLocaleString(),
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
      title: 'Venue',
      key: 'venue',
      render: (_, record) => record['Venue'] || Object.values(record)[10],
    },
    {
      title: 'Date & Time',
      key: 'dateTime',
      render: (_, record) => record['Date & Time'] || Object.values(record)[11],
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="primary" 
            icon={<MdOutlineVisibility />} 
            onClick={() => showModal(record)}
          >
            Review Details
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f7fa', minHeight: '100vh' }}>
      <Card style={{ borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Title level={2} style={{ marginBottom: '24px', color: '#182848' }}>Event Approvals Dashboard</Title>
        <p style={{ color: '#666', marginBottom: '24px' }}>
          Review all submitted event approval forms. Click on "Review Details" to inspect the full form data.
        </p>
        
        <Table 
          columns={columns} 
          dataSource={forms.map((f, i) => ({ ...f, key: i }))} 
          loading={loading}
          pagination={{ pageSize: 10 }}
          scroll={{ x: 'max-content' }}
        />
      </Card>

      <Modal
        title={
          <div style={{ fontSize: '1.25rem', fontWeight: 600, color: '#182848' }}>
            Approval Form Details
          </div>
        }
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <Button key="close" onClick={handleCancel}>
            Close
          </Button>
        ]}
        width={900}
        style={{ top: 20 }}
      >
        {selectedForm && (
          <Descriptions bordered column={{ xxl: 2, xl: 2, lg: 2, md: 1, sm: 1, xs: 1 }} size="small">
            {Object.entries(selectedForm).map(([key, value], index) => {
              if (!key || key.trim() === '') return null; // Skip empty headers
              return (
                <Descriptions.Item label={<span style={{ fontWeight: 500 }}>{key}</span>} key={index}>
                  {value ? (
                    value === 'Yes' || value === 'No' ? (
                      <Tag color={value === 'Yes' ? 'green' : 'default'}>{value}</Tag>
                    ) : (
                      value
                    )
                  ) : (
                    <span style={{ color: '#aaa' }}>-</span>
                  )}
                </Descriptions.Item>
              );
            })}
          </Descriptions>
        )}
      </Modal>
    </div>
  );
};

export default AdminEventApproval;