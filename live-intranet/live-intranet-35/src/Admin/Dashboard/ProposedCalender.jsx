import React, { useEffect, useState, useMemo } from "react";
import * as XLSX from "xlsx";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from "chart.js";
import { Bar, Pie, Line } from "react-chartjs-2";
import apiClient from "../../config/apiClient";
import styles from "./Proposed.module.css";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const EventDetailDrawer = ({ isOpen, onClose, event }) => {
  if (!isOpen || !event) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount || 0);
  };

  return (
    <div className={styles.drawerOverlay} onClick={onClose}>
      <div
        className={styles.drawerContainer}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>Event Details</h2>
          <button className={styles.closeButton} onClick={onClose}>
            ✕
          </button>
        </div>

        <div className={styles.drawerContent}>
          {/* Event Basic Information */}
          <div className={styles.detailSection}>
            <h3 className={styles.sectionTitle}>Event Information</h3>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Event Name</label>
                <div className={styles.detailValue}>
                  {event.event_name || "N/A"}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Activity Type</label>
                <div className={styles.detailValue}>
                  <span
                    className={`${styles.activityBadge} ${styles[`activity${event.activity_type?.toLowerCase()}`]
                      }`}
                  >
                    {event.activity_type || "N/A"}
                  </span>
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Status</label>
                <div className={styles.detailValue}>
                  <span
                    className={`${styles.statusBadge} ${styles[
                      `status${(event.status || "pending").toLowerCase()}`
                      ]
                      }`}
                  >
                    {event.status || "Pending"}
                  </span>
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Proposed Budget</label>
                <div className={styles.detailValue}>
                  {formatCurrency(event.proposed_budget)}
                </div>
              </div>
            </div>
          </div>

          {/* Event Description */}
          {event.description && (
            <div className={styles.detailSection}>
              <h3 className={styles.sectionTitle}>Description</h3>
              <div className={styles.descriptionBox}>{event.description}</div>
            </div>
          )}

          {/* Event Dates */}
          <div className={styles.detailSection}>
            <h3 className={styles.sectionTitle}>Event Schedule</h3>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Start Date</label>
                <div className={styles.detailValue}>
                  {formatDate(event.start_date)}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>End Date</label>
                <div className={styles.detailValue}>
                  {formatDate(event.end_date)}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Duration</label>
                <div className={styles.detailValue}>
                  {Math.ceil(
                    (new Date(event.end_date) - new Date(event.start_date)) /
                    (1000 * 60 * 60 * 24)
                  ) + 1}{" "}
                  days
                </div>
              </div>
            </div>
          </div>

          {/* Entity Information */}
          <div className={styles.detailSection}>
            <h3 className={styles.sectionTitle}>Entity & Department</h3>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Entity Name</label>
                <div className={styles.detailValue}>
                  {event.entity_name || "N/A"}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Registration Name</label>
                <div className={styles.detailValue}>
                  {event.registeration_name || "N/A"}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Department</label>
                <div className={styles.detailValue}>
                  {event.department_name || "N/A"}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>Cluster</label>
                <div className={styles.detailValue}>
                  {event.cluster_name || "N/A"}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className={styles.detailSection}>
            <h3 className={styles.sectionTitle}>Contact Information</h3>
            <div className={styles.contactGrid}>
              <div className={styles.contactCard}>
                <h4 className={styles.contactTitle}>Secretary</h4>
                <div className={styles.contactDetails}>
                  <div className={styles.contactItem}>
                    <span className={styles.contactIcon}>👤</span>
                    <span>{event.Secretary_Name || "N/A"}</span>
                  </div>
                  <div className={styles.contactItem}>
                    <span className={styles.contactIcon}>📧</span>
                    <span>{event.Secretary_Email || "N/A"}</span>
                  </div>
                  <div className={styles.contactItem}>
                    <span className={styles.contactIcon}>📱</span>
                    <span>{event.Secretary_Mobile || "N/A"}</span>
                  </div>
                </div>
              </div>
              <div className={styles.contactCard}>
                <h4 className={styles.contactTitle}>Faculty Advisory</h4>
                <div className={styles.contactDetails}>
                  <div className={styles.contactItem}>
                    <span className={styles.contactIcon}>👤</span>
                    <span>{event.Faculty_Advisory_Name || "N/A"}</span>
                  </div>
                  <div className={styles.contactItem}>
                    <span className={styles.contactIcon}>📧</span>
                    <span>{event.Faculty_Advisory_Email || "N/A"}</span>
                  </div>
                  <div className={styles.contactItem}>
                    <span className={styles.contactIcon}>📱</span>
                    <span>{event.Faculty_Advisory_Mobile || "N/A"}</span>
                  </div>
                  {event.Faculty_Advisory_Empcode && (
                    <div className={styles.contactItem}>
                      <span className={styles.contactIcon}>🆔</span>
                      <span>Emp: {event.Faculty_Advisory_Empcode}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SDG Information */}
          <div className={styles.detailSection}>
            <h3 className={styles.sectionTitle}>SDG & Classification</h3>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>SDG</label>
                <div className={styles.detailValue}>
                  {event.sdg_name || "N/A"}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>ACTED</label>
                <div className={styles.detailValue}>
                  {event.acted_name
                    ? `${event.acted_name} - ${event.acted_fullform}`
                    : "N/A"}
                </div>
              </div>
              <div className={styles.detailItem}>
                <label className={styles.detailLabel}>NSQF</label>
                <div className={styles.detailValue}>
                  {event.nsqf_name || "N/A"}
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className={styles.drawerActions}>
            <button className={styles.approveButton}>✓ Approve Event</button>
            <button className={styles.rejectButton}>✗ Reject Event</button>
            <button className={styles.editButton}>✏️ Edit Event</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProposedCalender = ({ show }) => {
  const [proposedCalender, setProposedCalendar] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [chartType, setChartType] = useState("bar");
  const [chartView, setChartView] = useState("count");
  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchAdminCalendar = async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/all-proposed-calendar/");

      setProposedCalendar(response?.data || []);
    } catch (error) {
      console.log("Error fetching calendar:", error);
      setProposedCalendar([]);
    } finally {
      setLoading(false);
    }
  };

  const deleteProposedCalendar = async (pcId) => {
    if (
      !window.confirm("Are you sure you want to delete this calendar item?")
    ) {
      return;
    }

    try {
      setDeleting(pcId);
      const response = await apiClient.delete(
        `/delete-proposed-calendar/${pcId}/`
      );

      if (response.data.success) {
        setProposedCalendar((prev) =>
          prev.filter((item) => item.pc_id !== pcId)
        );
        alert("Calendar item deleted successfully!");
      }
    } catch (error) {
      console.error("Error deleting calendar:", error);
      alert("Failed to delete calendar item. Please try again.");
    } finally {
      setDeleting(null);
    }
  };

  // Handle view event
  const handleViewEvent = (event) => {
    setSelectedEvent(event);
    setDrawerOpen(true);
  };

  // Handle close drawer
  const handleCloseDrawer = () => {
    setDrawerOpen(false);
    setSelectedEvent(null);
  };

  // Department filtering and counting
  const departmentStats = useMemo(() => {
    const stats = {};
    proposedCalender.forEach((event) => {
      const dept = event.department_name || "Unknown";
      stats[dept] = (stats[dept] || 0) + 1;
    });
    return stats;
  }, [proposedCalender]);

  // Department budget analysis
  const departmentBudgetStats = useMemo(() => {
    const budgetStats = {};
    proposedCalender.forEach((event) => {
      const dept = event.department_name || "Unknown";
      const budget = parseFloat(event.proposed_budget) || 0;
      if (!budgetStats[dept]) {
        budgetStats[dept] = { total: 0, count: 0, average: 0 };
      }
      budgetStats[dept].total += budget;
      budgetStats[dept].count += 1;
      budgetStats[dept].average =
        budgetStats[dept].total / budgetStats[dept].count;
    });
    return budgetStats;
  }, [proposedCalender]);

  // Activity type analysis by department
  const departmentActivityStats = useMemo(() => {
    const activityStats = {};
    proposedCalender.forEach((event) => {
      const dept = event.department_name || "Unknown";
      const activity = event.activity_type || "Unknown";

      if (!activityStats[dept]) {
        activityStats[dept] = {};
      }
      activityStats[dept][activity] = (activityStats[dept][activity] || 0) + 1;
    });
    return activityStats;
  }, [proposedCalender]);

  // Status analysis by department
  const departmentStatusStats = useMemo(() => {
    const statusStats = {};
    proposedCalender.forEach((event) => {
      const dept = event.department_name || "Unknown";
      const status = event.status || "Pending";

      if (!statusStats[dept]) {
        statusStats[dept] = {};
      }
      statusStats[dept][status] = (statusStats[dept][status] || 0) + 1;
    });
    return statusStats;
  }, [proposedCalender]);

  const filteredData = useMemo(() => {
    if (selectedDepartment === "all") {
      return proposedCalender;
    }
    return proposedCalender.filter(
      (event) => event.department_name === selectedDepartment
    );
  }, [proposedCalender, selectedDepartment]);

  // Chart data preparation
  const chartData = useMemo(() => {
    const departments = Object.keys(departmentStats);
    const colors = [
      "#FF6384",
      "#36A2EB",
      "#FFCE56",
      "#4BC0C0",
      "#9966FF",
      "#FF9F40",
      "#FF6384",
      "#C9CBCF",
      "#4BC0C0",
      "#FF6384",
      "#36A2EB",
      "#FFCE56",
      "#4BC0C0",
      "#9966FF",
      "#FF9F40",
    ];

    let data, labels;

    switch (chartView) {
      case "budget":
        data = departments.map(
          (dept) => departmentBudgetStats[dept]?.total || 0
        );
        labels = departments;
        break;
      case "average_budget":
        data = departments.map(
          (dept) => departmentBudgetStats[dept]?.average || 0
        );
        labels = departments;
        break;
      default: // count
        data = departments.map((dept) => departmentStats[dept] || 0);
        labels = departments;
    }

    return {
      labels: labels,
      datasets: [
        {
          label:
            chartView === "budget"
              ? "Total Budget (₹)"
              : chartView === "average_budget"
                ? "Average Budget (₹)"
                : "Number of Events",
          data: data,
          backgroundColor: colors.slice(0, departments.length),
          borderColor: colors
            .slice(0, departments.length)
            .map((color) => color.replace("0.6", "1")),
          borderWidth: 2,
          hoverBackgroundColor: colors
            .slice(0, departments.length)
            .map((color) => color.replace("0.6", "0.8")),
        },
      ],
    };
  }, [departmentStats, departmentBudgetStats, chartView]);

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            size: 12,
            weight: "bold",
          },
          padding: 20,
          usePointStyle: true,
        },
      },
      title: {
        display: true,
        text: `Department-wise ${chartView === "budget"
            ? "Total Budget Analysis"
            : chartView === "average_budget"
              ? "Average Budget Analysis"
              : "Event Count Analysis"
          }`,
        font: {
          size: 16,
          weight: "bold",
        },
        padding: {
          top: 10,
          bottom: 30,
        },
      },
      tooltip: {
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        titleColor: "white",
        bodyColor: "white",
        borderColor: "rgba(255, 255, 255, 0.2)",
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
        callbacks: {
          label: function (context) {
            const label = context.dataset.label || "";
            const value = context.parsed.y || context.parsed;
            if (chartView === "budget" || chartView === "average_budget") {
              return `${label}: ₹${value.toLocaleString("en-IN")}`;
            }
            return `${label}: ${value} events`;
          },
        },
      },
    },
    scales:
      chartType === "bar"
        ? {
          y: {
            beginAtZero: true,
            grid: {
              color: "rgba(0, 0, 0, 0.1)",
            },
            ticks: {
              font: {
                size: 11,
              },
              callback: function (value) {
                if (
                  chartView === "budget" ||
                  chartView === "average_budget"
                ) {
                  return "₹" + value.toLocaleString("en-IN");
                }
                return value;
              },
            },
          },
          x: {
            grid: {
              display: false,
            },
            ticks: {
              font: {
                size: 11,
              },
              maxRotation: 45,
              minRotation: 0,
            },
          },
        }
        : {},
  };

  // Excel export function
  const exportToExcel = () => {
    // const exportData = proposedCalender.map((event, index) => ({
    //   "S.No": index + 1,
    //   "Event Name": event.event_name || "Untitled Event",
    //   Description: event.description || "",
    //   "Activity Type": event.activity_type || "N/A",
    //   Budget: event.proposed_budget || 0,
    //   Status: event.status || "Pending",
    //   "Entity Name": event.entity_name || "N/A",
    //   "Registration Name": event.registeration_name || "",
    //   Department: event.department_name || "N/A",
    //   Cluster: event.cluster_name || "",
    //   "Secretary Name": event.Secretary_Name || "N/A",
    //   "Secretary Email": event.Secretary_Email || "",
    //   "Secretary Mobile": event.Secretary_Mobile || "",
    //   "Faculty Advisory Name": event.Faculty_Advisory_Name || "N/A",
    //   "Faculty Advisory Email": event.Faculty_Advisory_Email || "",
    //   "Faculty Advisory Mobile": event.Faculty_Advisory_Mobile || "",
    //   "Faculty Advisory Empcode": event.Faculty_Advisory_Empcode || "",
    //   "SDG Name": event.sdg_name || "N/A",
    //   "Acted Name": event.acted_name || "",
    //   "Acted Fullform": event.acted_fullform || "",
    //   "NSQF Name": event.nsqf_name || "",
    // }));


    const exportData = proposedCalender.map((event, index) => ({
      "S.No": index + 1,
      "Event Name": event.event_name || "Untitled Event",
      Description: event.description || "",
      "Activity Type": event.activity_type || "N/A",
      Budget: event.proposed_budget || 0,
      Status: event.status || "Pending",
      "Entity Name": event.entity_name || "N/A",
      "Registration Name": event.registeration_name || "",
      Department: event.department_name || "N/A",
      Cluster: event.cluster_name || "",
      "Secretary Name": event.Secretary_Name || "N/A",
      "Secretary Email": event.Secretary_Email || "",
      "Secretary Mobile": event.Secretary_Mobile || "",
      "Faculty Advisory Name": event.Faculty_Advisory_Name || "N/A",
      "Faculty Advisory Email": event.Faculty_Advisory_Email || "",
      "Faculty Advisory Mobile": event.Faculty_Advisory_Mobile || "",
      "Faculty Advisory Empcode": event.Faculty_Advisory_Empcode || "",
      "SDG Name": event.sdg_name || "N/A",
      "Acted Name": event.acted_name || "",
      "Acted Fullform": event.acted_fullform || "",
      "NSQF Name": event.nsqf_name || "",
      "Start Date": event.start_date || "N/A",
      "End Date": event.end_date || "N/A",
      "Institute Name": event.institute_name || "",
      "Participant Count": event.part_count || 0,
      Remarks: event.remarks || "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Proposed Calendar");

    // Auto-size columns
    const colWidths = [];
    Object.keys(exportData[0] || {}).forEach((key) => {
      const maxLength = Math.max(
        key.length,
        ...exportData.map((row) => String(row[key] || "").length)
      );
      colWidths.push({ width: Math.min(maxLength + 2, 50) });
    });
    worksheet["!cols"] = colWidths;

    XLSX.writeFile(
      workbook,
      `proposed-calendar-${new Date().toISOString().split("T")[0]}.xlsx`
    );
  };

  useEffect(() => {
    fetchAdminCalendar();
  }, []);

  return (
    <>
      {loading === true ? (
        <div className={styles.loadingContainer}>
          <h3>Loading Data...</h3>
        </div>
      ) : (
        <div className={styles.propo}>
          {/* Table Section */}
          <div className={styles.columnCard}>
            <div className={styles.chartHeader}>
              <h3>Proposed Calendar Data</h3>
              <div className={styles.headerActions}>
                <button
                  className={styles.exportButton}
                  onClick={exportToExcel}
                  disabled={proposedCalender.length === 0}
                >
                  📊 Export to Excel
                </button>
              </div>
            </div>

            <div className={styles.tableWrapper}>
              <div className={styles.tableContainer}>
                <table className={styles.calendarDataTable}>
                  <thead>
                    <tr>
                      <th>S.No</th>
                      <th>Event Name</th>
                      <th>Activity Type</th>
                      <th>Budget</th>
                      <th>Status</th>
                      <th>Entity</th>
                      <th>Department</th>
                      <th>Secretary</th>
                      <th>Faculty Advisory</th>
                      <th>SDG</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData &&
                      filteredData.map((event, index) => (
                        <tr key={event.pc_id || index}>
                          <td className={styles.idCell}>{index + 1}</td>
                          <td className={styles.eventTitleCell}>
                            <div className={styles.eventTitle}>
                              {event.event_name || "Untitled Event"}
                            </div>
                            {event.description && (
                              <div className={styles.eventDescription}>
                                {event.description.length > 80
                                  ? `${event.description.substring(0, 80)}...`
                                  : event.description}
                              </div>
                            )}
                          </td>
                          <td className={styles.activityTypeCell}>
                            <span
                              className={`${styles.activityBadge} ${styles[
                                `activity${event.activity_type?.toLowerCase()}`
                                ]
                                }`}
                            >
                              {event.activity_type || "N/A"}
                            </span>
                          </td>
                          <td className={styles.budgetCell}>
                            ₹{event.proposed_budget || 0}
                          </td>
                          <td className={styles.statusCell}>
                            <span
                              className={`${styles.statusBadge} ${styles[
                                `status${(
                                  event.status || "pending"
                                ).toLowerCase()}`
                                ]
                                }`}
                            >
                              {event.status || "Pending"}
                            </span>
                          </td>
                          <td className={styles.entityCell}>
                            <div className={styles.entityInfo}>
                              <div className={styles.entityName}>
                                {event.entity_name || "N/A"}
                              </div>
                              <div className={styles.registrationName}>
                                {event.registeration_name || ""}
                              </div>
                            </div>
                          </td>
                          <td className={styles.departmentCell}>
                            <div className={styles.departmentInfo}>
                              <div className={styles.departmentName}>
                                {event.department_name || "N/A"}
                              </div>
                              <div className={styles.clusterName}>
                                {event.cluster_name || ""}
                              </div>
                            </div>
                          </td>
                          <td className={styles.contactCell}>
                            <div className={styles.contactInfo}>
                              <div className={styles.contactName}>
                                {event.Secretary_Name || "N/A"}
                              </div>
                              <div className={styles.contactEmail}>
                                {event.Secretary_Email || ""}
                              </div>
                              <div className={styles.contactMobile}>
                                {event.Secretary_Mobile || ""}
                              </div>
                            </div>
                          </td>
                          <td className={styles.contactCell}>
                            <div className={styles.contactInfo}>
                              <div className={styles.contactName}>
                                {event.Faculty_Advisory_Name || "N/A"}
                              </div>
                              <div className={styles.contactEmail}>
                                {event.Faculty_Advisory_Email || ""}
                              </div>
                              <div className={styles.contactMobile}>
                                {event.Faculty_Advisory_Mobile || ""}
                              </div>
                              {event.Faculty_Advisory_Empcode && (
                                <div className={styles.empCode}>
                                  Emp: {event.Faculty_Advisory_Empcode}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className={styles.sdgCell}>
                            <div className={styles.sdgInfo}>
                              <div className={styles.sdgName}>
                                {event.sdg_name || "N/A"}
                              </div>
                              <div className={styles.actedName}>
                                {event.acted_name
                                  ? `${event.acted_name} - ${event.acted_fullform}`
                                  : ""}
                              </div>
                              <div className={styles.nsqfName}>
                                {event.nsqf_name || ""}
                              </div>
                            </div>
                          </td>
                          <td className={styles.actionsCell}>
                            <div className={styles.tableActions}>
                              <button
                                className={styles.viewButton}
                                onClick={() => handleViewEvent(event)}
                                title="View Event Details"
                              >
                                👁️ View
                              </button>
                              <button
                                className={styles.deleteButton}
                                onClick={() =>
                                  deleteProposedCalendar(event.pc_id)
                                }
                                disabled={deleting === event.pc_id}
                                title="Delete Event"
                              >
                                {deleting === event.pc_id ? "..." : "🗑️ Delete"}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {filteredData.length === 0 && !loading && (
              <div className={styles.emptyState}>
                <p>No calendar events found for the selected department.</p>
              </div>
            )}
          </div>

          {show === "first" && (
            <div className={styles.columnCard}>
              <div className={styles.chartHeader}>
                <h3>Department-wise Analytics Dashboard</h3>
              </div>

              <div className={styles.chartControls}>
                <div className={styles.controlGroup}>
                  <label htmlFor="chartType">Chart Type:</label>
                  <select
                    id="chartType"
                    value={chartType}
                    onChange={(e) => setChartType(e.target.value)}
                    className={styles.controlSelect}
                  >
                    <option value="bar">Bar Chart</option>
                    <option value="pie">Pie Chart</option>
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label htmlFor="chartView">View:</label>
                  <select
                    id="chartView"
                    value={chartView}
                    onChange={(e) => setChartView(e.target.value)}
                    className={styles.controlSelect}
                  >
                    <option value="count">Event Count</option>
                    <option value="budget">Total Budget</option>
                    <option value="average_budget">Average Budget</option>
                  </select>
                </div>

                <div className={styles.controlGroup}>
                  <label htmlFor="departmentFilter">Department Filter:</label>
                  <select
                    id="departmentFilter"
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className={styles.controlSelect}
                  >
                    <option value="all">
                      All Departments ({proposedCalender.length})
                    </option>
                    {Object.entries(departmentStats).map(([dept, count]) => (
                      <option key={dept} value={dept}>
                        {dept} ({count})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={styles.chartContainer}>
                {chartType === "bar" ? (
                  <Bar data={chartData} options={chartOptions} />
                ) : (
                  <Pie data={chartData} options={chartOptions} />
                )}
              </div>

              <div className={styles.statsSection}>
                <h4>Department Statistics Summary</h4>
                <div className={styles.statsGrid}>
                  {Object.entries(departmentStats).map(([dept, count]) => {
                    const budgetInfo = departmentBudgetStats[dept];
                    return (
                      <div key={dept} className={styles.statCard}>
                        <div className={styles.statDepartment}>{dept}</div>
                        <div className={styles.statDetails}>
                          <div className={styles.statItem}>
                            <span className={styles.statLabel}>Events:</span>
                            <span className={styles.statValue}>{count}</span>
                          </div>
                          <div className={styles.statItem}>
                            <span className={styles.statLabel}>
                              Total Budget:
                            </span>
                            <span className={styles.statValue}>
                              ₹
                              {budgetInfo?.total?.toLocaleString("en-IN") ||
                                "0"}
                            </span>
                          </div>
                          <div className={styles.statItem}>
                            <span className={styles.statLabel}>
                              Avg Budget:
                            </span>
                            <span className={styles.statValue}>
                              ₹
                              {budgetInfo?.average?.toLocaleString("en-IN", {
                                maximumFractionDigits: 0,
                              }) || "0"}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <EventDetailDrawer
        isOpen={drawerOpen}
        onClose={handleCloseDrawer}
        event={selectedEvent}
      />
    </>
  );
};

export default ProposedCalender;
