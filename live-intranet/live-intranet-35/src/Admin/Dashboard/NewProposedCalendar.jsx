import React, { useState, useEffect } from 'react';
import styles from './NewProposedCalendar.module.css';
import apiClient from "../../config/apiClient";
import { FiDownload, FiEye, FiCheckCircle } from 'react-icons/fi';
import { FaCar, FaUtensils, FaTools, FaGraduationCap } from 'react-icons/fa';
import EventDetailsModal from '../../coord/components/EventDetailsModal';
import { message } from 'antd';

const NewProposedCalendar = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [eventTypeFilter, setEventTypeFilter] = useState('All');
  const [entityTypeFilter, setEntityTypeFilter] = useState('All');

  const departmentStats = React.useMemo(() => {
    const stats = {};
    data.forEach(ev => {
      let deptName = 'Unknown';
      if (ev.entity_type === 'Department') {
        deptName = ev.originalData['NAME OF ENTITY(School/Department/Societies/Club/Chapter/Unit)'] || 'Unknown';
      } else {
        deptName = ev.originalData['Department Name'] || 'Unknown';
      }
      
      if (!deptName || deptName.trim() === '') deptName = 'Unknown';
      
      if (!stats[deptName]) {
        stats[deptName] = { count: 0, totalBudget: 0 };
      }
      stats[deptName].count += 1;
      
      let budgetStr = (ev.proposed_budget || '').toString().replace(/[^0-9]/g, '');
      let budget = parseInt(budgetStr, 10);
      if (!isNaN(budget)) {
        stats[deptName].totalBudget += budget;
      }
    });

    return Object.entries(stats)
      .map(([name, data]) => ({ name, ...data }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  const fetchAdminCalendar = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:5005/api/all-proposed-calendar");
      const result = await response.json();
      
      const transformedData = (result.events || []).map((ev, index) => ({
        pc_id: index + 1,
        event_name: ev['Event Name'] || 'Untitled Event',
        description: ev['Briefly elaborate about the outcome of the event'] || 'No description',
        activity_type: ev['Type of Activity'] || 'REGULAR',
        event_type: ev['Event/activity Type'] || 'Regular',
        proposed_budget: ev['Mention Proposed Budget [ in Numbers]'] || 0,
        status: ev['Status'] || 'Pending',
        entity_name: ev['Club Name'] || 'Unknown Entity',
        entity_type: ev['EntityType'] || 'Unknown',
        originalData: ev
      }));

      setData(transformedData);
    } catch (error) {
      console.log("Error fetching calendar:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminCalendar();
  }, []);

  const getBadgeClass = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'approved') return styles.badgeApproved;
    if (s === 'rejected') return styles.badgeRejected;
    return styles.badgePending;
  };

  const getStatusText = (status) => {
    if (!status) return 'Pending';
    return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
  };

  const filteredData = data.filter(event => {
    const matchesSearch = (event.event_name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (event.entity_name || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const eventStatus = (event.status || 'Pending').toLowerCase();
    const matchesStatus = statusFilter === 'All' || eventStatus === statusFilter.toLowerCase();
    
    const eType = (event.event_type || 'Regular').toLowerCase().trim();
    const matchesType = eventTypeFilter === 'All' || eType === eventTypeFilter.toLowerCase();
    
    const entType = (event.entity_type || '').toLowerCase();
    const matchesEntityType = entityTypeFilter === 'All' || entType === entityTypeFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesType && matchesEntityType;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, eventTypeFilter, entityTypeFilter]);

  return (
    <div className={styles.container}>
      
      {/* Table Section */}
      <div className={styles.section}>
        <div className={styles.header}>
          <h2 className={styles.headerTitle}>Proposed Calendar Data</h2>
          <button className={styles.exportBtn}>
            <FiDownload /> Export to Excel
          </button>
        </div>
        
        {/* Search and Filters */}
        <div style={{ padding: '16px 24px', display: 'flex', gap: '16px', borderBottom: '1px solid #f3f4f6', backgroundColor: '#fafafa', alignItems: 'center', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Search by event or entity name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', minWidth: '250px', outline: 'none' }}
          />
          
          <select 
            value={statusFilter} 
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', outline: 'none', backgroundColor: 'white' }}
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select 
            value={eventTypeFilter} 
            onChange={(e) => setEventTypeFilter(e.target.value)}
            style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', outline: 'none', backgroundColor: 'white' }}
          >
            <option value="All">All Event Types</option>
            <option value="Regular">Regular</option>
            <option value="Core">Core</option>
            <option value="Flagship">Flagship</option>
          </select>

          <select 
            value={entityTypeFilter} 
            onChange={(e) => setEntityTypeFilter(e.target.value)}
            style={{ padding: '8px 12px', border: '1px solid #e5e7eb', borderRadius: '6px', fontSize: '13px', outline: 'none', backgroundColor: 'white' }}
          >
            <option value="All">All Entity Types</option>
            <option value="Club">Clubs</option>
            <option value="Department">Departments</option>
          </select>
        </div>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>S.NO</th>
                <th>EVENT NAME</th>
                <th>EVENT TYPE</th>
                <th>ACTIVITY TYPE</th>
                <th>BUDGET</th>
                <th>STATUS</th>
                <th>ENTITY</th>
                <th>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((event, index) => (
                <tr key={event.pc_id || index}>
                  <td className={styles.sno}>{(startIndex + index + 1).toString().padStart(2, '0')}</td>
                  <td>
                    <h4 className={styles.eventName}>{event.event_name || 'Untitled Event'}</h4>
                    <p className={styles.eventSub}>
                      {event.description ? 
                        (event.description.length > 20 ? event.description.substring(0, 20) + '...' : event.description) 
                        : 'No description'}
                    </p>
                  </td>
                  <td className={styles.eventType} style={{ 
                    fontWeight: '700', 
                    color: (event.event_type || '').trim().toLowerCase() === 'core' ? '#d97706' : 
                           (event.event_type || '').trim().toLowerCase() === 'flagship' ? '#ef4444' : 
                           '#0F9D58' 
                  }}>
                    {(event.event_type || 'Regular').trim().toUpperCase()}
                  </td>
                  <td className={styles.activityType}>
                    {(event.activity_type && event.activity_type.length > 25 
                      ? event.activity_type.substring(0, 25) + '...' 
                      : event.activity_type || 'REGULAR').toUpperCase()}
                  </td>
                  <td className={styles.budget}>
                    ₹{event.proposed_budget || 0}
                  </td>
                  <td>
                    <span className={`${styles.badge} ${getBadgeClass(event.status)}`}>
                      {getStatusText(event.status)}
                    </span>
                  </td>
                  <td>
                    <p className={styles.entityText}>{event.entity_name}</p>
                  </td>
                  <td style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <button className={styles.actionBtn} onClick={() => {
                      setSelectedEvent(event.originalData);
                      setIsDetailsModalOpen(true);
                    }}>
                      <FiEye />
                    </button>
                    {event.status !== 'Approved by DAA' && event.status !== 'Form Submitted' && event.status !== 'Approved' && (
                      <button 
                        className={styles.actionBtn} 
                        style={{ color: '#0F9D58', borderColor: '#0F9D58' }}
                        title="Approve Event"
                        onClick={async () => {
                          try {
                            const eventName = event.event_name;
                            const entityName = event.entity_name;
                            const res = await fetch('http://localhost:5005/api/update-master-status', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({
                                eventName: eventName,
                                entityName: entityName,
                                newStatus: 'Approved by DAA'
                              })
                            });
                            if (!res.ok) throw new Error('Failed to approve');
                            message.success('Event approved successfully!');
                            fetchAdminCalendar();
                          } catch (err) {
                            message.error('Failed to approve event');
                          }
                        }}
                      >
                        <FiCheckCircle />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.paginationContainer}>
          <div className={styles.paginationInfo}>
            Showing {data.length === 0 ? 0 : startIndex + 1} to {Math.min(startIndex + itemsPerPage, data.length)} of {data.length} entries
          </div>
          <div className={styles.paginationControls}>
            <div className={styles.rowsPerPage}>
              <span className={styles.rowsLabel}>Rows per page:</span>
              <select 
                className={styles.rowsSelect} 
                value={itemsPerPage} 
                onChange={handleItemsPerPageChange}
              >
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
            <div className={styles.pageButtons}>
              <button 
                className={styles.pageBtn} 
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Previous
              </button>
              <span className={styles.pageText}>Page {currentPage} of {totalPages || 1}</span>
              <button 
                className={styles.pageBtn} 
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {isDetailsModalOpen && (
        <EventDetailsModal 
          event={selectedEvent} 
          onClose={() => setIsDetailsModalOpen(false)} 
        />
      )}

      {/* Analytics Section */}
      <div className={styles.section}>
        <div className={styles.chartHeader}>
          <h2 className={styles.chartTitle}>Department-wise Analytics Dashboard</h2>
          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>CHART TYPE</span>
              <select className={styles.filterSelect}>
                <option>Bar Chart</option>
              </select>
            </div>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>VIEW</span>
              <select className={styles.filterSelect}>
                <option>Event Count</option>
              </select>
            </div>
            <div className={styles.filterGroup}>
              <span className={styles.filterLabel}>DEPARTMENT FILTER</span>
              <select className={styles.filterSelect}>
                <option>All Departments ({departmentStats.length})</option>
              </select>
            </div>
          </div>
        </div>
        <div className={styles.chartContainer}>
          {departmentStats.length === 0 ? (
             <div style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No data available</div>
          ) : (
            departmentStats.slice(0, 6).map((stat, idx) => {
              const maxCount = departmentStats[0].count;
              const height = maxCount > 0 ? (stat.count / maxCount) * 280 : 0;
              return (
                <div className={styles.barGroup} key={idx}>
                  <div className={styles.bar} style={{ height: `${height}px` }} title={`${stat.count} events`}></div>
                  <span className={styles.barLabel}>{stat.name.length > 10 ? stat.name.substring(0, 10) + '...' : stat.name}</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Summary Section */}
      <div className={styles.summaryHeader}>
        <FiEye className={styles.summaryIcon} />
        <h2 className={styles.summaryTitle}>Department Statistics Summary</h2>
      </div>
      
      <div className={styles.summaryGrid}>
        {departmentStats.slice(0, 4).map((stat, idx) => {
           const avgBudget = stat.count > 0 ? Math.round(stat.totalBudget / stat.count) : 0;
           const icons = [FaCar, FaUtensils, FaTools, FaGraduationCap];
           const Icon = icons[idx % icons.length];
           const colors = ['#211181', '#0d9488', '#dc2626', '#d97706'];
           const maxBudget = Math.max(...departmentStats.map(s => s.totalBudget));
           const fillWidth = maxBudget > 0 ? (stat.totalBudget / maxBudget) * 100 : 0;
           return (
             <div className={styles.summaryCard} key={idx}>
               <div className={styles.cardHeader}>
                 <h3 className={styles.cardTitle}>{stat.name}</h3>
                 <Icon className={styles.cardIcon} />
               </div>
               <div className={styles.statRow}>
                 <span className={styles.statLabel}>Events:</span>
                 <span className={styles.statValue}>{stat.count}</span>
               </div>
               <div className={styles.statRow}>
                 <span className={styles.statLabel}>Total Budget:</span>
                 <span className={styles.statValueGreen}>₹{stat.totalBudget.toLocaleString()}</span>
               </div>
               <div className={styles.statRow}>
                 <span className={styles.statLabel}>Avg. Budget:</span>
                 <span className={styles.statValue}>₹{avgBudget.toLocaleString()}</span>
               </div>
               <div className={styles.progressBar}>
                 <div className={styles.progressFill} style={{ width: `${fillWidth}%`, backgroundColor: colors[idx % colors.length] }}></div>
               </div>
             </div>
           );
        })}
      </div>
      
      <div className={styles.footer}>
        © 2024 Admin Enterprise Dashboard - Premium Enterprise Modernism v2.0
      </div>

    </div>
  );
};

export default NewProposedCalendar;
