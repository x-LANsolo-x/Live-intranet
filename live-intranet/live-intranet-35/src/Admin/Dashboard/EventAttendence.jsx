"use client";

import React, { useEffect, useState } from "react";
import styles from "./EventAttendence.module.css";
import apiClient from "../../config/apiClient";

const EventAttendence = () => {
  const [eventRequests, setEventRequests] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [attendanceData, setAttendanceData] = useState(null);

  const [isLoadingList, setIsLoadingList] = useState(false);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [error, setError] = useState(null);

  // Fetch initial list of event requests from your live API
  useEffect(() => {
    const fetchEventRequests = async () => {
      setIsLoadingList(true);
      setError(null);
      try {
        // This calls your live API: GET /get_all_event_request/
        const response = await apiClient.get("get_all_event_request/");
        if (!response || !response.data) {
          throw new Error(
            "Failed to fetch event requests: Invalid API response"
          );
        }
        setEventRequests(response.data);
      } catch (err) {
        console.error("Error fetching event requests:", err);
        setError(
          err.message || "An error occurred while fetching event requests."
        );
      } finally {
        setIsLoadingList(false);
      }
    };

    fetchEventRequests();
  }, []);

  const handleEventSelect = async (eventRequest) => {
    setSelectedEvent(eventRequest);
    setIsLoadingDetails(true);
    setError(null);
    setAttendanceData(null); // Clear previous details

    try {
      // This calls your live API: GET /event-joinee-details/{er_id}/
      const response = await apiClient.get(
        `event-joinee-details/${eventRequest.er_id}/`
      );
      if (!response || !response.data) {
        throw new Error(
          "Failed to fetch attendance details: Invalid API response"
        );
      }
      setAttendanceData(response.data);
    } catch (err) {
      console.error("Error fetching attendance details:", err);
      setError(
        err.message || "An error occurred while fetching attendance details."
      );
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const handleBackToList = () => {
    setSelectedEvent(null);
    setAttendanceData(null);
    setError(null);
  };

  const handleToggleLock = async () => {
    if (!selectedEvent) return;

    try {
      const isLocking = !selectedEvent.attendance_locked;
      const response = await apiClient.post(`lock-attendance/${selectedEvent.er_id}/`);

      // Update local state
      const updatedEvent = {
        ...selectedEvent,
        attendance_locked: !selectedEvent.attendance_locked,
        attendance_locked_at: response.data.locked_at,
        attendance_locked_by_name: response.data.locked_by
      };

      setSelectedEvent(updatedEvent);

      // Also update in the list
      setEventRequests(prev => prev.map(ev =>
        ev.er_id === selectedEvent.er_id ? { ...ev, attendance_locked: updatedEvent.attendance_locked } : ev
      ));

      alert(`Attendance ${updatedEvent.attendance_locked ? 'locked' : 'unlocked'} successfully.`);
    } catch (err) {
      console.error("Error toggling lock:", err);
      alert("Failed to update lock status. " + (err.response?.data?.error || ""));
    }
  };

  // --- RENDER LOGIC ---

  if (isLoadingList) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading Event Requests...</p>
      </div>
    );
  }

  if (error && !selectedEvent) {
    return (
      <div className={styles.errorContainer}>
        <p className={styles.errorMessage}>Error: {error}</p>
      </div>
    );
  }

  // View: Attendance Details
  if (selectedEvent) {
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <button onClick={handleBackToList} className={styles.backButton}>
            ← Back to Event List
          </button>
          <h2 className={styles.pageTitle}>
            Attendance for: {selectedEvent.event_name}
            <span className={`${styles.lockStatusTag} ${selectedEvent.attendance_locked ? styles.locked : styles.active}`}>
              {selectedEvent.attendance_locked ? "🔒 LOCKED" : "🔓 ACTIVE"}
            </span>
          </h2>
          <button
            onClick={handleToggleLock}
            className={styles.backButton}
            style={{ marginLeft: 'auto', backgroundColor: selectedEvent.attendance_locked ? '#f0fdf4' : '#fee2e2' }}
          >
            {selectedEvent.attendance_locked ? "🔓 Unlock Attendance" : "🔒 Lock Attendance"}
          </button>
        </div>

        {selectedEvent.attendance_locked && (
          <div className={styles.lockInfo}>
            <span className={styles.lockInfoTitle}>Attendance Metadata</span>
            <span className={styles.lockMeta}>
              Locked on: {new Date(selectedEvent.attendance_locked_at).toLocaleString()}
            </span>
            <span className={styles.lockMeta}>
              Locked by: {selectedEvent.attendance_locked_by_name || "Authorized User"}
            </span>
          </div>
        )}

        {isLoadingDetails ? (
          <div className={styles.loadingContainer}>
            <div className={styles.loadingSpinner}></div>
            <p>Loading Attendance Details...</p>
          </div>
        ) : error ? (
          <div className={styles.errorContainerInline}>
            <p className={styles.errorMessage}>
              Error loading details: {error}
            </p>
          </div>
        ) : attendanceData ? (
          <>
            <div className={styles.eventSummary}>
              <p>
                <strong>Event:</strong> {attendanceData.event_name}
              </p>
              <p>
                <strong>Activity Type:</strong> {attendanceData.activity_type}
              </p>
              <p>
                <strong>Date:</strong> {attendanceData.start_date} (
                {attendanceData.start_time} - {attendanceData.end_time})
              </p>
              {attendanceData.entity && (
                <p>
                  <strong>Entity:</strong> {attendanceData.entity.entity_type} -{" "}
                  {attendanceData.entity.department}
                </p>
              )}
            </div>
            <div className={styles.tableContainer}>
              <h3 className={styles.tableTitle}>Joinee Details</h3>
              <div className={styles.tableWrapper}>
                <table className={styles.attendanceTable}>
                  <thead>
                    <tr>
                      <th>Member UID</th>
                      <th>QR Code</th>
                      <th>Session Code</th>
                      <th>Attendance Date</th>
                      <th>Status</th>
                      <th>Entry Time</th>
                      <th>Exit Time</th>
                      <th>Entry/Exit</th>
                      <th>Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attendanceData.joinees &&
                      attendanceData.joinees.length > 0 ? (
                      attendanceData.joinees.map((joinee) =>
                        joinee.attendances.map((attendance, index) => (
                          <tr
                            key={`${joinee.ej_id}-${index}`}
                            className={styles.tableRow}
                          >
                            <td>{joinee.member_uid}</td>
                            <td>{attendance.qr_code}</td>
                            <td>{joinee.session_code}</td>
                            <td>{attendance.attendance_date}</td>
                            <td>
                              <span
                                className={`${styles.status} ${attendance.is_present
                                    ? styles.present
                                    : styles.absent
                                  }`}
                              >
                                {attendance.is_present ? "Present" : "Absent"}
                              </span>
                            </td>
                            <td>{attendance.entry_time || "-"}</td>
                            <td>{attendance.exit_time || "-"}</td>
                            <td>
                              <div className={styles.entryExitStatus}>
                                {attendance.is_entry && (
                                  <span
                                    className={`${styles.statusBadge} ${styles.entry}`}
                                  >
                                    Entry
                                  </span>
                                )}
                                {attendance.is_exit && (
                                  <span
                                    className={`${styles.statusBadge} ${styles.exit}`}
                                  >
                                    Exit
                                  </span>
                                )}
                              </div>
                            </td>
                            <td>{attendance.remarks || "-"}</td>
                          </tr>
                        ))
                      )
                    ) : (
                      <tr>
                        <td colSpan="9" className={styles.noDataCell}>
                          No joinee data available for this event.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : null}
      </div>
    );
  }

  // View: Event List
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.pageTitle}> Attendance List Event-Wise</h2>
      </div>
      {eventRequests.length === 0 ? (
        <div className={styles.noDataContainer}>
          <p>No event requests found.</p>
        </div>
      ) : (
        <div className={styles.eventListContainer}>
          {eventRequests.map((eventReq) => (
            <div
              key={eventReq.er_id}
              className={styles.eventCard}
              onClick={() => handleEventSelect(eventReq)}
            >
              <h3 className={styles.eventCardTitle}>{eventReq.event_name}</h3>
              <p className={styles.eventCardDetail}>
                <strong>Registration Name:</strong>{" "}
                {eventReq.reg_details.registeration_name}
              </p>
              <p className={styles.eventCardDetail}>
                <strong>Entity:</strong> {eventReq.reg_details.entity} (
                {eventReq.reg_details.department})
              </p>
              <p className={styles.eventCardDetail}>
                <strong>Status:</strong>{" "}
                <span
                  className={`${styles.statusTag} ${styles[eventReq.status.toLowerCase()]
                    }`}
                >
                  {eventReq.status}
                </span>
                {eventReq.attendance_locked && (
                  <span className={`${styles.statusTag} ${styles.rejected}`} style={{ marginLeft: 8 }}>
                    LOCKED
                  </span>
                )}
              </p>
              <p className={styles.eventCardDetail}>
                <strong>Date:</strong> {eventReq.start_date || "Not set"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EventAttendence;
