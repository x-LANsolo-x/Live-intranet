import React from 'react';
import { Layout, Tabs } from 'antd';
import { CalendarOutlined, FileDoneOutlined } from '@ant-design/icons';
import NewProposedCalendar from '../../Admin/Dashboard/NewProposedCalendar';
import DataAnalystEventApproval from './DataAnalystEventApproval';

const { Content } = Layout;

const DataAnalystDashboard = () => {
  const items = [
    {
      key: '1',
      label: (
        <span>
          <CalendarOutlined />
          Proposed Calendar
        </span>
      ),
      children: <NewProposedCalendar />,
    },
    {
      key: '2',
      label: (
        <span>
          <FileDoneOutlined />
          Event Approvals
        </span>
      ),
      children: <DataAnalystEventApproval />,
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh', background: '#f5f7fa' }}>
      <Content style={{ margin: '24px', padding: 24, background: '#fff', borderRadius: '8px' }}>
        <h2 style={{ marginBottom: '24px', color: '#182848' }}>Data Analyst Portal</h2>
        <Tabs defaultActiveKey="1" items={items} />
      </Content>
    </Layout>
  );
};

export default DataAnalystDashboard;
