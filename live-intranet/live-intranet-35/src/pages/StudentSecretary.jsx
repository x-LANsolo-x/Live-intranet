import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserFriends,
  FaPlus,
  FaUsers,
  FaCertificate,
  FaChartLine,
  FaBolt,
  FaCalendarAlt,
  FaTrophy,
  FaFire,
  FaArrowRight
} from "react-icons/fa";
import { BsBank } from "react-icons/bs";
import { FaMoneyBillTrendUp } from "react-icons/fa6";
import { MdEventAvailable } from "react-icons/md";
import apiClient from "../config/apiClient";

const StudentSecretary = () => {
  const [userName, setUserName] = useState([]);
  const [dashboardCount, setDashboardCount] = useState([]);
  const [filteredData, setFilteredData] = useState({
    club: 0,
    community: 0,
    professionalSociety: 0,
    departmentSociety: 0,
    all: 0,
  });
  const [animatedStats, setAnimatedStats] = useState({
    members: 0,
    events: 0,
    growth: 0
  });

  const navigate = useNavigate();

  useEffect(() => {
    const getuser = JSON.parse(localStorage.getItem("user"));
    setUserName(getuser);
    dashboardCardCount();
  }, []);

  useEffect(() => {
    dashboardCardCount();
  }, []);

  useEffect(() => {
    // Animate stats on mount
    const timer = setTimeout(() => {
      setAnimatedStats({
        members: 1200,
        events: 12,
        growth: 15
      });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const dashboardCardCount = async () => {
    try {
      const response = await apiClient.get("entity_count/");
      setDashboardCount(response.data);
      filterData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const filterData = (data) => {
    const filtered = {
      club: data.find((item) => item.entity_name === "CLUB")?.entity_count || 0,
      community: data.find((item) => item.entity_name === "COMMUNITY")?.entity_count || 0,
      professionalSociety: data.find((item) => item.entity_name === "PROFESSIONAL SOCIETY")?.entity_count || 0,
      departmentSociety: data.find((item) => item.entity_name === "DEPARTMENT SOCIETY")?.entity_count || 0,
      all: data.reduce((sum, item) => sum + item.entity_count, 0),
    };
    setFilteredData(filtered);
  };

  const StatCard = ({ number, label, delay }) => (
    <div className="stat-item" style={{ animationDelay: `${delay}s` }}>
      <div className="stat-number">{number}</div>
      <div className="stat-label">{label}</div>
    </div>
  );

  const ActionCard = ({ icon, title, description, status, onClick, delay }) => (
    <div
      className="action-card"
      style={{ animationDelay: `${delay}s` }}
      onClick={onClick}
    >
      <div className="action-icon">
        {icon}
      </div>
      <div className="action-title">{title}</div>
      <div className="action-description">{description}</div>
      {status && <span className={`status-badge status-${status}`}>{status}</span>}
      <div className="action-arrow">
        Get Started <FaArrowRight />
      </div>
    </div>
  );

  const DonutChart = () => {
    const data = [
      { label: "Flagship", value: 33, color: "#7C4DFF" },
      { label: "Monthly", value: 33, color: "#00C2FF" },
      { label: "Regular", value: 34, color: "#FF4D6D" }
    ];

    return (
      <div className="chart-card">
        <h3 className="chart-title">Activity By Theme</h3>
        <div className="chart-container">
          <div className="donut-chart">
            <svg className="donut-svg" width="200" height="200">
              {data.map((segment, index) => {
                const circumference = 2 * Math.PI * 80;
                const strokeDasharray = (segment.value / 100) * circumference;
                const offset = index === 0 ? 0 : data.slice(0, index).reduce((sum, s) => sum + s.value, 0) / 100 * circumference;

                return (
                  <circle
                    key={index}
                    cx="100"
                    cy="100"
                    r="80"
                    className="donut-segment"
                    stroke={segment.color}
                    style={{
                      '--dash': strokeDasharray,
                      strokeDashoffset: offset
                    }}
                  />
                );
              })}
            </svg>
            <div className="donut-center">
              <div className="donut-percentage">78%</div>
              <div className="donut-label">Engagement Rate</div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const BarChart = () => {
    const data = [
      { day: "Mon", value: 65 },
      { day: "Tue", value: 80 },
      { day: "Wed", value: 45 },
      { day: "Thu", value: 90 },
      { day: "Fri", value: 70 },
      { day: "Sat", value: 85 },
      { day: "Sun", value: 60 }
    ];

    const maxValue = Math.max(...data.map(d => d.value));
    const peakIndex = data.findIndex(d => d.value === maxValue);

    return (
      <div className="chart-card">
        <h3 className="chart-title">Monthly Trend</h3>
        <div className="chart-container">
          <div className="bar-chart">
            {data.map((item, index) => (
              <div
                key={index}
                className="bar"
                style={{
                  '--bar-height': `${(item.value / maxValue) * 100}%`,
                  animationDelay: `${index * 0.1}s`
                }}
              >
                <div className="bar-tooltip">{item.value}% engagement</div>
                {index === peakIndex && (
                  <div className="peak-badge">Peak</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const NewsCard = ({ category, title, excerpt, delay }) => (
    <div className="news-card" style={{ animationDelay: `${delay}s` }}>
      <img
        src="https://picsum.photos/400/200?random=1"
        alt={title}
        className="news-image"
      />
      <div className="news-content">
        <span className="news-category">{category}</span>
        <h3 className="news-headline">{title}</h3>
        <p className="news-excerpt">{excerpt}</p>
      </div>
    </div>
  );

  const TimelineItem = ({ time, title, description, delay }) => (
    <div className="timeline-item" style={{ animationDelay: `${delay}s` }}>
      <div className="timeline-dot"></div>
      <div className="timeline-content">
        <div className="timeline-time">{time}</div>
        <div className="timeline-title">{title}</div>
        <div className="timeline-description">{description}</div>
      </div>
    </div>
  );

  return (
    <div className="dashboard-home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-glass">
          <div className="hero-content">
            <h1 className="hero-title">
              Hey {userName?.first_name || 'Ujjwal'} 👋
            </h1>
            <p className="hero-subtitle">
              Let's build something powerful today.
            </p>

            <div className="hero-stats">
              <StatCard number={`${animatedStats.members}+`} label="Members" delay={0.1} />
              <StatCard number={animatedStats.events} label="Upcoming" delay={0.2} />
              <StatCard number={`+${animatedStats.growth}%`} label="Growth" delay={0.3} />
            </div>

            {/* <button className="heroic-button">
              <div className="button-icon">
                <FaPlus />
              </div>
              Register New Entity
            </button> */}
          </div>
        </div>
      </section>

      {/* Smart Insights */}
      <section className="action-section">
        <div className="insights-card">
          <div className="insights-header">
            <FaBolt style={{ color: 'var(--primary-electric)' }} />
            <h2 className="insights-title">This Month Snapshot</h2>
          </div>
          <div className="insights-grid">
            <div className="insight-item">
              <div className="insight-label">Most Active</div>
              <div className="insight-value">Tech Club</div>
            </div>
            <div className="insight-item">
              <div className="insight-label">Top Event</div>
              <div className="insight-value">Hackathon 2024</div>
            </div>
            <div className="insight-item">
              <div className="insight-label">Pending</div>
              <div className="insight-value">3 Approvals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Action Cards */}
      <section className="action-section">
        <div className="action-cards">
          <ActionCard
            icon={<FaCalendarAlt />}
            title="Create Event"
            description="Organize amazing events and manage registrations"
            status="new"
            onClick={() => navigate('/create-event')}
            delay={0.1}
          />
          <ActionCard
            icon={<FaUsers />}
            title="Manage Members"
            description="View and manage your community members"
            status="active"
            onClick={() => navigate('/manage-members')}
            delay={0.2}
          />
          <ActionCard
            icon={<FaCertificate />}
            title="Upload Certificates"
            description="Distribute certificates to participants"
            onClick={() => navigate('/upload-certificates')}
            delay={0.3}
          />
          <ActionCard
            icon={<FaChartLine />}
            title="View Reports"
            description="Analytics and insights for your activities"
            status="trending"
            onClick={() => navigate('/reports')}
            delay={0.4}
          />
        </div>
      </section>

      {/* Charts Section */}
      <section className="charts-section">
        <DonutChart />
        <BarChart />
      </section>

      {/* News Section */}
      <section className="news-section">
        <div className="news-header">
          <h2 className="news-title">News Corner</h2>
          <span className="status-badge status-new">NEW</span>
        </div>
        <div className="news-grid">
          <NewsCard
            category="EVENTS"
            title="Spring Fest Registrations Open"
            excerpt="Join us for the biggest cultural event of the year. Early bird discounts available."
            delay={0.1}
          />
          <NewsCard
            category="ANNOUNCEMENT"
            title="New Leadership Program Launched"
            excerpt="Applications are now open for our exclusive student leadership development program."
            delay={0.2}
          />
        </div>
      </section>

      {/* Timeline Activity */}
      <section className="timeline-section">
        <div className="news-header">
          <h2 className="news-title">Recent Activity</h2>
          <span className="status-badge status-active">ONGOING</span>
        </div>
        <div className="timeline-container">
          <div className="timeline-line"></div>
          <TimelineItem
            time="2 hours ago"
            title="Hackathon Kickoff"
            description="Annual coding competition has begun with 150+ participants"
            delay={0.1}
          />
          <TimelineItem
            time="5 hours ago"
            title="AI Ethics Seminar"
            description="Guest lecture on responsible AI development and ethics"
            delay={0.2}
          />
          <TimelineItem
            time="1 day ago"
            title="Freshman Mixer"
            description="Welcome event for new students with icebreaker activities"
            delay={0.3}
          />
        </div>
      </section>
    </div>
  );
};

export default StudentSecretary;
