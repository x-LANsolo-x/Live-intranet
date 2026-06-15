import { useEffect, useState } from "react";
import apiClient from "../../config/apiClient";
import styles from "./EventJoineeTable.module.css";

const EventJoineeTable = ({ erId }) => {
  const [eventData, setEventData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchUid, setSearchUid] = useState("");
  const [sessionFilter, setSessionFilter] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiClient.get(`/event-joinee-details/${erId}/`);
        setEventData(response.data);
      } catch (err) {
        console.error("API Error:", err);
        setError("Failed to load event data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [erId]);

  if (error) return <p className={styles.error}>{error}</p>;
  if (loading || !eventData) return <p className={styles.loading}>Loading...</p>;

  const {
    event_name,
    start_date,
    end_date,
    start_time,
    end_time,
    entity,
    joinees,
    attendance_locked,
    attendance_locked_at,
    attendance_locked_by_name
  } = eventData;

  // Apply filters
  const filteredJoinees = joinees.filter((joinee) => {
    return (
      joinee.member_uid.toLowerCase().includes(searchUid.toLowerCase()) &&
      (sessionFilter === "" || joinee.session_code === sessionFilter)
    );
  });

  const sessionCodes = [...new Set(joinees.map(j => j.session_code))];

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        Event: {event_name}
        <span className={`${styles.lockStatusTag} ${attendance_locked ? styles.locked : styles.active}`}>
          {attendance_locked ? "🔒 LOCKED" : "🔓 ACTIVE"}
        </span>
      </h2>

      {attendance_locked && attendance_locked_at && (
        <div className={styles.lockMetadata}>
          Attendance was locked on {new Date(attendance_locked_at).toLocaleString()} by {attendance_locked_by_name || 'Admin'}
        </div>
      )}

      <div className={styles.infoBox}>
        <p><strong>Date:</strong> {start_date} to {end_date}</p>
        <p><strong>Time:</strong> {start_time} to {end_time}</p>
        <p><strong>Entity Type:</strong> {entity.entity_type}</p>
        <p><strong>Department:</strong> {entity.department}</p>
        <p><strong>Registration Code:</strong> {entity.registration_code}</p>
        <p><strong>Registration Name:</strong> {entity.registration_name}</p>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search by Member UID"
          value={searchUid}
          onChange={(e) => setSearchUid(e.target.value)}
        />
        <select
          value={sessionFilter}
          onChange={(e) => setSessionFilter(e.target.value)}
        >
          <option value="">All Sessions</option>
          {sessionCodes.map((code) => (
            <option key={code} value={code}>{code}</option>
          ))}
        </select>
      </div>

      <h3 className={styles.subTitle}>Registered Joinees</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ej ID</th>
            <th>Member UID</th>
            <th>Session Code</th>
            <th>Attendance Count</th>
          </tr>
        </thead>
        <tbody>
          {filteredJoinees.length > 0 ? (
            filteredJoinees.map((joinee) => (
              <tr key={joinee.ej_id}>
                <td>{joinee.ej_id}</td>
                <td>{joinee.member_uid}</td>
                <td>{joinee.session_code}</td>
                <td>{joinee.attendances.length}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4">No matching joinees found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default EventJoineeTable;
