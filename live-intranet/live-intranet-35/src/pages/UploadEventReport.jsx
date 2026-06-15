import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
    MdUpload,
    MdEvent,
    MdDescription,
    MdGroup,
    MdInfo,
    MdCheckCircle,
    MdError
} from "react-icons/md";
import { FiChevronLeft, FiAlertCircle } from "react-icons/fi";
import apiClient from "../config/apiClient";
import styles from "./UploadEventReport.module.css";
import FileUploadArea from "../student/PDFUploadEvent/FileUploadArea";
import Swal from "sweetalert2";

const UploadEventReport = () => {
    const navigate = useNavigate();
    const [events, setEvents] = useState([]);
    const [selectedEventId, setSelectedEventId] = useState("");
    const [reportFile, setReportFile] = useState(null);
    const [attendanceFile, setAttendanceFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [fetchingEvents, setFetchingEvents] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            setFetchingEvents(true);
            const userDetail = JSON.parse(localStorage.getItem("user") || "{}");
            const regId = userDetail?.secretary_details?.[0]?.reg_id;

            if (!regId) {
                setError("Secretary details not found. Please log in again.");
                setFetchingEvents(false);
                return;
            }

            // Using the same endpoint as GrpEvententity since it fetches events for the secretary
            const response = await apiClient.get(`/grouped-events-by-entity/${regId}`);

            // Flatten the grouped data if necessary, or just extract relevant events
            // Based on GrpEvententity, response.data is an object where keys are club names
            const allEvents = [];
            Object.keys(response.data).forEach(club => {
                response.data[club].forEach(event => {
                    allEvents.push({
                        id: event.rec_cer_id || event.er_id,
                        name: event.activity_event_name || event.event_name,
                        club: club
                    });
                });
            });

            setEvents(allEvents);
            setFetchingEvents(false);
        } catch (err) {
            console.error("Error fetching events:", err);
            setError("Failed to load events. Please try again later.");
            setFetchingEvents(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!selectedEventId) {
            setError("Please select an event.");
            return;
        }

        if (!reportFile && !attendanceFile) {
            setError("Please upload at least one file (Event Report or Attendance Sheet).");
            return;
        }

        try {
            setLoading(true);
            const userDetail = JSON.parse(localStorage.getItem("user") || "{}");
            const regId = userDetail?.secretary_details?.[0]?.reg_id;

            const formData = new FormData();
            if (reportFile) formData.append("event_report", reportFile);
            if (attendanceFile) formData.append("attendance_sheet", attendanceFile);
            formData.append("event_id", selectedEventId);
            formData.append("reg_id", regId);

            // Note: We'll attempt a generic upload endpoint. 
            // If a specific one is required, it can be adjusted.
            // For now, using a placeholder endpoint or adapting ceremony-upload-pdf logic

            await apiClient.post(`/upload-event-documents/`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            setSuccess("Reports uploaded successfully!");
            Swal.fire({
                title: "Success!",
                text: "Event report and attendance sheet have been uploaded.",
                icon: "success",
                confirmButtonColor: "#8b5cf6"
            });

            // Reset form
            setSelectedEventId("");
            setReportFile(null);
            setAttendanceFile(null);

        } catch (err) {
            console.error("Error uploading reports:", err);
            const errorMsg = err.response?.data?.message || "Failed to upload reports. Please try again.";
            setError(errorMsg);
            Swal.fire({
                title: "Upload Failed",
                text: errorMsg,
                icon: "error",
                confirmButtonColor: "#ef4444"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.pageContainer}>
            <div className={styles.mainContent}>
                <button className={styles.backButton} onClick={() => navigate(-1)}>
                    <FiChevronLeft /> Back to Dashboard
                </button>

                <header className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Upload Event Report</h1>
                    <p className={styles.pageSubtitle}>Submit activity reports and attendance sheets for completed events.</p>
                </header>

                <section className={styles.alertBox}>
                    <div className={styles.alertIconWrapper}>
                        <FiAlertCircle />
                    </div>
                    <div className={styles.alertContent}>
                        <h3 className={styles.alertTitle}>Submission Guidelines</h3>
                        <p>• Ensure both files are in PDF format.</p>
                        <p>• Maximum file size allowed is 5MB per file.</p>
                        <p>• The event report should include event glimpses and guest details if applicable.</p>
                        <p>• Attendance sheets must be clear and legible.</p>
                    </div>
                </section>

                {error && (
                    <div className={`${styles.statusMessage} ${styles.error}`}>
                        <MdError /> {error}
                    </div>
                )}

                {success && (
                    <div className={`${styles.statusMessage} ${styles.success}`}>
                        <MdCheckCircle /> {success}
                    </div>
                )}

                {fetchingEvents ? (
                    <div className={styles.loadingOverlay}>
                        <div className={styles.spinner}></div>
                        <p>Loading events...</p>
                    </div>
                ) : (
                    <div className={styles.formCard}>
                        <form onSubmit={handleSubmit}>
                            <div className={styles.formSection}>
                                <h2 className={styles.sectionTitle}>
                                    <MdEvent className={styles.sectionIcon} />
                                    1. Select Event
                                </h2>
                                <div className={styles.formField}>
                                    <label className={styles.label}>Event Name</label>
                                    <div className={styles.selectWrapper}>
                                        <select
                                            className={styles.select}
                                            value={selectedEventId}
                                            onChange={(e) => setSelectedEventId(e.target.value)}
                                            required
                                        >
                                            <option value="">-- Choose an event --</option>
                                            {events.map(event => (
                                                <option key={event.id} value={event.id}>
                                                    [{event.club}] {event.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className={styles.formSection}>
                                <h2 className={styles.sectionTitle}>
                                    <MdUpload className={styles.sectionIcon} />
                                    2. Upload Documents
                                </h2>

                                <div className={styles.uploadGrid}>
                                    <div className={styles.uploadBox}>
                                        <label className={styles.uploadLabel}>
                                            <MdDescription style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                                            Event Report (PDF)
                                        </label>
                                        <FileUploadArea
                                            onFileChange={setReportFile}
                                            file={reportFile}
                                        />
                                    </div>

                                    <div className={styles.uploadBox}>
                                        <label className={styles.uploadLabel}>
                                            <MdGroup style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                                            Attendance Sheet (PDF)
                                        </label>
                                        <FileUploadArea
                                            onFileChange={setAttendanceFile}
                                            file={attendanceFile}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className={styles.submitContainer}>
                                <button
                                    type="submit"
                                    className={styles.submitButton}
                                    disabled={loading || !selectedEventId}
                                >
                                    {loading ? "Uploading..." : "Submit Reports"}
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UploadEventReport;
