import React, { useState, useEffect } from 'react';

const EventPublicationForm = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(false);
  const [publications, setPublications] = useState([]);
  const [formData, setFormData] = useState({
    event_name: '',
    event_description: '',
    event_date: '',
    event_time: '',
    venue: '',
    registration_link: '',
    poster_base64: ''
  });

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setUserDetails(user);
        fetchPublications(user.login_id);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  }, []);

  const fetchPublications = async (login_id) => {
    try {
      const response = await fetch(`http://localhost:5005/api/event-publication/${login_id}`);
      const data = await response.json();
      if (data.success) {
        setPublications(data.data);
      }
    } catch (error) {
      console.error('Error fetching publications:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, poster_base64: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...formData,
        login_id: userDetails?.login_id,
        club_name: userDetails?.name
      };

      const response = await fetch('http://localhost:5005/api/event-publication', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (data.success) {
        alert('Event publication request submitted successfully!');
        setFormData({
          event_name: '',
          event_description: '',
          event_date: '',
          event_time: '',
          venue: '',
          registration_link: '',
          poster_base64: ''
        });
        fetchPublications(userDetails?.login_id);
      } else {
        alert('Failed to submit event publication: ' + (data.error || 'Unknown error'));
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('An error occurred while submitting the form.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        
        {/* Form Section */}
        <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#182848' }}>Submit Event for Publication</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Event Name *</label>
              <input 
                type="text" 
                name="event_name" 
                value={formData.event_name} 
                onChange={handleChange} 
                required 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }}
              />
            </div>
            
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Event Date *</label>
                <input 
                  type="date" 
                  name="event_date" 
                  value={formData.event_date} 
                  onChange={handleChange} 
                  required 
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }}
                />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Event Time</label>
                <input 
                  type="time" 
                  name="event_time" 
                  value={formData.event_time} 
                  onChange={handleChange} 
                  style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }}
                />
              </div>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Venue</label>
              <input 
                type="text" 
                name="venue" 
                value={formData.venue} 
                onChange={handleChange} 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Registration Link</label>
              <input 
                type="url" 
                name="registration_link" 
                value={formData.registration_link} 
                onChange={handleChange} 
                placeholder="https://..."
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc' }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Poster Upload</label>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileChange} 
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc', background: '#f9f9f9' }}
              />
              {formData.poster_base64 && (
                <div style={{ marginTop: '0.5rem' }}>
                  <img src={formData.poster_base64} alt="Poster Preview" style={{ maxWidth: '100px', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} />
                </div>
              )}
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Event Description</label>
              <textarea 
                name="event_description" 
                value={formData.event_description} 
                onChange={handleChange} 
                rows="4"
                style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #ccc', resize: 'vertical' }}
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              style={{ 
                padding: '1rem', 
                background: loading ? '#ccc' : '#182848', 
                color: 'white', 
                border: 'none', 
                borderRadius: '8px', 
                fontWeight: 'bold', 
                cursor: loading ? 'not-allowed' : 'pointer' 
              }}
            >
              {loading ? 'Submitting...' : 'Submit Publication Request'}
            </button>
          </form>
        </div>

        {/* History Section */}
        <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
          <h2 style={{ marginBottom: '1.5rem', color: '#182848' }}>Past Publication Requests</h2>
          {publications.length === 0 ? (
            <p style={{ color: '#666' }}>No publication requests found.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '500px', overflowY: 'auto' }}>
              {publications.map((pub, idx) => (
                <div key={idx} style={{ padding: '1rem', border: '1px solid #eee', borderRadius: '8px', borderLeft: '4px solid #182848' }}>
                  <h4 style={{ margin: '0 0 0.5rem 0' }}>{pub.event_name}</h4>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.9rem', color: '#555' }}>
                    <strong>Date:</strong> {pub.event_date} {pub.event_time ? `at ${pub.event_time}` : ''}
                  </p>
                  <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.9rem', color: '#555' }}>
                    <strong>Venue:</strong> {pub.venue || 'N/A'}
                  </p>
                  <div style={{ display: 'inline-block', padding: '0.25rem 0.5rem', background: '#e0f2f1', color: '#00695c', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                    Status: {pub.status}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default EventPublicationForm;
