import React, { useEffect, useState } from 'react';
import ProposedCalendar from '../coord/ProposedCalendar';
import EventPublicationForm from './EventPublicationForm';
import styles from './ClubDashboard.module.css';

const ClubDashboard = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('calendar');

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUserDetails(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return <div style={{ fontSize: '2rem', padding: '100px' }}>Loading...</div>;
  }

  return (
    <div style={{ padding: '2rem', background: '#f0f4f8', minHeight: '100vh', zIndex: 9999 }}>
      
      <div style={{ background: '#182848', color: 'white', padding: '2rem', borderRadius: '12px', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0, fontSize: '2.5rem' }}>
          Welcome back, {userDetails?.name || 'Club'}!
        </h1>
        <p style={{ margin: '0.5rem 0 0 0', opacity: 0.8 }}>
          Manage your upcoming events and publications.
        </p>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
        <button 
          onClick={() => setActiveTab('calendar')}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: activeTab === 'calendar' ? '#182848' : 'white', 
            color: activeTab === 'calendar' ? 'white' : '#182848', 
            border: 'none', 
            borderRadius: '8px', 
            fontWeight: 'bold', 
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          Proposed Calendar
        </button>
        <button 
          onClick={() => setActiveTab('publication')}
          style={{ 
            padding: '0.75rem 1.5rem', 
            background: activeTab === 'publication' ? '#182848' : 'white', 
            color: activeTab === 'publication' ? 'white' : '#182848', 
            border: 'none', 
            borderRadius: '8px', 
            fontWeight: 'bold', 
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
          }}
        >
          Event Publication
        </button>
      </div>

      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        {activeTab === 'calendar' ? (
          <ProposedCalendar />
        ) : (
          <EventPublicationForm />
        )}
      </div>

    </div>
  );
};

export default ClubDashboard;
