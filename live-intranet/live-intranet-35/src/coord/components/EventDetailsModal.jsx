import React from 'react';
import styles from './ApprovalModals.module.css';

const EventDetailsModal = ({ event, onClose }) => {
    if (!event) return null;

    return (
        <div className={styles.modalOverlay}>
            <div className={styles.modalContent} style={{ maxWidth: '700px' }}>
                <button 
                    onClick={onClose}
                    style={{ position: 'absolute', top: '20px', right: '20px', background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                    &times;
                </button>
                <h2>Event <span style={{ color: '#0F9D58' }}>Details</span></h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '15px', background: 'rgba(0,0,0,0.02)', padding: '20px', borderRadius: '12px' }}>
                    {Object.entries(event).map(([key, value]) => {
                        // Skip row index or other internal fields if any
                        if (key === 'row_index') return null;
                        return (
                            <React.Fragment key={key}>
                                <div style={{ fontWeight: 'bold', color: '#555', textTransform: 'capitalize' }}>
                                    {key.replace(/_/g, ' ')}
                                </div>
                                <div style={{ color: '#121212', wordBreak: 'break-word' }}>
                                    {value || '-'}
                                </div>
                            </React.Fragment>
                        );
                    })}
                </div>
                <div className={styles.modalActions}>
                    <button className={styles.navBtn} onClick={onClose} style={{ borderColor: '#888', color: '#555' }}>
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EventDetailsModal;
