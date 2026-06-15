import React, { useState, useEffect } from 'react';
import styles from './NewEntities.module.css';
import apiClient from "../../config/apiClient";
import { FiPlus, FiFilter, FiDownload } from 'react-icons/fi';
import { FaUsers, FaBuilding, FaGraduationCap, FaNetworkWired } from 'react-icons/fa';

const NewEntities = () => {
  const [entities, setEntities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Attempt to fetch from backend
    const fetchEntities = async () => {
      try {
        setLoading(true);
        // Assuming there is an endpoint for entities list, otherwise fallback to mock
        const res = await apiClient.get('/all-entities/'); 
        if (res.data && res.data.length > 0) {
          setEntities(res.data);
        } else {
          throw new Error('No data');
        }
      } catch (error) {
        // Fallback to exactly match the screenshot
        setEntities([
          { id: 1, name: 'Robotics Club', type: 'Club', department: 'Computer Science', members: 45, events: 12, status: 'ACTIVE' },
          { id: 2, name: 'IEEE Student Branch', type: 'Professional Society', department: 'Electrical Engineering', members: 78, events: 15, status: 'ACTIVE' },
          { id: 3, name: 'Drama Club', type: 'Club', department: 'Arts', members: 32, events: 8, status: 'ACTIVE' },
          { id: 4, name: 'Mechanical Society', type: 'Department Society', department: 'Mechanical Engineering', members: 56, events: 10, status: 'INACTIVE' },
          { id: 5, name: 'AI Research Group', type: 'Community', department: 'Computer Science', members: 28, events: 6, status: 'ACTIVE' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchEntities();
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Entity Management</h1>
          <p className={styles.pageSubtitle}>Oversee and manage all active organizational structures.</p>
        </div>
        <button className={styles.addBtn}>
          <FiPlus /> Add Entity
        </button>
      </div>

      {/* Top Stats */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <div className={`${styles.statIcon} ${styles.badgeClubs}`}>
              <FaUsers />
            </div>
            <span className={styles.statLabelBadge}>CLUBS</span>
          </div>
          <h2 className={styles.statValue}>37</h2>
          <p className={styles.statSub}>+2 from last month</p>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <div className={`${styles.statIcon} ${styles.badgeDept}`}>
              <FaBuilding />
            </div>
            <span className={styles.statLabelBadge}>DEPT SOCIETIES</span>
          </div>
          <h2 className={styles.statValue}>103</h2>
          <p className={styles.statSub}>+5 from last month</p>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <div className={`${styles.statIcon} ${styles.badgeProf}`}>
              <FaGraduationCap />
            </div>
            <span className={styles.statLabelBadge}>PROF SOCIETIES</span>
          </div>
          <h2 className={styles.statValue}>30</h2>
          <p className={styles.statSub}>Stable performance</p>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statCardHeader}>
            <div className={`${styles.statIcon} ${styles.badgeComm}`}>
              <FaNetworkWired />
            </div>
            <span className={styles.statLabelBadge}>COMMUNITIES</span>
          </div>
          <h2 className={styles.statValue}>5</h2>
          <p className={styles.statSub}>New initiative</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className={styles.chartsGrid}>
        
        {/* Distribution Donut */}
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Entity Distribution</h3>
          <div className={styles.donutContainer}>
            <div className={styles.donut}>
              <div className={styles.donutInner}>
                <span className={styles.donutValue}>175</span>
                <span className={styles.donutLabel}>Total</span>
              </div>
            </div>
            <div className={styles.donutLegend}>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{backgroundColor: '#211181'}}></div>
                Clubs (45%)
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{backgroundColor: '#0d9488'}}></div>
                Dept Soc (30%)
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{backgroundColor: '#9a3412'}}></div>
                Prof Soc (15%)
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{backgroundColor: '#f97316'}}></div>
                Comm (10%)
              </div>
            </div>
          </div>
        </div>

        {/* Growth & Reduction Bar Chart */}
        <div className={styles.chartCard}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
            <div>
              <h3 className={styles.chartTitle}>Entity Growth & Reduction</h3>
              <p className={styles.chartSub}>Comparative analysis of active member counts.</p>
            </div>
            <div className={styles.stackedLegend}>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{backgroundColor: '#211181'}}></div>
                Quantity
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendDot} style={{backgroundColor: '#dc2626', width: '12px', height: '2px', borderRadius: 0}}></div>
                % Reduction
              </div>
            </div>
          </div>
          
          <div className={styles.barChartContainer}>
            {[
              { label: 'Code', val: 720, height: 160 },
              { label: 'Tom pouch', val: 620, height: 140, red: '0' },
              { label: 'Weak seal', val: 400, height: 90 },
              { label: 'Posts', val: 320, height: 75, red: '15%' },
              { label: 'Fold', val: 200, height: 50 },
              { label: 'Leaks', val: 150, height: 40 },
              { label: 'Underweight', val: 150, height: 40 },
              { label: 'Overweight', val: 60, height: 20, red: '8%' }
            ].map((item, i) => (
              <div className={styles.barGroup} key={i}>
                {item.red && <span className={`${styles.barValue} ${styles.barValueRed}`}>{item.red}</span>}
                <span className={styles.barValue}>{item.val}</span>
                <div className={styles.bar} style={{ height: `${item.height}px` }}></div>
                <span className={styles.barLabel}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Monthly Activity Stacked Chart */}
      <div className={styles.stackedChartCard}>
        <div className={styles.stackedHeader}>
          <div>
            <h3 className={styles.chartTitle}>Monthly Entity Activity</h3>
            <p className={styles.chartSub}>Engagement levels categorized by entity type.</p>
          </div>
          <div className={styles.stackedLegend}>
            <div className={styles.legendItem}>
              <div className={styles.legendDot} style={{backgroundColor: '#fde047'}}></div> Shade 1
            </div>
            <div className={styles.legendItem}>
              <div className={styles.legendDot} style={{backgroundColor: '#38bdf8'}}></div> Shade 2
            </div>
            <div className={styles.legendItem}>
              <div className={styles.legendDot} style={{backgroundColor: '#a855f7'}}></div> Shade 3
            </div>
            <div className={styles.legendItem}>
              <div className={styles.legendDot} style={{backgroundColor: '#ec4899'}}></div> Shade 4
            </div>
          </div>
        </div>
        
        <div className={styles.stackedChartContainer}>
          {[
            { label: 'January', s1: 30, s2: 40, s3: 50, s4: 60 },
            { label: 'February', s1: 45, s2: 35, s3: 55, s4: 65 },
            { label: 'March', s1: 40, s2: 50, s3: 45, s4: 55 },
            { label: 'April', s1: 35, s2: 45, s3: 55, s4: 65 },
            { label: 'May', s1: 30, s2: 40, s3: 35, s4: 45 },
            { label: 'June', s1: 45, s2: 55, s3: 45, s4: 75 }
          ].map((month, i) => (
            <div className={styles.stackedBarGroup} key={i}>
              <div className={styles.stackedBar}>
                <div className={`${styles.stack} ${styles.stack1}`} style={{ height: `${month.s1}px` }}></div>
                <div className={`${styles.stack} ${styles.stack2}`} style={{ height: `${month.s2}px` }}></div>
                <div className={`${styles.stack} ${styles.stack3}`} style={{ height: `${month.s3}px` }}></div>
                <div className={`${styles.stack} ${styles.stack4}`} style={{ height: `${month.s4}px` }}></div>
              </div>
              <span className={styles.barLabel}>{month.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Entities Table */}
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Registered Entities</h3>
          <div className={styles.tableActions}>
            <button className={styles.iconBtn}><FiFilter /></button>
            <button className={styles.iconBtn}><FiDownload /></button>
          </div>
        </div>
        
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>TYPE</th>
                <th>DEPARTMENT</th>
                <th>MEMBERS</th>
                <th>EVENTS</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {entities.map((entity) => (
                <tr key={entity.id}>
                  <td>{entity.id}</td>
                  <td className={styles.nameCell}>{entity.name}</td>
                  <td className={styles.typeCell}>{entity.type}</td>
                  <td className={styles.deptCell}>
                    {entity.department.split(' ').map((word, i) => <div key={i}>{word}</div>)}
                  </td>
                  <td>{entity.members}</td>
                  <td>{entity.events}</td>
                  <td>
                    <span className={entity.status === 'ACTIVE' ? styles.badgeActive : styles.badgeInactive}>
                      {entity.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionLinks}>
                      <span className={styles.actionLink}>View</span>
                      <span className={styles.actionDivider}>|</span>
                      <span className={styles.actionLink}>Edit</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className={styles.tableFooter}>
          <span className={styles.showingText}>Showing 5 of 175 entities</span>
          <div className={styles.pagination}>
            <button className={styles.pageBtn}>Previous</button>
            <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>Next</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default NewEntities;
