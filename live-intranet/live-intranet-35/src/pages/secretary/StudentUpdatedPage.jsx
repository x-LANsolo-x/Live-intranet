import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Calendar,
  TrendingUp,
  CreditCard,
  Bell,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  X,
  Send,
  Zap
} from 'lucide-react';
import './StudentSecretaryPage.css';
import diljeet from "../../assets/images/diljeet.png";
import diljeet1 from "../../assets/images/diljeet1.png";

const StudentUpdatedPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [userName, setUserName] = useState({ role_name: 'Student' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [replyText, setReplyText] = useState('');

  const slides = [
    { title: 'Campus Life', image: diljeet },
    { title: 'Student Activities', image: diljeet1 },
    { title: 'Academic Excellence', image: '/placeholder.svg?height=200&width=400' },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleReplyClick = () => {
    setIsModalOpen(true);
  };

  const handleSendClick = () => {
    // Implement send functionality here
    setIsModalOpen(false);
    setReplyText('');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <motion.div
      className="updated-dashboard"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <motion.div variants={itemVariants} className="updated-logged-in-role">
        <Zap size={14} style={{ marginRight: 8, display: 'inline' }} />
        {userName.role_name}
      </motion.div>

      <div className="updated-metric-cards">
        {[
          { icon: Users, label: 'Member', value: '100+', color: 'var(--primary-glow)' },
          { icon: Calendar, label: 'Proposed 05/10', value: 'Events', color: 'var(--secondary-glow)' },
          { icon: TrendingUp, label: 'Financial Budget', value: '5000', color: 'var(--accent-pink)' },
          { icon: CreditCard, label: 'Credits Earned', value: '100', color: 'var(--primary-glow)' },
        ].map((metric, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            className="updated-metric-card"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="updated-icon">
              <metric.icon size={80} color={metric.color} />
            </div>
            <h2>{metric.value}</h2>
            <p>{metric.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="updated-content-columns">
        <motion.div variants={itemVariants} className="updated-left-column">
          <div className="updated-announcement-card">
            <div className="updated-card-header">
              <h4>Feature Event</h4>
              <Bell className="updated-notification-icon" size={20} />
            </div>
            <div className="updated-banner-image">
              <img src={diljeet} alt="IGNITE 2024" />
              <div className="updated-banner-overlay">
                <span>IGNITE | NEWS</span>
                <h2>CU FEST Live Concert 2024</h2>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="updated-right-column">
          <div className="updated-calendar-card">
            <div className="updated-card-header">
              <h4>Calendar</h4>
              <Calendar className="updated-notification-icon" size={20} />
            </div>
            <div style={{ height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px dashed var(--glass-border)' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Upcoming Schedule Insight</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="updated-bottom-cards">
        <motion.div variants={itemVariants} className="updated-notification-card">
          <div className="updated-card-header">
            <h4>Announcement</h4>
            <Bell className="updated-notification-icon" size={20} />
          </div>
          <div className="updated-notification-list">
            <div className="updated-notification-item">
              <h5>From: Academic Affair</h5>
              <p>CU FEST 2024 will be live today.</p>
            </div>
          </div>
          <div className="updated-card-footer">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="updated-view-more-btn"
            >
              Explore All
            </motion.button>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="updated-notification-card">
          <div className="updated-card-header">
            <h4>Discussion Forum</h4>
            <MessageSquare className="updated-notification-icon" size={20} />
          </div>
          <div className="updated-notification-list">
            <div className="updated-notification-item">
              <h5>From PVC office</h5>
              <p>Is AI has become an integral part of many systems and processes?</p>
              <motion.button
                whileHover={{ x: 5 }}
                className="updated-view-more-btn"
                style={{ marginTop: '12px', background: 'var(--grad-primary)', border: 'none' }}
                onClick={handleReplyClick}
              >
                Join Discussion
              </motion.button>
            </div>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="updated-carousel-card">
          <div className="updated-carousel-container">
            <button onClick={prevSlide} className="updated-carousel-button prev">
              <ChevronLeft size={20} />
            </button>
            <div className="updated-carousel">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="updated-carousel-slide active"
                  style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
                >
                  <div className="updated-carousel-content">
                    <h4>{slides[currentSlide].title}</h4>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <button onClick={nextSlide} className="updated-carousel-button next">
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>

      <footer className="updated-dashboard-footer">
        <div>@Curriculum Portal 2024 • Built for the Future</div>
      </footer>

      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            className="updated-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="updated-modal-content"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
            >
              <button className="updated-modal-close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
              <h2>Reply to Discussion</h2>
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder="Type your reply here..."
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSendClick}
              >
                <Send size={18} style={{ marginRight: 8, display: 'inline' }} />
                Send Message
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default StudentUpdatedPage;

