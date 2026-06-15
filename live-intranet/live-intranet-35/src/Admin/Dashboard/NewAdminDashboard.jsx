import React, { useState, useEffect } from "react";
import styles from "./NewAdminDashboard.module.css";
import apiClient from "../../config/apiClient";
import { FiSearch, FiBell, FiUsers, FiCalendar, FiBox } from "react-icons/fi";
import { MdOutlineDocumentScanner, MdEventAvailable, MdGroupAdd, MdNotificationsActive } from "react-icons/md";
import NewProposedCalendar from "./NewProposedCalendar";
import NewEntities from "./NewEntities";
import NewUsers from "./NewUsers";
import NewConfiguration from "./NewConfiguration";

const NewAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  
  // Real data state structure
  const [userData, setUserData] = useState({ totalUsers: 365 });
  const [activityData, setActivityData] = useState({ eventPublishRequests: 1 });
  const [entityCounts, setEntityCounts] = useState({ total: 175 });
  const [proposedCalender, setProposedCalendar] = useState([]);

  useEffect(() => {
    const fetchCalendarData = async () => {
      try {
        const response = await fetch("http://localhost:5005/api/all-proposed-calendar");
        const result = await response.json();
        setProposedCalendar(result.events || []);
      } catch (error) {
        console.error("Error fetching calendar data for overview:", error);
      }
    };
    fetchCalendarData();
  }, []);

  const departmentEventData = React.useMemo(() => {
    const deptStats = {};
    proposedCalender.forEach(ev => {
      // Map entityName or Department
      const isClub = ev['EntityType'] === 'Club';
      const isDept = ev['EntityType'] === 'Department';
      const entity = ev['Club Name'] || 'Unknown';
      const status = (ev['Status'] || 'Pending').toLowerCase();
      
      if (isDept) {
        if (!deptStats[entity]) {
          deptStats[entity] = { department: entity, proposed: 0, completed: 0 };
        }
        deptStats[entity].proposed += 1;
        if (status === 'approved' || status === 'completed') {
          deptStats[entity].completed += 1;
        }
      }
    });

    const depts = Object.values(deptStats);
    // Return top 5 or all if less
    return depts.length > 0 ? depts.slice(0, 5) : [
      { department: 'No Data', proposed: 0, completed: 0 }
    ];
  }, [proposedCalender]);

  const flagshipEventData = React.useMemo(() => {
    // For simplicity, grouping by Month from "Proposed Date" if available
    const monthStats = {};
    proposedCalender.forEach(ev => {
      const type = (ev['Event/activity Type'] || 'Regular').toLowerCase().trim();
      let monthStr = 'Unknown';
      const dateStr = ev['Proposed Date'];
      if (dateStr) {
        const d = new Date(dateStr);
        if (!isNaN(d)) {
          monthStr = d.toLocaleString('default', { month: 'long' });
        }
      }

      if (!monthStats[monthStr]) {
        monthStats[monthStr] = { month: monthStr, flagships: 0, regular: 0 };
      }

      if (type === 'flagship') {
        monthStats[monthStr].flagships += 1;
      } else {
        monthStats[monthStr].regular += 1;
      }
    });

    const months = Object.values(monthStats);
    return months.length > 0 ? months.slice(0, 5) : [
      { month: 'No Data', flagships: 0, regular: 0 }
    ];
  }, [proposedCalender]);

  return (
    <div className={styles.dashboardContainer}>
      
      {/* Top Navigation Bar */}
      <div className={styles.adminTopNav}>
        <div className={styles.navTitle}>Admin Dashboard</div>
        <div className={styles.navTabs}>
          <button 
            className={activeTab === 'overview' ? styles.activeTab : styles.tab}
            onClick={() => setActiveTab('overview')}
          >Overview</button>
          <button 
            className={activeTab === 'proposed' ? styles.activeTab : styles.tab}
            onClick={() => setActiveTab('proposed')}
          >Proposed Calendar</button>
          <button 
            className={activeTab === 'entities' ? styles.activeTab : styles.tab}
            onClick={() => setActiveTab('entities')}
          >Entities</button>
          <button 
            className={activeTab === 'users' ? styles.activeTab : styles.tab}
            onClick={() => setActiveTab('users')}
          >Users</button>
          <button 
            className={activeTab === 'configuration' ? styles.activeTab : styles.tab}
            onClick={() => setActiveTab('configuration')}
          >Configuration</button>
        </div>
        <div className={styles.navRight}>
          <div className={styles.searchBox}>
            <FiSearch className={styles.searchIcon} />
            <input type="text" placeholder="Search data..." />
          </div>
          <div className={styles.bellIcon}>
            <FiBell />
          </div>
        </div>
      </div>

      {/* Main Dashboard Content */}
      {activeTab === 'overview' && (
        <div className={styles.dashboardContent}>
          
          {/* Top Stat Cards */}
          <div className={styles.statsRow}>
            <div className={styles.statCard}>
              <div className={styles.statInfo}>
                <div className={styles.statLabel}>TOTAL USERS</div>
                <div className={styles.statValue}>{userData.totalUsers}</div>
                <div className={styles.statSub}>
                  <span className={styles.positive}>↗ +12%</span> from last month
                </div>
              </div>
              <div className={`${styles.statIcon} ${styles.iconUsers}`}>
                <FiUsers />
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statInfo}>
                <div className={styles.statLabel}>ACTIVE EVENTS</div>
                <div className={styles.statValue}>{activityData.eventPublishRequests}</div>
                <div className={styles.statSub}>
                  🕒 Next event in 2 days
                </div>
              </div>
              <div className={`${styles.statIcon} ${styles.iconEvents}`}>
                <FiCalendar />
              </div>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statInfo}>
                <div className={styles.statLabel}>TOTAL ENTITIES</div>
                <div className={styles.statValue}>{entityCounts.total}</div>
                <div className={styles.statSub}>
                  <span className={styles.negative}>! 2 require attention</span>
                </div>
              </div>
              <div className={`${styles.statIcon} ${styles.iconEntities}`}>
                <FiBox />
              </div>
            </div>
          </div>

          {/* Charts & Notifications Grid */}
          <div className={styles.mainGrid}>
            
            {/* Left Column for Charts */}
            <div className={styles.leftColumn}>
              
              {/* Department Events Chart */}
              <div className={styles.chartCard}>
                <div className={styles.chartHeader}>
                  <div>
                    <h3>Department-wise Events</h3>
                    <p>Performance comparison across core departments</p>
                  </div>
                  <div className={styles.toggleGroup}>
                    <button className={`${styles.toggleBtn} ${styles.toggleBtnActive}`}>Monthly</button>
                    <button className={styles.toggleBtn}>Weekly</button>
                  </div>
                </div>
                
                <div className={styles.barChartContainer}>
                  {departmentEventData.map((dept, i) => (
                    <div className={styles.barGroup} key={i}>
                      <div className={styles.barPair}>
                        <div className={styles.barWrapper}>
                          <div className={`${styles.bar} ${styles.barProposed}`} style={{ height: `${(dept.proposed/30)*200}px` }}>
                            <span className={styles.barValue}>{dept.proposed}</span>
                          </div>
                        </div>
                        <div className={styles.barWrapper}>
                          <div className={`${styles.bar} ${styles.barCompleted}`} style={{ height: `${(dept.completed/30)*200}px` }}>
                            <span className={styles.barValue}>{dept.completed}</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.barLabel}>{dept.department}</div>
                    </div>
                  ))}
                </div>
                <div className={styles.chartLegend}>
                  <div className={styles.legendItem}>
                    <div className={styles.legendDot} style={{backgroundColor: '#311b92'}}></div>
                    <span>Proposed Events</span>
                  </div>
                  <div className={styles.legendItem}>
                    <div className={styles.legendDot} style={{backgroundColor: '#00796b'}}></div>
                    <span>Completed Events</span>
                  </div>
                </div>
              </div>

              {/* Flagship Events Analysis */}
              <div className={styles.chartCard}>
                <div className={styles.chartHeader}>
                  <h3>Flagship Events Analysis</h3>
                  <a href="#" className={styles.viewReportLink}>View Detailed Report →</a>
                </div>
                
                <div className={styles.flagshipContainer}>
                  <div className={styles.barChartContainer} style={{width: '100%', height: '250px', borderBottom: 'none'}}>
                    {flagshipEventData.map((month, index) => (
                      <div key={index} className={styles.barGroup}>
                        <div className={styles.barPair}>
                          <div className={styles.barWrapper}>
                            <div className={styles.bar} style={{ height: `${(month.flagships / 5) * 200}px`, backgroundColor: "#ff9f1c" }}>
                              <span className={styles.barValue}>{month.flagships}</span>
                            </div>
                            <span className={styles.barTitle}>Flagship</span>
                          </div>
                          <div className={styles.barWrapper}>
                            <div className={styles.bar} style={{ height: `${(month.regular / 20) * 200}px`, backgroundColor: "#118ab2" }}>
                              <span className={styles.barValue}>{month.regular}</span>
                            </div>
                            <span className={styles.barTitle}>Regular</span>
                          </div>
                        </div>
                        <div className={styles.barLabel} style={{bottom: '-40px'}}>{month.month.substring(0, 3)}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.chartLegend} style={{justifyContent: 'flex-start', paddingLeft: '40px', marginTop: 0}}>
                  <div className={styles.legendItem}>
                    <div className={styles.legendDot} style={{backgroundColor: '#ff9800'}}></div>
                    <span>Flagship</span>
                  </div>
                  <div className={styles.legendItem}>
                    <div className={styles.legendDot} style={{backgroundColor: '#3f51b5'}}></div>
                    <span>Regular</span>
                  </div>
                </div>
              </div>
              
            </div>

            {/* Right Column for Notifications */}
            <div className={styles.rightColumn}>
              <div className={styles.notificationsCard}>
                <div className={styles.notifHeader}>
                  <h3>Recent Notifications</h3>
                  <span className={styles.newBadge}>4 NEW</span>
                </div>
                
                <div className={styles.notifList}>
                  <div className={styles.notifItem}>
                    <div className={`${styles.notifIcon} ${styles.notifBlue}`}>
                      <MdOutlineDocumentScanner />
                    </div>
                    <div className={styles.notifContent}>
                      <div className={styles.notifTitleRow}>
                        <span className={styles.notifTitle}>New Event Request</span>
                        <span className={styles.notifTime}>2h ago</span>
                      </div>
                      <div className={styles.notifDesc}>CSE department requested approval for Tech Symposium.</div>
                    </div>
                  </div>

                  <div className={styles.notifItem}>
                    <div className={`${styles.notifIcon} ${styles.notifGreen}`}>
                      <MdEventAvailable />
                    </div>
                    <div className={styles.notifContent}>
                      <div className={styles.notifTitleRow}>
                        <span className={styles.notifTitle}>Event Approved</span>
                        <span className={styles.notifTime}>5h ago</span>
                      </div>
                      <div className={styles.notifDesc}>Annual Cultural Fest has been approved by admin.</div>
                    </div>
                  </div>

                  <div className={styles.notifItem}>
                    <div className={`${styles.notifIcon} ${styles.notifPurple}`}>
                      <MdGroupAdd />
                    </div>
                    <div className={styles.notifContent}>
                      <div className={styles.notifTitleRow}>
                        <span className={styles.notifTitle}>New Member Registration</span>
                        <span className={styles.notifTime}>1d ago</span>
                      </div>
                      <div className={styles.notifDesc}>10 new members registered for Photography Club.</div>
                    </div>
                  </div>

                  <div className={styles.notifItem}>
                    <div className={`${styles.notifIcon} ${styles.notifRed}`}>
                      <MdNotificationsActive />
                    </div>
                    <div className={styles.notifContent}>
                      <div className={styles.notifTitleRow}>
                        <span className={styles.notifTitle}>Upcoming Deadline</span>
                        <span className={styles.notifTime}>1d ago</span>
                      </div>
                      <div className={styles.notifDesc}>Registration for Hackathon closes in 24 hours.</div>
                    </div>
                  </div>
                </div>

                <a href="#" className={styles.viewAllLink}>View All Activity</a>
              </div>
            </div>
            
          </div>

          {/* Bottom Insights Row */}
          <div className={styles.bottomRow}>
            <div className={styles.insightsBanner}>
              <div className={styles.insightsContent}>
                <h3>Smart Management Insights</h3>
                <p>Our AI engine has detected a 15% efficiency boost in the CSE department's event scheduling this quarter.</p>
                <button className={styles.insightsBtn}>Explore Insights</button>
              </div>
              <div className={styles.insightsGraphics}></div>
            </div>
            
            <div className={styles.addWidgetCard}>
              <div className={styles.addIcon}>+</div>
              <div>Add Custom Widget</div>
            </div>
          </div>

        </div>
      )}

      {activeTab === 'proposed' && (
        <NewProposedCalendar />
      )}

      {activeTab === 'entities' && (
        <NewEntities />
      )}

      {activeTab === 'users' && (
        <NewUsers />
      )}

      {activeTab === 'configuration' && (
        <NewConfiguration />
      )}
    </div>
  );
};

export default NewAdminDashboard;
