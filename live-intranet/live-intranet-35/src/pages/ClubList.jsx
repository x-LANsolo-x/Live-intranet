import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { MdGroup, MdOutlineArrowBack } from "react-icons/md";
import apiClient from "../config/apiClient";
import styles from "./ClubList.module.css";

const ClubList = () => {
  const [societies, setSocieties] = useState([]);
  const [filteredSocieties, setFilteredSocieties] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedClub, setSelectedClub] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [regId, setRegId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    fetchSocieties();
  }, []);

  const fetchSocieties = async () => {
    try {
      const response = await apiClient.get(
        "entity-registration-summary/?entity_id=1"
      );
      setSocieties(response.data);
      setFilteredSocieties(response.data);
    } catch (error) {
      console.error("Error fetching societies:", error);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    const filtered = societies.filter((society) =>
      society.registration_name.toLowerCase().includes(term.toLowerCase())
    );
    setFilteredSocieties(filtered);
  };

  useEffect(() => {
    const getUserData = () => {
      try {
        const userData = localStorage.getItem("user");
        if (userData) {
          const parsedUserData = JSON.parse(userData);
          setIsLoggedIn(true);
          if (
            parsedUserData &&
            parsedUserData.secretary_details &&
            parsedUserData.secretary_details.reg_id
          ) {
            setRegId(parsedUserData.secretary_details.reg_id);
          } else {
            throw new Error("reg_id not found in user data");
          }
        } else {
          throw new Error("User data not found in localStorage");
        }
      } catch (err) {
        console.log(`Failed to get user data: ${err.message}`);
      }
    };

    getUserData();
  }, []);

  const stripHtml = (html) => {
    if (!html) return "";
    let tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || "";
  };

  const truncateText = (text, maxLength) => {
    if (!text) return "";
    const stripped = stripHtml(text);
    if (stripped.length <= maxLength) return stripped;
    return stripped.substring(0, maxLength) + "...";
  };

  const handleCardClick = (clubSociety) => {
    setSelectedClub(clubSociety);
  };

  const closeModal = () => {
    setSelectedClub(null);
  };

  const filters = [
    "All", "Technical", "Business & Career", "Communication & Media",
    "Design Making & Animation", "Social Impact", "Law & Policy", "Arts & Creativity"
  ];

  return (
    <div className={styles.container}>
      
      {/* Header & Title */}
      <div className={styles.headerSection}>
        <h1 className={styles.pageTitle}>Co-Curricular Student Clubs</h1>
        
        {/* Filters */}
        <div className={styles.filtersWrapper}>
          {filters.map((f, i) => (
            <button 
              key={i} 
              className={`${styles.filterPill} ${activeFilter === f ? styles.activeFilter : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.mainContent}>
        {/* Cards Grid */}
        <div className={styles.cardsGrid}>
          {filteredSocieties?.length > 0 &&
            filteredSocieties.map((clubSociety) => (
              <div
                key={clubSociety.registration_code}
                className={styles.card}
                onClick={() => handleCardClick(clubSociety)}
              >
                <div className={styles.cardImageContainer}>
                  {clubSociety.media_details?.logo_url ? (
                    <img 
                      src={clubSociety.media_details.logo_url} 
                      alt={clubSociety.registration_name} 
                      className={styles.cardLogo} 
                    />
                  ) : (
                    <div className={styles.cardAvatar}>
                      {clubSociety.registration_name?.charAt(0)}
                    </div>
                  )}
                </div>
                <div className={styles.cardContent}>
                  <h3 className={styles.cardTitle}>
                    {clubSociety.registration_name}
                  </h3>
                  <p className={styles.cardDescription}>
                    {truncateText(clubSociety.about, 90)}
                  </p>
                </div>
              </div>
            ))}
        </div>

        {/* Why Join a Student Club? Section */}
        <div className={styles.whyJoinSection}>
          <h2 className={styles.whyJoinTitle}>Why Join a Student Club?</h2>
          <p className={styles.whyJoinSubtitle}>
            University life is more than just academics. Joining a club is your gateway to discovering passions,
            building lifelong friendships, and developing skills that will shape your future career.
          </p>
          <div className={styles.whyJoinGrid}>
            <div className={styles.featureCard} style={{ borderTop: "4px solid #e53935" }}>
              <div className={styles.featureIcon} style={{ color: "#e53935" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="40" height="40"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h4 className={styles.featureTitle}>Networking</h4>
              <p className={styles.featureDesc}>Connect with like-minded peers, alumni, and industry experts.</p>
            </div>
            <div className={styles.featureCard} style={{ borderTop: "4px solid #1e88e5" }}>
              <div className={styles.featureIcon} style={{ color: "#1e88e5" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="40" height="40"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
              </div>
              <h4 className={styles.featureTitle}>Skill Building</h4>
              <p className={styles.featureDesc}>Develop practical leadership, teamwork, and technical skills.</p>
            </div>
            <div className={styles.featureCard} style={{ borderTop: "4px solid #ffb300" }}>
              <div className={styles.featureIcon} style={{ color: "#ffb300" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="40" height="40"><path d="M9 21h6"/><path d="M10.5 21v-3"/><path d="M13.5 21v-3"/><path d="M12 18V9"/><path d="M12 9a4.5 4.5 0 0 0-4.5-4.5 4.5 4.5 0 0 0-4.5 4.5c0 1.95 1.25 3.6 3 4.2V15h6v-1.8c1.75-.6 3-2.25 3-4.2A4.5 4.5 0 0 0 12 9z"/></svg>
              </div>
              <h4 className={styles.featureTitle}>Innovation</h4>
              <p className={styles.featureDesc}>Bring your creative ideas to life through hands-on projects.</p>
            </div>
            <div className={styles.featureCard} style={{ borderTop: "4px solid #43a047" }}>
              <div className={styles.featureIcon} style={{ color: "#43a047" }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="40" height="40"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
              </div>
              <h4 className={styles.featureTitle}>Career Growth</h4>
              <p className={styles.featureDesc}>Enhance your resume and stand out to future employers.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {selectedClub && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <button className={styles.closeBtn} onClick={closeModal}>✕</button>
            <div className={styles.modalSplit}>
              <div className={styles.modalImageSide}>
                {selectedClub.media_details?.banner_url ? (
                  <img src={selectedClub.media_details.banner_url} alt="Banner" className={styles.modalBanner} />
                ) : (
                  <div className={styles.modalBannerFallback}>
                    {selectedClub.media_details?.logo_url ? (
                      <img src={selectedClub.media_details.logo_url} alt="Logo" className={styles.modalBannerLogo} />
                    ) : (
                      <span>{selectedClub.registration_name}</span>
                    )}
                  </div>
                )}
              </div>
              <div className={styles.modalInfoSide}>
                <h2 className={styles.modalTitle}>{selectedClub.registration_name}</h2>
                <div className={styles.modalAbout}>
                  <p>{stripHtml(selectedClub.about)}</p>
                </div>
                
                <div className={styles.modalStatsFlex}>
                  <div className={styles.modalStatBox}>
                    <span className={styles.modalStatLabel}>OWNED BY</span>
                    <span className={styles.modalStatValue}>{selectedClub.dept_name}</span>
                  </div>
                  <div className={styles.modalStatBox}>
                    <span className={styles.modalStatLabel}>REGISTERED MEMBERS</span>
                    <span className={styles.modalStatValue}>{selectedClub.membership_count}</span>
                  </div>
                </div>

                <div className={styles.modalCategories}>
                  <h4 className={styles.modalSectionLabel}>🏷 Categories</h4>
                  <div className={styles.modalTags}>
                    {selectedClub.categories?.split(',').map((cat, i) => (
                      <span key={i} className={styles.modalTag}>{cat.trim()}</span>
                    ))}
                  </div>
                </div>

                <div className={styles.modalLeads}>
                  <h4 className={styles.modalSectionLabel}>👥 Leads</h4>
                  <p className={styles.modalLeadItem}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <strong>Faculty Champion:</strong> {selectedClub.faculty_advisory_name}
                  </p>
                  <p className={styles.modalLeadItem}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                    <strong>Contact:</strong> {selectedClub.faculty_advisory_email?.toLowerCase()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ClubList;
