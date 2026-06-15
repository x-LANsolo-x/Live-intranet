import React, { useEffect, useState, useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Calendar as CalendarIcon,
  FileUp,
  FileText,
  Layout,
  MessageSquare,
  TrendingUp,
  PieChart as PieChartIcon,
  BarChart3,
  Plus,
  Bell,
  Search,
  CheckCircle2,
  Zap,
  ChevronRight
} from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { motion } from "framer-motion";
import {
  Badge,
  Button,
  Drawer,
  Input,
  message,
  Upload as AntUpload,
  Modal,
  Select
} from "antd";
import { InboxOutlined, NotificationOutlined } from "@ant-design/icons";
import Scroller from "../components/Scroller";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import expo from "../assets/images/expo.jpg";
import NewsViews from "../pages/NewsViews";
import not1 from "../assets/images/not1.png";
import not2 from "../assets/images/not2.png";
import apiClient from "../config/apiClient";
import EntitySelectorPopup from "./EntitySelectorPopup";
import UpdatedCarousel from "./drawerNotification/UpdatedCarousel";
import InfoCard from "./InfoCard";
import ActivityBarGraph from "./ActivityBarGraph";
import ActivityPieChart from "./ActivityPieChart";
import styles from "./Dashboard.module.css";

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

const Dashboard = () => {
  const [userName, setUserName] = useState(null);
  const [userDetails, setUserDetails] = useState(null);
  const [dashboardCount, setDashboardCount] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [publicNotifications, setPublicNotifications] = useState([]);
  const navigate = useNavigate();

  // Mock data for charts
  const pieData = [
    { name: 'Tech Events', value: 40, color: '#8b5cf6' },
    { name: 'Cultural', value: 30, color: '#ec4899' },
    { name: 'Sports', value: 20, color: '#06b6d4' },
    { name: 'Other', value: 10, color: '#f59e0b' },
  ];

  const barData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 700 },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        setUserName(user?.user_name || "Secretary");
        setUserDetails(user);

        const response = await apiClient.get("entity_count/");
        setDashboardCount(response.data);

        const notifResponse = await apiClient.post("get-push-notifications/", { role_id: [8] });
        setPublicNotifications(notifResponse.data.slice(0, 5));
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className={styles.dashboardContainer}>
      <motion.div
        className={styles.dashboardWrapper}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Hero Section */}
        <motion.div className={styles.heroSection} variants={itemVariants}>
          <div className={styles.heroContent}>
            <h1>Welcome back, {userName}</h1>
            <p>Your dashboard is ready with the latest updates from your entities.</p>
            <div className={styles.heroStats}>
              <div className={styles.heroStatItem}>
                <Users size={20} />
                <span>1.2k Members</span>
              </div>
              <div className={styles.heroStatItem}>
                <CalendarIcon size={20} />
                <span>12 Upcoming</span>
              </div>
              <div className={styles.heroStatItem}>
                <TrendingUp size={20} />
                <span>+15% Growth</span>
              </div>
            </div>
          </div>
          <div className={styles.heroAction}>
            {/* <button className={styles.createBtn} onClick={() => navigate("/entity-registration")}>
              <Plus size={18} />
              Register New Entity
            </button> */}
          </div>
        </motion.div>

        {/* Action Grid */}
        <div className={styles.actionGrid}>
          <motion.div
            className={styles.actionCard}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => navigate("/media-update-request")}
            style={{ cursor: 'pointer' }}
          >
            <div className={`${styles.iconBox} ${styles.purple}`}>
              <FileUp size={24} />
            </div>
            <h3>Upload Media</h3>
            <p>Manage banners and logos for your registered entities.</p>
            <ChevronRight size={20} className={styles.arrowIcon} />
          </motion.div>

          <motion.div
            className={styles.actionCard}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => navigate("/upload-event-report")}
            style={{ cursor: 'pointer' }}
          >
            <div className={`${styles.iconBox} ${styles.pink}`}>
              <FileText size={24} />
            </div>
            <h3>Reports</h3>
            <p>Submit activity reports for the current semester.</p>
            <ChevronRight size={20} className={styles.arrowIcon} />
          </motion.div>

          <motion.div
            className={styles.actionCard}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => navigate("/registered-members-list")}
            style={{ cursor: 'pointer' }}
          >
            <div className={`${styles.iconBox} ${styles.blue}`}>
              <CheckCircle2 size={24} />
            </div>
            <h3>Approvals</h3>
            <p>Review and approve pending member requests.</p>
            <ChevronRight size={20} className={styles.arrowIcon} />
          </motion.div>

          <motion.div
            className={styles.actionCard}
            variants={itemVariants}
            whileHover={{ y: -5 }}
            onClick={() => navigate("/sop/overview")}
            style={{ cursor: 'pointer' }}
          >
            <div className={`${styles.iconBox} ${styles.orange}`}>
              <Zap size={24} />
            </div>
            <h3>SOP & Formats</h3>
            <p>Configure automated notifications and reminders.</p>
            <ChevronRight size={20} className={styles.arrowIcon} />
          </motion.div>
        </div>

        {/* Middle Section */}
        <div className={styles.middleSection}>
          {/* Recent Activity */}
          <motion.div className={styles.contentCard} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <TrendingUp size={18} />
              <h3>Recent Activity</h3>
            </div>
            <div className={styles.activityList}>
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={styles.activityItem}>
                  <div className={styles.activityDot}></div>
                  <div className={styles.activityInfo}>
                    <p>New event <strong>"Tech Fusion"</strong> registered</p>
                    <span>2 hours ago</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div className={styles.contentCard} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <Bell size={18} />
              <h3>Notifications</h3>
            </div>
            <div className={styles.notificationList}>
              {publicNotifications.length > 0 ? (
                publicNotifications.map((notif, index) => (
                  <div key={index} className={styles.notifItem}>
                    <div className={styles.notifIcon}>
                      <NotificationOutlined />
                    </div>
                    <div className={styles.notifContent}>
                      <p>{notif.content}</p>
                      <span>{getTimeDifference(notif.created_at)}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className={styles.emptyState}>No new notifications</div>
              )}
            </div>
          </motion.div>

          {/* News & Views */}
          <motion.div className={styles.contentCard} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <Layout size={18} />
              <h3>News & Views</h3>
            </div>
            <div className={styles.newsPreview}>
              <img src={expo} alt="News" />
              <div className={styles.newsOverlay}>
                <h4>CU Innovation Expo</h4>
                <p>Highlights from the annual tech showcase...</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className={styles.chartsGrid}>
          {/* Doughnut Chart */}
          <motion.div className={styles.chartCard} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <h3>Activity Distribution</h3>
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>This Month</span>
            </div>
            <div className={styles.chartFlex}>
              <div className={styles.chartContainer}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: 'rgba(26, 27, 46, 0.95)', border: 'none', borderRadius: '8px', color: '#fff' }}
                      itemStyle={{ color: '#fff' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className={styles.chartCenterInfo}>
                  <span className={styles.centerValue}>100%</span>
                  <span className={styles.centerLabel}>Active</span>
                </div>
              </div>
              <div className={styles.chartLegend}>
                {pieData.map((item, index) => (
                  <div key={index} className={styles.legendItem}>
                    <div className={styles.legendDot} style={{ backgroundColor: item.color }}></div>
                    <div>
                      <div style={{ fontWeight: '600' }}>{item.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.value}% activity</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Monthly Bar Chart */}
          <motion.div className={styles.chartCard} variants={itemVariants}>
            <div className={styles.cardHeader}>
              <h3>Activity Monthly Overview</h3>
              <span style={{ fontSize: '12px', padding: '4px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>Peak: Mar</span>
            </div>
            <div className={styles.chartContainer}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: 'rgba(26, 27, 46, 0.95)', border: 'none', borderRadius: '8px', color: '#fff' }}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 3 ? 'var(--primary-purple)' : 'rgba(139, 92, 246, 0.2)'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </motion.div>
      <div className={styles.scrollerI}>
        <Scroller />
      </div>
    </div>
  );
};

export default Dashboard;
