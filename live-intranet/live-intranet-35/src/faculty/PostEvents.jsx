"use client";

import { useState, useEffect } from "react";
import styles from "./PostEvents.module.css";
import apiClient from "../config/apiClient";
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
  FaCalendarAlt,
  FaClock,
  FaBuilding,
  FaCode,
  FaUserTie,
  FaLayerGroup,
  FaTrash,
  FaCheckCircle,
  FaTimes,
  FaExclamationTriangle,
} from "react-icons/fa";

const PostEvents = () => {
  const [formData, setFormData] = useState({
    er_id: "",
    reg_id: "",
    m_2_m: null,
    circular: null,
    document_pdf: null,
    attendance_sheet: null,
    image_pdf: null,
    feedback_pdf: null,
  });

  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState("");
  const [loadingEvents, setLoadingEvents] = useState(false);

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [previews, setPreviews] = useState({});

  const [postEvents, setPostEvents] = useState([]);
  const [loadingPostEvents, setLoadingPostEvents] = useState(false);
  const [showTable, setShowTable] = useState(true);

  // Delete confirmation state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [eventToDelete, setEventToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    // Get reg_id from localStorage
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const user = JSON.parse(userData);
        const regId = user.faculty_advisory_details?.[0]?.reg_id;
        if (regId) {
          setFormData((prev) => ({ ...prev, reg_id: Number.parseInt(regId) }));
          fetchEvents(regId);
        }
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, []);

  useEffect(() => {
    fetchPostEvents();
  }, []);

  const fetchEvents = async (regId) => {
    setLoadingEvents(true);
    try {
      const response = await apiClient.get(
        `/event_entry_request_list_for_faculty/?reg_id=${regId}`
      );

    
      if (response.status === 200) {
        const data = response.data;
        const filterData = data.filter(
          (item) => item?.file_status === "Submitted To Department"
        );
      
        setEvents(filterData);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoadingEvents(false);
    }
  };

  const isNullOrUndefined = (value) => {
    return value === null || value === undefined || value === "";
  };

  const getBorderClass = (value) => {
    return isNullOrUndefined(value) ? styles.redBorder : "";
  };

  const handleEventChange = (e) => {
    const eventId = e.target.value;
    setSelectedEvent(eventId);
    // Convert to integer when setting in formData
    setFormData((prev) => ({ ...prev, er_id: Number.parseInt(eventId) }));

    // Clear error when event is selected
    if (errors.er_id) {
      setErrors((prev) => ({
        ...prev,
        er_id: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Validate event selection
    if (!formData.er_id) {
      newErrors.er_id = "Please select an event";
    }

    // Validate required file fields
    const requiredFiles = [
      "m_2_m",
      "circular",
      "document_pdf",
      "attendance_sheet",
      "image_pdf",
      "feedback_pdf",
    ];
    requiredFiles.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = `${field
          .replace(/_/g, " ")
          .toUpperCase()} file is required`;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    const file = files[0];

    if (file) {
      // Validate file type
      const allowedTypes = {
        m_2_m: ["application/pdf"],
        circular: ["application/pdf"],
        document_pdf: ["application/pdf"],
        attendance_sheet: [
          "application/vnd.ms-excel",
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "text/csv",
        ],
        image_pdf: [
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/gif",
          "application/pdf",
        ],
        feedback_pdf: ["application/pdf"],
      };

      if (!allowedTypes[name].includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          [name]: `Invalid file type. Please upload a ${
            name.includes("sheet")
              ? "Excel/CSV"
              : name === "image_pdf"
              ? "Image or PDF"
              : "PDF"
          } file.`,
        }));
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          [name]: "File size must be less than 10MB",
        }));
        return;
      }

      setFormData((prev) => ({
        ...prev,
        [name]: file,
      }));

      // Create preview
      setPreviews((prev) => ({
        ...prev,
        [name]: {
          name: file.name,
          size: (file.size / 1024 / 1024).toFixed(2) + " MB",
          type: file.type,
        },
      }));

      // Clear error
      if (errors[name]) {
        setErrors((prev) => ({
          ...prev,
          [name]: "",
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const submitFormData = new FormData();

      // Append form fields as integers
      submitFormData.append("er_id", formData.er_id.toString());
      submitFormData.append("reg_id", formData.reg_id.toString());

      // Append files
      const fileFields = [
        "m_2_m",
        "circular",
        "document_pdf",
        "attendance_sheet",
        "image_pdf",
        "feedback_pdf",
      ];
      fileFields.forEach((key) => {
        if (formData[key]) {
          submitFormData.append(key, formData[key]);
        }
      });

     
    
      for (const [key, value] of submitFormData.entries()) {
       
      }

      const response = await apiClient.post(
        "postevents/create/",
        submitFormData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

    

      if (response.status === 201 || response.status === 200) {
        setShowSuccess(true);

        // Reset form after success
        setTimeout(() => {
          setFormData({
            er_id: "",
            reg_id: "",
            m_2_m: null,
            circular: null,
            document_pdf: null,
            attendance_sheet: null,
            image_pdf: null,
            feedback_pdf: null,
          });
          setSelectedEvent("");
          setPreviews({});
          setShowSuccess(false);

          // Re-fetch reg_id from localStorage for next submission
          const userData = localStorage.getItem("user");
          if (userData) {
            try {
              const user = JSON.parse(userData);
              const regId = user.faculty_advisory_details?.[0]?.reg_id;
              if (regId) {
                setFormData((prev) => ({
                  ...prev,
                  reg_id: Number.parseInt(regId),
                }));
              }
            } catch (error) {
              console.error("Error parsing user data:", error);
            }
          }

          // Refresh the post events table
          fetchPostEvents();
        }, 3000);
      } else {
        throw new Error(`Failed to submit form. Status: ${response.status}`);
      }
    } catch (error) {
      console.error("Submit error:", error);
      setErrors({
        submit: `Failed to submit form. ${
          error.message || "Please try again."
        }`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const removeFile = (fieldName) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: null,
    }));
    setPreviews((prev) => {
      const newPreviews = { ...prev };
      delete newPreviews[fieldName];
      return newPreviews;
    });
  };

  const fetchPostEvents = async () => {
    setLoadingPostEvents(true);
    try {
      // Get reg_id from localStorage
      const userData = localStorage.getItem("user");
      if (userData) {
        const user = JSON.parse(userData);
        const regId = user.faculty_advisory_details?.[0]?.reg_id;

        if (regId) {
          const response = await apiClient.get(
            `postevents/by-reg-id/${regId}/`
          );
        
          if (response.status === 200) {
            setPostEvents(response.data);
          }
        } else {
          console.error("No reg_id found in localStorage");
          setPostEvents([]);
        }
      } else {
        console.error("No user data found in localStorage");
        setPostEvents([]);
      }
    } catch (error) {
      console.error("Error fetching post events:", error);
      setPostEvents([]);
    } finally {
      setLoadingPostEvents(false);
    }
  };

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

  const handleDeleteClick = (event) => {
    setEventToDelete(event);
    setShowDeleteConfirm(true);
  };

  const handleDeleteConfirm = async () => {
    if (!eventToDelete) return;

    setIsDeleting(true);
    try {
      const response = await apiClient.delete(
        `post-event/${eventToDelete.post_event_id}/`
      );

      if (response.status === 200 || response.status === 204) {
        // Remove the deleted event from the state
        setPostEvents((prev) =>
          prev.filter(
            (event) => event.post_event_id !== eventToDelete.post_event_id
          )
        );
        setShowDeleteConfirm(false);
        setEventToDelete(null);
      } else {
        throw new Error(`Failed to delete event. Status: ${response.status}`);
      }
    } catch (error) {
      console.error("Delete error:", error);
      // You could add a toast notification here for delete errors
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteConfirm(false);
    setEventToDelete(null);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString) => {
    if (!timeString) return "N/A";
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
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
          <h1 className={styles.title}>Post Events Form</h1>

          <form onSubmit={handleSubmit} className={styles.form}>
            {/* Event Selection */}
            <div className={styles.inputGroup}>
              <label htmlFor="event" className={styles.label}>
                Select Event <span className={styles.required}>*</span>
              </label>
              <select
                id="event"
                value={selectedEvent}
                onChange={handleEventChange}
                className={`${styles.input} ${
                  errors.er_id ? styles.inputError : ""
                }`}
                disabled={loadingEvents}
              >
                <option value="">
                  {loadingEvents ? "Loading events..." : "Select an event"}
                </option>
                {events.map((event) => (
                  <option key={event.id} value={event.id}>
                    {event.event_name || event.name || `Event ${event.id}`}
                  </option>
                ))}
              </select>
              {errors.er_id && (
                <div className={styles.errorMessage}>
                  <span className={styles.errorIcon}>⚠</span>
                  {errors.er_id}
                </div>
              )}
            </div>

            {/* Debug Info - Remove in production */}
            {formData.reg_id && formData.er_id && (
              <div
                style={{
                  padding: "10px",
                  background: "#f0f0f0",
                  borderRadius: "5px",
                  fontSize: "12px",
                }}
              >
                <strong>Debug Info:</strong> reg_id: {formData.reg_id} (type:{" "}
                {typeof formData.reg_id}), er_id: {formData.er_id} (type:{" "}
                {typeof formData.er_id})
              </div>
            )}

            {/* File Upload Fields */}
            <div className={styles.fileSection}>
              <h3 className={styles.sectionTitle}>Document Uploads</h3>

              <div className={styles.fileGrid}>
                {[
                  { key: "m_2_m", label: "M2M Report", accept: ".pdf" },
                  { key: "circular", label: "Circular Notice", accept: ".pdf" },
                  {
                    key: "document_pdf",
                    label: "Event Final Report",
                    accept: ".pdf",
                  },
                  {
                    key: "attendance_sheet",
                    label: "Attendance Sheet",
                    accept: ".xlsx,.xls,.csv",
                  },
                  {
                    key: "image_pdf",
                    label: "Event Images",
                    accept: ".jpg,.jpeg,.png,.gif,.pdf",
                  },
                  {
                    key: "feedback_pdf",
                    label: "Feedback Report",
                    accept: ".pdf",
                  },
                ].map(({ key, label, accept }) => (
                  <div
                    key={key}
                    className={`${styles.fileCard} ${
                      formData[key] ? styles.fileCardUploaded : ""
                    }`}
                  >
                    <div className={styles.fileCardHeader}>
                      <label className={styles.fileCardLabel}>
                        {label} <span className={styles.required}>*</span>
                      </label>
                      {formData[key] && (
                        <span className={styles.uploadedBadge}>✓ Uploaded</span>
                      )}
                    </div>

                    <div className={styles.fileInputWrapper}>
                      <input
                        type="file"
                        id={key}
                        name={key}
                        onChange={handleFileChange}
                        accept={accept}
                        className={styles.fileInput}
                      />
                      <label htmlFor={key} className={styles.fileInputLabel}>
                        <span className={styles.uploadIcon}>📁</span>
                        {formData[key] ? "Change File" : "Choose File"}
                      </label>
                    </div>

                    {formData[key] && (
                      <div className={styles.fileName}>
                        {formData[key].name}
                      </div>
                    )}

                    {errors[key] && (
                      <div className={styles.errorMessage}>
                        <span className={styles.errorIcon}>⚠</span>
                        {errors[key]}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {errors.submit && (
              <div className={styles.submitError}>
                <span className={styles.errorIcon}>⚠</span>
                {errors.submit}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className={`${styles.submitButton} ${
                isLoading ? styles.loading : ""
              }`}
            >
              {isLoading ? (
                <>
                  <span className={styles.spinner}></span>
                  Submitting...
                </>
              ) : (
                "Submit Form"
              )}
            </button>
          </form>
        </div>

        {/* Preview Section */}
        <div className={styles.previewSection}>
          <h3 className={styles.previewTitle}>File Previews</h3>
          {Object.keys(previews).length === 0 ? (
            <div className={styles.noPreview}>
              <span className={styles.previewIcon}>📄</span>
              <p>No files uploaded yet</p>
            </div>
          ) : (
            <div className={styles.previewList}>
              {Object.entries(previews).map(([key, preview]) => (
                <div key={key} className={styles.previewItem}>
                  <div className={styles.previewHeader}>
                    <span className={styles.fileIcon}>
                      {key.includes("sheet")
                        ? "📊"
                        : key === "image_pdf"
                        ? "🖼️"
                        : "📄"}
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
          )}
        </div>
      </div>

      {/* Post Events Table Section */}
      <div className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <h2 className={styles.tableTitle}>Post Event Details</h2>
          <button
            onClick={() => setShowTable(!showTable)}
            className={styles.toggleButton}
          >
            {showTable ? "Hide Table" : "Show Table"}
          </button>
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
                <span className={styles.noDataIcon}>📋</span>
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
                              <strong>{event.start_date}</strong>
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
                            <button
                              onClick={() => handleDeleteClick(event)}
                              className={styles.deleteBtn}
                              title="Delete Event"
                            >
                              <FaTrash />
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

      {/* Enhanced Success Toast */}
      {showSuccess && (
        <div className={styles.successToast}>
          <div className={styles.toastContent}>
            <div className={styles.toastIcon}>
              <FaCheckCircle />
            </div>
            <div className={styles.toastMessage}>
              <h4>Success!</h4>
              <p>Your post event form has been submitted successfully.</p>
            </div>
            <button
              onClick={() => setShowSuccess(false)}
              className={styles.toastClose}
            >
              <FaTimes />
            </button>
          </div>
          <div className={styles.toastProgress}></div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <div className={styles.warningIcon}>
              <FaExclamationTriangle />
            </div>
            <h3>Delete Event</h3>
            <p>
              Are you sure you want to delete the event{" "}
              <strong>"{eventToDelete?.event_name}"</strong>?
            </p>
            <p className={styles.warningText}>
              This action cannot be undone and will permanently remove all
              associated documents.
            </p>
            <div className={styles.modalActions}>
              <button
                onClick={handleDeleteCancel}
                className={styles.cancelButton}
                disabled={isDeleting}
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className={styles.deleteButton}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <span className={styles.spinner}></span>
                    Deleting...
                  </>
                ) : (
                  <>
                    <FaTrash />
                    Delete Event
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostEvents;
