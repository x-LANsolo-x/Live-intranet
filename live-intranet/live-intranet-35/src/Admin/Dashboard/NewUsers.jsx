import React, { useState, useEffect } from 'react';
import styles from './NewUsers.module.css';
import apiClient from "../../config/apiClient";
import { FiMoreVertical, FiEdit2 } from 'react-icons/fi';
import { FaUsers, FaUserGraduate, FaUserTie, FaUserPlus } from 'react-icons/fa';

const NewUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // Assuming an endpoint exists, else fallback
        const res = await apiClient.get('/all-users/');
        if (res.data && res.data.length > 0) {
          setUsers(res.data);
        } else {
          throw new Error('No data');
        }
      } catch (error) {
        setUsers([
          { id: 1, initials: 'JD', name: 'John Doe', email: 'john.doe@example.com', role: 'Student', lastLogin: '2025-04-26\n09:45 AM', status: 'Active', avatarBg: '#e0e7ff', avatarColor: '#4338ca' },
          { id: 2, initials: 'JS', name: 'Jane Smith', email: 'jane.smith@example.com', role: 'Faculty', lastLogin: '2025-04-26\n08:30 AM', status: 'Active', avatarBg: '#ccfbf1', avatarColor: '#0f766e' },
          { id: 3, initials: 'RJ', name: 'Robert Johnson', email: 'robert.j@example.com', role: 'Secretary', lastLogin: '2025-04-25\n04:15 PM', status: 'Active', avatarBg: '#ede9fe', avatarColor: '#6d28d9' },
          { id: 4, initials: 'ED', name: 'Emily Davis', email: 'emily.d@example.com', role: 'Student', lastLogin: '2025-04-25\n02:20 PM', status: 'Inactive', avatarBg: '#ffedd5', avatarColor: '#c2410c' },
          { id: 5, initials: 'MW', name: 'Michael Wilson', email: 'michael.w@example.com', role: 'Student', lastLogin: '2025-04-24\n11:10 AM', status: 'Suspended', avatarBg: '#fee2e2', avatarColor: '#b91c1c' }
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className={styles.container}>
      
      {/* Top Stats */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>TOTAL USERS</span>
            <h2 className={styles.statValue}>1,250</h2>
            <span className={`${styles.statSub} ${styles.statSubGreen}`}>↗ +12% this month</span>
          </div>
          <div className={`${styles.statIcon} ${styles.iconUsers}`}><FaUsers /></div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>FACULTY</span>
            <h2 className={styles.statValue}>65</h2>
            <span className={styles.statSub}>5.2% of total</span>
          </div>
          <div className={`${styles.statIcon} ${styles.iconFaculty}`}><FaUserGraduate /></div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>SECRETARY</span>
            <h2 className={styles.statValue}>15</h2>
            <span className={styles.statSub}>1.2% of total</span>
          </div>
          <div className={`${styles.statIcon} ${styles.iconSec}`}><FaUserTie /></div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>NEW REGISTRATIONS</span>
            <h2 className={styles.statValue}>42</h2>
            <span className={`${styles.statSub} ${styles.statSubRed}`}>! Awaiting Review</span>
          </div>
          <div className={`${styles.statIcon} ${styles.iconReg}`}><FaUserPlus /></div>
        </div>
      </div>

      {/* Donut Charts */}
      <div className={styles.chartsGrid}>
        
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>User Status</h3>
            <FiMoreVertical className={styles.moreIcon} />
          </div>
          <div className={styles.donutContainer}>
            <div className={styles.donutWrapper}>
              <div className={styles.donutChartStatus}>
                <div className={styles.donutInner}>
                  <span className={styles.donutTotal}>1.2k</span>
                  <span className={styles.donutLabel}>Total</span>
                </div>
              </div>
            </div>
            <div className={styles.donutLegend}>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#211181'}}></div> Active
                </div>
                <span className={styles.legendValue}>68%</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#0d9488'}}></div> Inactive
                </div>
                <span className={styles.legendValue}>26%</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#dc2626'}}></div> Suspended
                </div>
                <span className={styles.legendValue}>6%</span>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <h3 className={styles.chartTitle}>User Roles Distribution</h3>
            <FiMoreVertical className={styles.moreIcon} />
          </div>
          <div className={styles.donutContainer}>
            <div className={styles.donutWrapper}>
              <div className={styles.donutChartRoles}>
                <div className={styles.donutInner}>
                  <span className={styles.donutTotal}>4</span>
                  <span className={styles.donutLabel}>Categories</span>
                </div>
              </div>
            </div>
            <div className={styles.donutLegend}>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#211181'}}></div> Students
                </div>
                <span className={styles.legendValue}>92%</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#0d9488'}}></div> Faculty
                </div>
                <span className={styles.legendValue}>5%</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#d97706'}}></div> Secretaries
                </div>
                <span className={styles.legendValue}>2%</span>
              </div>
              <div className={styles.legendItem}>
                <div className={styles.legendHeader}>
                  <div className={styles.legendDot} style={{backgroundColor: '#dc2626'}}></div> Admins
                </div>
                <span className={styles.legendValue}>1%</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Activity Bar Chart */}
      <div className={styles.activityCard}>
        <div className={styles.activityHeader}>
          <div>
            <h3 className={styles.activityTitle}>User Activity (Last 7 Days)</h3>
            <p className={styles.activitySub}>Daily log-ins and new registrations comparison</p>
          </div>
          <div className={styles.activityLegend}>
            <div className={styles.activityLegendItem}>
              <div className={styles.legendDot} style={{backgroundColor: '#211181'}}></div> Logins
            </div>
            <div className={styles.activityLegendItem}>
              <div className={styles.legendDot} style={{backgroundColor: '#0d9488'}}></div> New Registrations
            </div>
          </div>
        </div>
        
        <div className={styles.barChart}>
          {[
            { day: 'MON', bHeight: 110, tHeight: 30 },
            { day: 'TUE', bHeight: 120, tHeight: 20 },
            { day: 'WED', bHeight: 90, tHeight: 15 },
            { day: 'THU', bHeight: 80, tHeight: 15 },
            { day: 'FRI', bHeight: 60, tHeight: 10 },
            { day: 'SAT', bHeight: 55, tHeight: 5 },
            { day: 'SUN', bHeight: 130, tHeight: 30 }
          ].map((item, i) => (
            <div className={styles.barGroup} key={i}>
              <div className={styles.stackedBar}>
                <div className={styles.stackTop} style={{ height: `${item.tHeight}px` }}></div>
                <div className={styles.stackBottom} style={{ height: `${item.bHeight}px` }}></div>
              </div>
              <span className={styles.barLabel}>{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent User Activity Table */}
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Recent User Activity</h3>
          <div className={styles.tableActions}>
            <button className={styles.actionBtn}>Export CSV</button>
            <button className={styles.actionBtn}>Filter</button>
          </div>
        </div>
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Last Login</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>
                    <div className={styles.userCell}>
                      <div className={styles.avatar} style={{ backgroundColor: user.avatarBg, color: user.avatarColor }}>
                        {user.initials}
                      </div>
                      <span className={styles.userName}>{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td><span className={styles.roleBadge}>{user.role}</span></td>
                  <td style={{ whiteSpace: 'pre-line' }}>{user.lastLogin}</td>
                  <td>
                    <span className={
                      user.status === 'Active' ? styles.statusActive : 
                      user.status === 'Inactive' ? styles.statusInactive : 
                      styles.statusSuspended
                    }>
                      {user.status}
                    </span>
                  </td>
                  <td>
                    <div className={styles.actionLinks}>
                      <span style={{cursor:'pointer'}}>View</span>
                      <FiEdit2 className={styles.iconEdit} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={styles.tableFooter}>
          <span className={styles.showingText}>Showing 1 to 5 of 1,250 entries</span>
          <div className={styles.pagination}>
            <button className={styles.pageBtn}>Previous</button>
            <button className={`${styles.pageBtn} ${styles.pageBtnActive}`}>1</button>
            <button className={styles.pageBtn}>2</button>
            <button className={styles.pageBtn}>3</button>
            <button className={styles.pageBtn}>Next</button>
          </div>
        </div>
      </div>

    </div>
  );
};

export default NewUsers;
