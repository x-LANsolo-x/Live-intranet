import React, { useState, useEffect } from "react";
import styles from "./CoCurricularCoordinator.module.css";
import { Bar, Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import apiClient from "../config/apiClient";
import { MessageCircle } from "lucide-react";
import { FaTrophy } from "react-icons/fa6";
import { FaCalendarAlt } from "react-icons/fa";
import { MdOutlineTimer } from "react-icons/md";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

// Helper function to calculate time difference
const getTimeDifference = (dateString) => {
  const now = new Date();
  const notificationDate = new Date(dateString);
  const diffInMs = now - notificationDate;
  const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
  const diffInDays = Math.floor(diffInHours / 24);

  if (diffInDays > 0) {
    return `${diffInDays} day${diffInDays > 1 ? "s" : ""} ago`;
  } else if (diffInHours > 0) {
    return `${diffInHours} hour${diffInHours > 1 ? "s" : ""} ago`;
  } else {
    return "Just now";
  }
};

const CoCurricularCoordinator = () => {
  const [userData, setUserData] = useState({});
  const [permission, setPermission] = useState([]);
  const [publicNotifications, setPublicNotifications] = useState([]);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [activeTab, setActiveTab] = useState("announcement");
  const [activeCategory, setActiveCategory] = useState("all");

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "New Event Request",
      message: "New Event Request Received!",
    },
    {
      id: 2,
      title: "Budget Approval",
      message: "Annual budget for session 2025 is live!",
    },
    {
      id: 3,
      title: "Meeting Reminder",
      message: "Staff meeting tomorrow at 10 AM",
    },
  ]);

  const [studentData, setStudentData] = useState([
    { id: 1, name: "Alice Johnson", activity: "Chess Club", hours: 20 },
    { id: 2, name: "Bob Smith", activity: "Debate Team", hours: 15 },
    { id: 3, name: "Charlie Brown", activity: "Soccer Team", hours: 25 },
    { id: 4, name: "Diana Ross", activity: "Art Club", hours: 18 },
    { id: 5, name: "Ethan Hunt", activity: "Drama Club", hours: 22 },
  ]);

  const barChartData = {
    labels: ["Club", "Department", "Professional", "Community", "Extra"],
    datasets: [
      {
        label: "Student Participation",
        data: [312, 402, 203, 180, 12],
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  const lineChartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Event Attendance",
        data: [65, 59, 80, 81, 56, 55],
        fill: false,
        borderColor: "rgb(75, 192, 192)",
        tension: 0.1,
      },
    ],
  };

  const activityCards = [
    {
      id: 1,
      title: "Flagship",
      description: "Major institutional events and programs",
      count: 0,
      color: "#4f46e5",
      icon: <FaTrophy />,
    },
    {
      id: 2,
      title: "Monthly",
      description: "Regular monthly activities and events",
      count: 0,
      color: "#0891b2",
      icon: <FaCalendarAlt />,
    },
    {
      id: 3,
      title: "Regular",
      description: "Ongoing activities and programs",
      count: 0,
      color: "#059669",
      icon: <MdOutlineTimer />,
    },
  ];

  useEffect(() => {
    const getUserInfo = JSON.parse(localStorage.getItem("user"));
    setUserData(getUserInfo);
  
    setPermission(getUserInfo?.permissions);
    getPublicNotifications();
  }, []);

  const getPublicNotifications = async () => {
    try {
      const payload = {
        role_id: [8],
      };
      const response = await apiClient.post("get-push-notifications/", payload);
      const data = response.data;

      // Filter notifications with category "public"
      const publicNotifs = data.filter(
        (notification) => notification.roles[0] === 8
      );

    

      setPublicNotifications(publicNotifs);

      // Extract unique categories and split comma-separated categories
      const allCategories = publicNotifs.flatMap((notification) =>
        notification.category.split(",").map((cat) => cat.trim())
      );
      const uniqueCategories = [...new Set(allCategories)];
      setAvailableCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  // Filter notifications based on active category
  const getFilteredNotifications = () => {
    if (activeCategory === "all") {
      return publicNotifications;
    }
    return publicNotifications.filter((notification) =>
      notification.category
        .split(",")
        .map((cat) => cat.trim())
        .includes(activeCategory)
    );
  };

  const filteredNotifications = getFilteredNotifications();

  return (
    <div className={styles.dashboard}>
      <header className={styles.header}>
        <h1>Co-Curricular Coordinator</h1>
        <div className={styles.userInfo}>
          <p>
            <strong>{userData.user_name}</strong>
          </p>
          <p>{userData.role_name}</p>
          <p>{userData.department}</p>
          <p>
            <ul>
              {permission?.map((perm, index) => (
                <li key={index}>
                  {perm.permission_name} - {perm.entity_name}
                </li>
              ))}
            </ul>
          </p>
        </div>
      </header>

      <section className={styles.activitySection}>
        <div className={styles.activityCards}>
          {activityCards.map((card) => (
            <div
              key={card.id}
              className={styles.activityCard}
              style={{ borderTop: `4px solid ${card.color}` }}
            >
              <span
                style={{ display: "flex", justifyContent: "space-between" }}
              >
                <h3 className={styles.activityTitle}>{card.title}</h3>
                <div className={styles.activityIcon}>{card.icon}</div>
              </span>
              <p className={styles.activityDescription}>{card.description}</p>
              <div className={styles.activityCount}>
                <span>{card.count}</span>
                <span className={styles.activityLabel}>Activities</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.notificationSection}>
        <div className={styles.tabsSection}>
          <div className={styles.tabsHeader}>
            <div
              className={`${styles.tab} ${
                activeTab === "announcement" ? styles.activeTab : ""
              }`}
              onClick={() => setActiveTab("announcement")}
            >
              <MessageCircle size={16} />
              <span>Announcements</span>
            </div>
          </div>

          <div className={styles.tabContent}>
            <div className={styles.categoryFilters}>
              <button
                className={`${styles.categoryButton} ${
                  activeCategory === "all" ? styles.activeCategory : ""
                }`}
                onClick={() => setActiveCategory("all")}
              >
                All ({publicNotifications.length})
                {publicNotifications.filter((n) => !n.is_read).length > 0 && (
                  <span className={styles.unreadBadge}>
                    {publicNotifications.filter((n) => !n.is_read).length}
                  </span>
                )}
              </button>

              {availableCategories.map((category) => {
                const categoryCount = publicNotifications.filter(
                  (notification) =>
                    notification.category
                      .split(",")
                      .map((cat) => cat.trim())
                      .includes(category)
                ).length;
                const unreadCount = publicNotifications.filter(
                  (notification) =>
                    notification.category
                      .split(",")
                      .map((cat) => cat.trim())
                      .includes(category) && !notification.is_read
                ).length;

                return (
                  <button
                    key={category}
                    className={`${styles.categoryButton} ${
                      activeCategory === category ? styles.activeCategory : ""
                    }`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category} ({categoryCount})
                    {unreadCount > 0 && (
                      <span className={styles.unreadBadge}>{unreadCount}</span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className={styles.announcementTabContent}>
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`${styles.announcementTabItem} ${
                      !notification.is_read ? styles.unreadItem : ""
                    }`}
                  >
                    <div className={styles.announcementTabHeader}>
                      <div className={styles.announcementTitle}>
                        {!notification.is_read && (
                          <span className={styles.newIndicator}>NEW</span>
                        )}
                        <h3>Notification #{notification.id}</h3>
                      </div>
                      <div className={styles.categoryBadges}>
                        {notification.category.split(",").map((cat, index) => (
                          <span
                            key={index}
                            className={styles.publicNotificationBadge}
                          >
                            {cat.trim()}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div
                      className={styles.announcementTabDescription}
                      dangerouslySetInnerHTML={{
                        __html: notification.message,
                      }}
                    />

                    <div className={styles.announcementTabFooter}>
                      <div className={styles.dateInfo}>
                        <span className={styles.createdDate}>
                          Created: {getTimeDifference(notification.created_at)}
                        </span>
                        {notification.end_date && (
                          <span className={styles.endDate}>
                            Deadline:{" "}
                            {new Date(
                              notification.end_date
                            ).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <div className={styles.entityInfo}>
                        {notification.entity &&
                          notification.entity.length > 0 && (
                            <span className={styles.entityBadge}>
                              Entities: {notification.entity.join(", ")}
                            </span>
                          )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.announcementTabItem}>
                  <div className={styles.announcementTabHeader}>
                    <h3>No announcements</h3>
                  </div>
                  <p className={styles.announcementTabDescription}>
                    {activeCategory === "all"
                      ? "There are no announcements at this time."
                      : `There are no announcements in the "${activeCategory}" category.`}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.graphSection}>
        <div className={styles.graph}>
          <h3>Student Participation In Events</h3>
          <Bar data={barChartData} />
        </div>
        <div className={styles.graph}>
          <h3>Event Attendance</h3>
          <Line data={lineChartData} />
        </div>
      </section>
    </div>
  );
};

export default CoCurricularCoordinator;
