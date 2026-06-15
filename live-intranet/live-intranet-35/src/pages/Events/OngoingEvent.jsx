import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
    Calendar,
    MapPin,
    Clock,
    Users,
    ArrowRight,
    ExternalLink,
    ChevronRight,
    TrendingUp,
    AlertCircle,
    Loader2
} from "lucide-react";
import styles from "./OngoingEvent.module.css";
import apiClient from "../../config/apiClient";

const OngoingEvent = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState("all");
    const navigate = useNavigate();

    useEffect(() => {
        fetchEvents();
    }, []);



    const fetchEvents = async () => {
        try {
            setLoading(true);
            const now = new Date();
            const currentMonth = now.getMonth() + 1;

            const response = await apiClient.get(`/api/events/monthly-approved-events/?month=${currentMonth}`);

            const allEvents = [];
            const data = response.data || {};

            Object.entries(data).forEach(([dateStr, dayEvents]) => {
                dayEvents.forEach(event => {
                    allEvents.push({
                        ...event,
                        date: dateStr,
                        fullDate: new Date(dateStr)
                    });
                });
            });

            // Sort by date soonest first
            allEvents.sort((a, b) => (a.fullDate || new Date(a.date)) - (b.fullDate || new Date(b.date)));

            setEvents(allEvents);
            setError(null);
        } catch (err) {
            console.error("Error fetching ongoing events:", err);
            setError("Failed to load events. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    const handleViewDetails = (event) => {
        if (!event.isExternal && event.registration_link) {
            navigate(event.registration_link);
        } else if (event.isExternal && event.registration_link) {
            window.location.href = event.registration_link;
        } else {
            console.log("Viewing details for:", event.event_name);
        }
    };

    const isToday = (dateStr) => {
        const today = new Date().toISOString().split('T')[0];
        return dateStr === today;
    };

    const filteredEvents = events.filter(event => {
        if (filter === "all") return true;
        if (filter === "ongoing") return isToday(event.date);
        if (filter === "upcoming") return !isToday(event.date);
        return true;
    });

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
            opacity: 1
        }
    };

    return (
        <div className={styles.pageContainer}>
            <header className={styles.header}>
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className={styles.headerContent}
                >
                    <div className={styles.badge}>
                        <TrendingUp size={14} className={styles.trendIcon} />
                        Stay Updated
                    </div>
                    <h1>Ongoing & Upcoming <span>Events</span></h1>
                    <p>Discover what's happening on campus today and in the coming days.</p>
                </motion.div>
            </header>

            <main className={styles.content}>
                <div className={styles.filterBar}>
                    {["all", "ongoing", "upcoming"].map(f => (
                        <button
                            key={f}
                            className={`${styles.filterBtn} ${filter === f ? styles.activeFilter : ""}`}
                            onClick={() => setFilter(f)}
                        >
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className={styles.loaderContainer}>
                        <Loader2 className={styles.spinner} />
                        <p>Fetching amazing events for you...</p>
                    </div>
                ) : error ? (
                    <div className={styles.errorContainer}>
                        <AlertCircle size={48} className={styles.errorIcon} />
                        <h3>Oops! Something went wrong</h3>
                        <p>{error}</p>
                        <button onClick={fetchEvents} className={styles.retryBtn}>Try Again</button>
                    </div>
                ) : filteredEvents.length === 0 ? (
                    <div className={styles.noData}>
                        <Calendar size={48} />
                        <h3>No events found</h3>
                        <p>There are no events scheduled for the selected criteria at the moment.</p>
                    </div>
                ) : (
                    <motion.div
                        className={styles.eventsGrid}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {filteredEvents.map((event, idx) => (
                            <motion.div
                                key={`${event.event_name}-${idx}`}
                                className={styles.eventCard}
                                variants={itemVariants}
                                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                            >
                                <div className={styles.cardHeader}>
                                    <div className={`${styles.statusTag} ${isToday(event.date) ? styles.ongoing : styles.upcoming}`}>
                                        {isToday(event.date) ? "Live Now" : "Upcoming"}
                                    </div>
                                    <span className={styles.category}>{event.entity_type_name || "General"}</span>
                                </div>

                                <div className={styles.cardBody}>
                                    <h3 className={styles.eventTitle}>{event.event_name}</h3>

                                    <div className={styles.infoRow}>
                                        <Calendar size={16} />
                                        <span>{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                                    </div>

                                    <div className={styles.infoRow}>
                                        <Clock size={16} />
                                        <span>{new Date(event.start_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} Onwards</span>
                                    </div>

                                    <div className={styles.infoRow}>
                                        <Users size={16} />
                                        <span className={styles.organizer}>{event.registration_name || "Campus Entity"}</span>
                                    </div>
                                </div>

                                <div className={styles.cardFooter}>
                                    <button
                                        className={styles.detailsBtn}
                                        onClick={() => handleViewDetails(event)}
                                    >
                                        View Details <ChevronRight size={16} />
                                    </button>
                                    {event.registration_link && (
                                        <a href={event.registration_link} target="_blank" rel="noopener noreferrer" className={styles.joinLink}>
                                            Join <ExternalLink size={14} />
                                        </a>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </main>
        </div>
    );
};

export default OngoingEvent;
