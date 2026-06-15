import React from 'react';
import styles from './NewConfiguration.module.css';
import { FiPlus, FiSettings } from 'react-icons/fi';
import { FaLayerGroup, FaUserShield, FaBuilding, FaCalendarAlt } from 'react-icons/fa';

const NewConfiguration = () => {
  return (
    <div className={styles.container}>
      
      {/* Top Stats */}
      <div className={styles.statsRow}>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>ENTITY TYPES</span>
            <h2 className={styles.statValue}>4</h2>
          </div>
          <div className={`${styles.statIcon} ${styles.iconEntity}`}><FaLayerGroup /></div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>ROLES</span>
            <h2 className={styles.statValue}>5</h2>
          </div>
          <div className={`${styles.statIcon} ${styles.iconRoles}`}><FaUserShield /></div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>DEPARTMENTS</span>
            <h2 className={styles.statValue}>4</h2>
          </div>
          <div className={`${styles.statIcon} ${styles.iconDept}`}><FaBuilding /></div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statInfo}>
            <span className={styles.statLabel}>SESSIONS</span>
            <h2 className={styles.statValue}>3</h2>
          </div>
          <div className={`${styles.statIcon} ${styles.iconSession}`}><FaCalendarAlt /></div>
        </div>
      </div>

      {/* Progress Cards */}
      <div className={styles.progressGrid}>
        
        <div className={styles.progressCard}>
          <div className={styles.progressHeader}>
            <h3 className={styles.progressTitle}>Configuration Progress</h3>
            <span className={styles.badgeTrack}>On Track</span>
          </div>
          <div className={styles.progressList}>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Entity Types</span>
                <span className={styles.progressVal}>4/5 (80%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '80%', backgroundColor: '#211181'}}></div>
              </div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Roles</span>
                <span className={styles.progressVal}>5/8 (63%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '63%', backgroundColor: '#0d9488'}}></div>
              </div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Permissions</span>
                <span className={styles.progressVal}>5/5 (100%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '100%', backgroundColor: '#9a3412'}}></div>
              </div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Departments</span>
                <span className={styles.progressVal}>8/10 (80%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '80%', backgroundColor: '#f97316'}}></div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.progressCard}>
          <div className={styles.progressHeader}>
            <h3 className={styles.progressTitle}>System Health</h3>
            <span className={styles.badgeStable}>
              <div className={styles.dotStable}></div> System Stable
            </span>
          </div>
          <div className={styles.progressList}>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Server Uptime</span>
                <span className={styles.progressVal}>99.8/100 (100%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '100%', backgroundColor: '#0d9488'}}></div>
              </div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Database Performance</span>
                <span className={styles.progressVal}>92.5/100 (93%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '93%', backgroundColor: '#211181'}}></div>
              </div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>API Response Time</span>
                <span className={styles.progressVal}>85.3/100 (85%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '85%', backgroundColor: '#f97316'}}></div>
              </div>
            </div>
            <div className={styles.progressItem}>
              <div className={styles.progressInfo}>
                <span>Storage Usage</span>
                <span className={styles.progressVal}>68.7/100 (69%)</span>
              </div>
              <div className={styles.barTrack}>
                <div className={styles.barFill} style={{width: '69%', backgroundColor: '#dc2626'}}></div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Kanban Columns */}
      <div className={styles.columnsGrid}>
        
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <h3 className={styles.columnTitle}>Entity Types</h3>
            <FiSettings className={styles.columnIcon} />
          </div>
          <div className={styles.cardList}>
            <div className={styles.itemCard}>CLUB</div>
            <div className={styles.itemCard}>DEPARTMENT SOCIETY</div>
            <div className={styles.itemCard}>PROFESSIONAL SOCIETY</div>
            <div className={styles.itemCard}>COMMUNITY</div>
          </div>
          <button className={styles.addBtn}>
            <FiPlus /> Add Entity Type
          </button>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <h3 className={styles.columnTitle}>Roles</h3>
          </div>
          <div className={styles.cardList}>
            <div className={styles.itemCard}>Admin</div>
            <div className={styles.itemCard}>User</div>
            <div className={styles.itemCard}>Faculty</div>
            <div className={styles.itemCard}>Student</div>
            <div className={styles.itemCard}>Secretary</div>
          </div>
          <button className={styles.addBtn}>
            <FaUserShield style={{fontSize: '11px', color: '#6b7280'}}/> Add Role
          </button>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <h3 className={styles.columnTitle}>Departments</h3>
          </div>
          <div className={styles.cardList}>
            <div className={styles.itemCard}>Computer Science</div>
            <div className={styles.itemCard}>Electrical Engineering</div>
            <div className={styles.itemCard}>Mechanical Engineering</div>
            <div className={styles.itemCard}>Civil Engineering</div>
          </div>
          <button className={styles.addBtn}>
            <FaBuilding style={{fontSize: '11px', color: '#6b7280'}}/> Add Department
          </button>
        </div>

        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <h3 className={styles.columnTitle}>Sessions</h3>
          </div>
          <div className={styles.cardList}>
            <div className={styles.itemCard}>
              2024-2025
              <span className={styles.activeBadge}>ACTIVE</span>
            </div>
            <div className={styles.itemCard}>2023-2024</div>
            <div className={styles.itemCard}>2022-2023</div>
          </div>
          <button className={styles.addBtn}>
            <FaCalendarAlt style={{fontSize: '11px', color: '#6b7280'}}/> Add Session
          </button>
        </div>

      </div>

    </div>
  );
};

export default NewConfiguration;
