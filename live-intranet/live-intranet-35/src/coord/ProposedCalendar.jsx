import React, { useState, useEffect } from "react";
import EventDetailsModal from "./components/EventDetailsModal";
import ApprovalDataEntryModal from "./components/ApprovalDataEntryModal";
import ApprovalPdfModal from "./components/ApprovalPdfModal";
import ErrorBoundary from "./components/ErrorBoundary";

const ProposedCalendar = () => {
    const [events, setEvents] = useState([]);
    const [clubDetails, setClubDetails] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Modals state
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [isDataEntryModalOpen, setIsDataEntryModalOpen] = useState(false);
    const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
    
    const [formData, setFormData] = useState(null);
    const [userClub, setUserClub] = useState("");
    const [userRole, setUserRole] = useState("");

    useEffect(() => {
        let currentClub = "";
        let currentRole = "";
        try {
            const userData = JSON.parse(localStorage.getItem("user"));
            if (userData) {
                if (userData.department_name) {
                    currentClub = userData.department_name;
                    setUserClub(currentClub);
                } else if (userData.club_name) {
                    currentClub = userData.club_name;
                    setUserClub(currentClub);
                }
                if (userData.role_name) {
                    currentRole = userData.role_name;
                    setUserRole(currentRole);
                }
            }
        } catch(e) {
            console.error("Failed to parse user data", e);
        }

        const fetchData = async () => {
            setLoading(true);
            try {
                let eventsUrl = `http://localhost:5005/api/events?t=${Date.now()}`;
                const params = new URLSearchParams();
                if (currentClub) params.append("club", currentClub);
                if (currentRole) params.append("role", currentRole);
                
                if (params.toString()) {
                    eventsUrl += `&${params.toString()}`;
                }
                
                let detailsUrl = `http://localhost:5005/api/club-details?t=${Date.now()}`;
                if (currentRole === 'Department') {
                    detailsUrl = `http://localhost:5005/api/department-details?t=${Date.now()}`;
                }
                
                const [eventsRes, clubsRes] = await Promise.all([
                    fetch(eventsUrl),
                    fetch(detailsUrl)
                ]);
                const eventsData = await eventsRes.json();
                const clubsData = await clubsRes.json();
                
                setEvents(eventsData.events || []);
                setClubDetails(clubsData.details || []);
            } catch (err) {
                console.error("Failed to load events", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const getClubRecord = (clubName) => {
        if (!clubName) return null;
        return clubDetails.find(club => {
            return club['Club Name'] && club['Club Name'].trim().toLowerCase() === clubName.trim().toLowerCase();
        });
    };

    const handleDetailsClick = (ev) => {
        setSelectedEvent(ev);
        setIsDetailsModalOpen(true);
    };

    const handleApprovalFormClick = (ev) => {
        setSelectedEvent(ev);
        setIsDataEntryModalOpen(true);
    };

    const handlePreviewPdf = (data) => {
        setFormData(data);
        setIsDataEntryModalOpen(false);
        setIsPdfModalOpen(true);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>PROPOSED EVENTS</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    {/* Open in Google Sheets button removed */}
                </div>
            </div>
            
            <p style={{ color: '#666', marginTop: '-1rem', marginBottom: '2rem' }}>Notice: All events require a 5-day prior notice for approval.</p>
            
            <div style={{ overflowX: 'auto', background: '#fff', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Event Name</th>
                            <th style={{ padding: '1rem' }}>Event Category</th>
                            <th style={{ padding: '1rem' }}>Proposed Date</th>
                            <th style={{ padding: '1rem' }}>Budget Required</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>Loading live events...</td>
                            </tr>
                        ) : events.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#666' }}>No events found.</td>
                            </tr>
                        ) : (
                            events.map((ev, index) => {
                                const status = (ev['STATUS OF ACTIVITY/EVENT'] || '').trim().toLowerCase();
                                const isFormSubmitted = status === 'form submitted';
                                const isFullyApproved = status === 'approved' || status === 'approved by daa';

                                return (
                                <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '1rem' }}>{ev['Event Name'] || ev['Event Name '] || ev['EVENT NAME'] || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{ev['Type of Activity'] || ev['Type of Activity '] || ev['TYPE OF EVENT/ACTIVITY'] || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{ev['Proposed Date'] || ev['Proposed Date '] || ev['PROPOSED DATE'] || 'N/A'}</td>
                                    <td style={{ padding: '1rem' }}>{ev['Mention Proposed Budget [ in Numbers]'] || ev['Proposed Budget'] || ev['BUDGET USED'] || 'N/A'}</td>
                                    <td style={{ padding: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                        <button 
                                            onClick={() => handleDetailsClick(ev)}
                                            style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', border: '1px solid #0F9D58', color: '#0F9D58', background: 'transparent', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                                            Details
                                        </button>
                                        {isFullyApproved ? (
                                            <span style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', color: '#0F9D58', fontWeight: 'bold' }}>
                                                Approved
                                            </span>
                                        ) : isFormSubmitted ? (
                                            <span style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', color: '#ffaa00', fontStyle: 'italic', background: '#fff5e6', borderRadius: '6px' }}>
                                                Waiting for approval
                                            </span>
                                        ) : (
                                            <button 
                                                onClick={() => handleApprovalFormClick(ev)}
                                                style={{ padding: '0.5rem 1rem', fontSize: '0.8rem', border: '1px solid #0F9D58', color: '#0F9D58', background: 'transparent', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
                                                Approval Form
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            )})
                        )}
                    </tbody>
                </table>
            </div>

            {isDetailsModalOpen && (
                <EventDetailsModal 
                    event={selectedEvent} 
                    onClose={() => setIsDetailsModalOpen(false)} 
                />
            )}

            {isDataEntryModalOpen && (
                <ErrorBoundary>
                    <ApprovalDataEntryModal 
                        event={selectedEvent}
                        clubRecord={getClubRecord(userClub || selectedEvent['Club Name'])}
                        role={userRole}
                        onClose={() => setIsDataEntryModalOpen(false)}
                        onPreviewPdf={handlePreviewPdf}
                    />
                </ErrorBoundary>
            )}

            {isPdfModalOpen && (
                <ApprovalPdfModal
                    formData={formData}
                    onClose={() => setIsPdfModalOpen(false)}
                />
            )}
        </div>
    );
};

export default ProposedCalendar;
