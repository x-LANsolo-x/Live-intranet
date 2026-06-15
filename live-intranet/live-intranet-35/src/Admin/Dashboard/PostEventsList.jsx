"use client";

import { useState, useEffect } from "react";
import apiClient from "../../config/apiClient";
import styles from "./PostEventsList.module.css";
import {
  FaFileAlt,
  FaClipboardList,
  FaBullhorn,
  FaComments,
  FaImages,
  FaTable,
  FaEye,
  FaDownload,
  FaSync,
  FaFileExcel,
  FaCalendarAlt,
  FaClock,
  FaBuilding,
  FaCode,
  FaUserTie,
  FaLayerGroup,
} from "react-icons/fa";
import * as XLSX from "xlsx";

const PostEventsList = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [previews, setPreviews] = useState({});

  const [postEvents, setPostEvents] = useState([]);
  const [loadingPostEvents, setLoadingPostEvents] = useState(false);
  const [showTable, setShowTable] = useState(true);

  const fetchPostEvents = async () => {
    setLoadingPostEvents(true);
    try {
      // Get reg_id from localStorage
      const userData = localStorage.getItem("user");
      if (userData) {
        const user = JSON.parse(userData);
        if (user.role_name === "Admin") {
          const response = await apiClient.get(`post-events`);
         
          if (response.status === 200) {
            setPostEvents(response.data);
          }
        }
      }
    } catch (error) {
      console.error("Error fetching post events:", error);
      setPostEvents([]);
    } finally {
      setLoadingPostEvents(false);
    }
  };

  const removeFile = (key) => {
    setPreviews((prevPreviews) => {
      const newPreviews = { ...prevPreviews };
      delete newPreviews[key];
      return newPreviews;
    });
  };

  useEffect(() => {
    fetchPostEvents();
  }, []);

  const handlePreview = (url, fileName) => {
    if (url) {
      window.open(url, "_blank");
    }
  };

  const handleDownload = (url, fileName) => {
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName || "document";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const downloadExcel = () => {
    // Prepare data for Excel export
    const excelData = postEvents.map((event) => {
      return {
        "Event Name": event.event_name,
        "Activity Type": event.activity_type,
        Priority: event.priority,
        Description: event.description,
        "Start Date": event.start_date,
        "End Date": event.end_date,
        "Start Time": event.start_time,
        "End Time": event.end_time,
        Organization: event.registeration_name,
        "Reg Code": event.registeration_code,
        Entity: event.entity_name,
        Department: event.department_name,
        "Uploaded On": event.uploaded_on,
        "Has Final Report": event.document_pdf ? "Yes" : "No",
        "Has M2M Report": event.m_2_m ? "Yes" : "No",
        "Has Circular": event.circular ? "Yes" : "No",
        "Has Feedback": event.feedback_pdf ? "Yes" : "No",
        "Has Images": event.image_pdf ? "Yes" : "No",
        "Has Attendance": event.attendance_sheet ? "Yes" : "No",
      };
    });

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Post Events");

    // Generate Excel file and trigger download
    XLSX.writeFile(workbook, "Post_Events_List.xlsx");
  };

  // Function to check if a value is null or undefined
  const isNullOrUndefined = (value) => {
    return value === null || value === undefined || value === "";
  };

  // Function to get border class based on value
  const getBorderClass = (value) => {
    return isNullOrUndefined(value) ? styles.redBorder : styles.greenBorder;
  };

  const documentTypes = [
    { key: "document_pdf", label: "Final Report", icon: <FaFileAlt /> },
    { key: "m_2_m", label: "M2M Report", icon: <FaClipboardList /> },
    { key: "circular", label: "Circular", icon: <FaBullhorn /> },
    { key: "feedback_pdf", label: "Feedback", icon: <FaComments /> },
    { key: "image_pdf", label: "Images", icon: <FaImages /> },
    { key: "attendance_sheet", label: "Attendance", icon: <FaTable /> },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <div className={styles.formSection}>
          <h1 className={styles.title}>Post Events List</h1>
        </div>

        <div className={styles.previewList}>
          {Object.entries(previews).map(([key, preview]) => (
            <div key={key} className={styles.previewItem}>
              <div className={styles.previewHeader}>
                <span className={styles.fileIcon}>
                  {key.includes("sheet") ? (
                    <FaTable />
                  ) : key === "image_pdf" ? (
                    <FaImages />
                  ) : (
                    <FaFileAlt />
                  )}
                </span>
                <div className={styles.previewInfo}>
                  <h4 className={styles.previewName}>{preview.name}</h4>
                  <p className={styles.previewSize}>{preview.size}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(key)}
                  className={styles.removeButton}
                  title="Remove file"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Post Events Table Section */}
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h2 className={styles.tableTitle}>
            Post Event Lists ({postEvents?.length})
          </h2>
          <div className={styles.flexbutton}>
            <button onClick={fetchPostEvents} className={styles.excelButton}>
              <FaSync className={styles.refreshIcon} />
              <span>Refresh Data</span>
            </button>
            <button onClick={downloadExcel} className={styles.excelButton}>
              <FaFileExcel className={styles.excelIcon} />
              <span>Download Excel</span>
            </button>
          </div>
        </div>

        {showTable && (
          <div className={styles.tableContainer}>
            {loadingPostEvents ? (
              <div className={styles.tableLoading}>
                <span className={styles.spinner}></span>
                Loading post events...
              </div>
            ) : postEvents.length === 0 ? (
              <div className={styles.noData}>
                <FaClipboardList className={styles.noDataIcon} />
                <p>No post events found</p>
              </div>
            ) : (
              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Event Details</th>
                      <th>Schedule</th>
                      <th>Organization</th>
                      <th>Documents</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {postEvents.map((event) => (
                      <tr key={event.post_event_id}>
                        <td>
                          <div className={styles.eventDetails}>
                            <h4
                              className={`${styles.eventName} ${getBorderClass(
                                event.event_name
                              )}`}
                            >
                              {event.event_name}
                            </h4>
                            <div className={styles.eventMeta}>
                              <span
                                className={`${styles.activityType} ${
                                  styles[event.activity_type?.toLowerCase()]
                                } ${getBorderClass(event.activity_type)}`}
                              >
                                {event.activity_type}
                              </span>
                              <span
                                className={`${styles.priority} ${
                                  styles[event.priority?.toLowerCase()]
                                } ${getBorderClass(event.priority)}`}
                              >
                                {event.priority}
                              </span>
                            </div>
                            <p
                              className={`${
                                styles.description
                              } ${getBorderClass(event.description)}`}
                            >
                              {event.description}
                            </p>
                            <small className={styles.uploadedOn}>
                              Uploaded: {event.uploaded_on}
                            </small>
                          </div>
                        </td>
                        <td>
                          <div className={styles.scheduleInfo}>
                            <div
                              className={`${styles.dateRange} ${getBorderClass(
                                event.start_date
                              )}`}
                            >
                              <FaCalendarAlt className={styles.scheduleIcon} />
                              <strong>
                                {event.start_date ? (
                                  event?.start_date
                                ) : (
                                  <span className={styles.notAvailable}>
                                    {" "}
                                    N/A
                                  </span>
                                )}
                              </strong>
                              {event.end_date !== event.start_date && (
                                <span> - {event.end_date}</span>
                              )}
                            </div>
                            <div
                              className={`${styles.timeRange} ${getBorderClass(
                                event.start_time
                              )}`}
                            >
                              <FaClock className={styles.scheduleIcon} />
                              {event.start_time} - {event.end_time}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className={styles.orgInfo}>
                            <div
                              className={`${styles.orgName} ${getBorderClass(
                                event.registeration_name
                              )}`}
                            >
                              <FaBuilding className={styles.orgIcon} />
                              {event.registeration_name}
                            </div>
                            <div
                              className={`${styles.orgCode} ${getBorderClass(
                                event.registeration_code
                              )}`}
                            >
                              <FaCode className={styles.orgIcon} />
                              {event.registeration_code}
                            </div>
                            <div
                              className={`${styles.entityType} ${getBorderClass(
                                event.entity_name
                              )}`}
                            >
                              <FaUserTie className={styles.orgIcon} />
                              {event.entity_name}
                            </div>
                            <div
                              className={`${styles.department} ${getBorderClass(
                                event.department_name
                              )}`}
                            >
                              <FaLayerGroup className={styles.orgIcon} />
                              {event.department_name}
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className={styles.documentsGrid}>
                            {documentTypes.map(({ key, label, icon }) => (
                              <div
                                key={key}
                                className={`${
                                  styles.documentItem
                                } ${getBorderClass(event[key])}`}
                              >
                                <span className={styles.docIcon}>{icon}</span>
                                <span className={styles.docLabel}>{label}</span>
                                <div className={styles.docActions}>
                                  {event[key] ? (
                                    <>
                                      <button
                                        onClick={() =>
                                          handlePreview(
                                            event[key],
                                            `${label}_${event.event_name}`
                                          )
                                        }
                                        className={styles.previewBtn}
                                        title="Preview"
                                      >
                                        <FaEye />
                                      </button>
                                      <button
                                        onClick={() =>
                                          handleDownload(
                                            event[key],
                                            `${label}_${event.event_name}`
                                          )
                                        }
                                        className={styles.downloadBtn}
                                        title="Download"
                                      >
                                        <FaDownload />
                                      </button>
                                    </>
                                  ) : (
                                    <span className={styles.notAvailable}>
                                      N/A
                                    </span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </td>
                        <td>
                          <div className={styles.actionButtons}>
                            <button
                              onClick={() => fetchPostEvents()}
                              className={styles.refreshBtn}
                              title="Refresh"
                            >
                              <FaSync />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PostEventsList;
