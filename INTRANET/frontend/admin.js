document.addEventListener('DOMContentLoaded', () => {
    // Authentication Check
    const userRole = localStorage.getItem('userRole');
    if (userRole !== 'Admin') {
        window.location.href = 'index.html';
        return;
    }

    // Set Header
    const userName = localStorage.getItem('userName') || 'Administrator';
    const profileNameDiv = document.querySelector('.user-profile div div:first-child');
    if (profileNameDiv) profileNameDiv.textContent = userName;

    // Tab Navigation Logic
    const navLinks = document.querySelectorAll('.nav-link');
    const tabPanes = document.querySelectorAll('.tab-pane');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-target');

            // Remove active class from all links and panes
            navLinks.forEach(l => l.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            // Add active class to clicked link and corresponding pane
            link.classList.add('active');
            const targetPane = document.getElementById(targetId);
            if (targetPane) {
                targetPane.classList.add('active');
            }
        });
    });

    // Logout Logic
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if(confirm("Are you sure you want to log out?")) {
                localStorage.clear();
                window.location.href = 'index.html';
            }
        });
    }

    // Global Data State
    let globalEvents = [];
    let globalUsers = [];
    let globalProposedEvents = [];

    // --- Load Data ---
    const loadDashboardData = async () => {
        try {
            // 1. Fetch Events
            const eventsRes = await fetch('http://localhost:5005/api/events');
            if (eventsRes.ok) {
                const eventsData = await eventsRes.json();
                globalEvents = eventsData.events || [];
                renderEventsTable(globalEvents);
                
                // Update Overview Event Stats
                document.getElementById('statPendingEvents').textContent = globalEvents.length;
            }

            // 2. Fetch Users from all sheets
            const sheetNames = ['Admin', 'CFC', 'Secretaries', 'General'];
            let allUsers = [];
            
            for (const sheet of sheetNames) {
                const res = await fetch(`http://localhost:5005/api/data/${sheet}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data.data) {
                        data.data.forEach(user => {
                            user.SourceSheet = sheet;
                            allUsers.push(user);
                        });
                    }
                }
            }
            
            globalUsers = allUsers;
            renderUsersTable(globalUsers);
            document.getElementById('statUsers').textContent = globalUsers.length;

            // 3. Derive Clubs from Events and Users
            const clubsSet = new Set();
            globalEvents.forEach(ev => {
                if (ev['Event Organized by (Dept./Inst./Club)'] && ev['Event Organized by (Dept./Inst./Club)'].trim() !== '') {
                    clubsSet.add(ev['Event Organized by (Dept./Inst./Club)'].trim());
                }
            });
            globalUsers.forEach(user => {
                if (user['Club Name'] && user['Club Name'].trim() !== '') {
                    clubsSet.add(user['Club Name'].trim());
                }
            });

            document.getElementById('statClubs').textContent = clubsSet.size;
            renderClubsTable(Array.from(clubsSet), globalUsers);

            // 4. Fetch Proposed Events
            const proposedEventsRes = await fetch('http://localhost:5005/api/proposed-events');
            if (proposedEventsRes.ok) {
                const proposedEventsData = await proposedEventsRes.json();
                globalProposedEvents = proposedEventsData.events || [];
                renderProposedEventsTable(globalProposedEvents);
            }

            // 5. Fetch Entity Details
            const entityDetailsRes = await fetch('http://localhost:5005/api/club-details');
            if (entityDetailsRes.ok) {
                const entityData = await entityDetailsRes.json();
                renderEntityDetailsTable(entityData.details || []);
            }

        } catch (error) {
            console.error('Error fetching admin data:', error);
        }
    };

    // --- Render Functions ---
    const renderEventsTable = (events) => {
        const tbody = document.getElementById('adminEventsTableBody');
        if (!tbody) return;

        if (events.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--gray);">No global events found.</td></tr>`;
            return;
        }

        tbody.innerHTML = '';
        events.forEach(ev => {
            const tr = document.createElement('tr');
            
            const clubName = ev['Event Organized by (Dept./Inst./Club)'] || 'Unknown';
            const eventName = ev['Event Name'] || ev['Event Name '] || 'Unknown Event';
            const category = ev['Event Category'] || ev['Event/activity Type'] || 'N/A';
            const date = ev['Proposed Date'] || ev['Proposed Date '] || 'TBD';
            
            tr.innerHTML = `
                <td>${clubName}</td>
                <td style="font-weight: 600; color: var(--white-pure);">${eventName}</td>
                <td><span class="badge badge-core" style="background: rgba(255,255,255,0.1); color: var(--white);">${category}</span></td>
                <td>${date}</td>
                <td><span class="status pending">Pending</span></td>
                <td>
                    <button class="action-btn" onclick="alert('View event details logic here')">View</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    };

    const renderUsersTable = (users) => {
        const tbody = document.getElementById('adminUsersTableBody');
        if (!tbody) return;

        if (users.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--gray);">No users found.</td></tr>`;
            return;
        }

        tbody.innerHTML = '';
        users.forEach(user => {
            const tr = document.createElement('tr');
            
            const name = user['Name'] || 'Unknown';
            const email = user['Email'] || 'N/A';
            const role = user['Role'] || user['SourceSheet'];
            const domain = user['Club Name'] || 'N/A';
            
            tr.innerHTML = `
                <td style="font-weight: 600; color: var(--white-pure);">${name}</td>
                <td>${email}</td>
                <td><span class="badge" style="background: rgba(255,170,0,0.2); color: #ffaa00;">${role}</span></td>
                <td>${domain}</td>
                <td>
                    <button class="action-btn" onclick="alert('Edit user logic here')">Edit</button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    };

    const renderClubsTable = (clubs, users) => {
        const tbody = document.getElementById('adminClubsTableBody');
        if (!tbody) return;

        if (clubs.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--gray);">No clubs found.</td></tr>`;
            return;
        }

        tbody.innerHTML = '';
        clubs.forEach(clubName => {
            const tr = document.createElement('tr');
            
            // Find Secretary and CFC for this club
            const secretary = users.find(u => u['Club Name'] === clubName && (u['Role'] === 'Secretaries' || u['SourceSheet'] === 'Secretaries'));
            const cfc = users.find(u => u['Club Name'] === clubName && (u['Role'] === 'CFC' || u['SourceSheet'] === 'CFC'));
            
            tr.innerHTML = `
                <td style="font-weight: 600; color: var(--white-pure);">${clubName}</td>
                <td>Technical</td>
                <td>${secretary ? secretary['Name'] : '<span style="color:var(--gray);">Unassigned</span>'}</td>
                <td>${cfc ? cfc['Name'] : '<span style="color:var(--gray);">Unassigned</span>'}</td>
                <td><span class="status approved">Active</span></td>
            `;
            tbody.appendChild(tr);
        });
    };

    const renderEntityDetailsTable = (details) => {
        const tbody = document.getElementById('entityDetailsTableBody');
        if (!tbody) return;

        if (details.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--gray);">No entity details found.</td></tr>`;
            return;
        }

        tbody.innerHTML = '';
        details.forEach(item => {
            const tr = document.createElement('tr');
            // Mapping using actual Google Sheet headers
            const entityNum = item['Registration Code'] || 'N/A';
            const name = item['Registration Name'] || 'N/A';
            const faculty = item['Faculty Champion'] || 'N/A';
            const sec = item['Secretary'] || 'N/A';
            const jtSec = item['Jt. SECRETARY'] || 'N/A';

            tr.innerHTML = `
                <td style="font-family: monospace;">${entityNum}</td>
                <td style="font-weight: 600; color: var(--white-pure);">${name}</td>
                <td>${faculty}</td>
                <td>${sec}</td>
                <td>${jtSec}</td>
            `;
            tbody.appendChild(tr);
        });
    };

    const renderProposedEventsTable = (events) => {
        const tbody = document.getElementById('proposedEventsTableBody');
        if (!tbody) return;

        if (events.length === 0) {
            tbody.innerHTML = `<tr><td colspan="9" style="text-align: center; color: var(--gray);">No proposed events found.</td></tr>`;
            return;
        }

        tbody.innerHTML = '';
        events.forEach((ev, index) => {
            const tr = document.createElement('tr');
            
            const cluster = ev['Cluster '] || ev['Cluster'] || '';
            const institute = ev['Institute '] || ev['Institute'] || '';
            const department = ev['Department '] || ev['Department'] || '';
            const entityName = ev['Entity Name '] || ev['Entity Name'] || '';
            const eventName = ev['Event Name'] || '';
            const proposedDate = ev['Proposed Date '] || ev['Proposed Date'] || '';
            const typeOfEvent = ev['Type of event /Activity '] || ev['Type of event /Activity'] || '';
            const venue = ev['Venue '] || ev['Venue'] || '';
            
            tr.innerHTML = `
                <td>${cluster}</td>
                <td>${institute}</td>
                <td>${department}</td>
                <td>${entityName}</td>
                <td style="font-weight: 600; color: var(--white-pure);">${eventName}</td>
                <td>${proposedDate}</td>
                <td><span class="badge" style="background: rgba(255,170,0,0.2); color: #ffaa00;">${typeOfEvent}</span></td>
                <td>${venue}</td>
                <td>
                    <button class="action-btn view-proposed-event-btn" data-index="${index}" style="margin-right: 0.5rem;">View</button>
                    <button class="action-btn edit-proposed-event-btn" data-index="${index}" style="border-color: rgba(255,170,0,0.5); color: #ffaa00;">Edit</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        // Attach event listeners for View and Edit buttons
        const viewBtns = tbody.querySelectorAll('.view-proposed-event-btn');
        viewBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                openViewProposedEventModal(globalProposedEvents[idx]);
            });
        });

        const editBtns = tbody.querySelectorAll('.edit-proposed-event-btn');
        editBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                openEditProposedEventModal(globalProposedEvents[idx], parseInt(idx, 10));
            });
        });
    };

    // --- Modal Logic ---
    const addProposedEventModal = document.getElementById('addProposedEventModal');
    const openProposedEventModalBtn = document.getElementById('openProposedEventModalBtn');
    const closeProposedEventModalBtn = document.getElementById('closeProposedEventModal');
    const addProposedEventForm = document.getElementById('addProposedEventForm');

    if (openProposedEventModalBtn) {
        openProposedEventModalBtn.addEventListener('click', () => {
            addProposedEventModal.style.display = 'block';
        });
    }

    if (closeProposedEventModalBtn) {
        closeProposedEventModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addProposedEventModal.style.display = 'none';
        });
    }

    // --- Edit Proposed Event Modal Logic ---
    const editProposedEventModal = document.getElementById('editProposedEventModal');
    const closeEditEventModalBtn = document.getElementById('closeEditEventModal');
    const editProposedEventForm = document.getElementById('editProposedEventForm');

    const openEditProposedEventModal = (eventData, arrayIndex) => {
        if (!editProposedEventModal) return;
        
        // Row 1 is header, array index 0 corresponds to Row 2
        const rowIndex = arrayIndex + 2;
        
        document.getElementById('editRowIndex').value = rowIndex;
        document.getElementById('editSrNo').value = eventData['Sr NO '] || eventData['Sr NO'] || '';
        document.getElementById('editCluster').value = eventData['Cluster '] || eventData['Cluster'] || '';
        document.getElementById('editInstitute').value = eventData['Institute '] || eventData['Institute'] || '';
        document.getElementById('editDepartment').value = eventData['Department '] || eventData['Department'] || '';
        document.getElementById('editEntityType').value = eventData['Entity Type '] || eventData['Entity Type'] || '';
        document.getElementById('editEntityName').value = eventData['Entity Name '] || eventData['Entity Name'] || '';
        document.getElementById('editEventName').value = eventData['Event Name'] || '';
        document.getElementById('editProposedDate').value = eventData['Proposed Date '] || eventData['Proposed Date'] || '';
        document.getElementById('editLevelOfEvent').value = eventData['Level of Event /Activity '] || eventData['Level of Event /Activity'] || '';
        document.getElementById('editTypeOfEvent').value = eventData['Type of event /Activity '] || eventData['Type of event /Activity'] || '';
        document.getElementById('editGuestName').value = eventData['Guest Name '] || eventData['Guest Name'] || '';
        document.getElementById('editAffiliation').value = eventData['Affiliation '] || eventData['Affiliation'] || '';
        document.getElementById('editVenue').value = eventData['Venue '] || eventData['Venue'] || '';
        document.getElementById('editBudgetUsed').value = eventData['Budget Used '] || eventData['Budget Used'] || '';
        document.getElementById('editParticipants').value = eventData['Participants '] || eventData['Participants'] || '';
        document.getElementById('editReceivedOn').value = eventData['Recieved on '] || eventData['Recieved on'] || '';
        document.getElementById('editCollectedBy').value = eventData['Collected by '] || eventData['Collected by'] || '';
        document.getElementById('editOutcome').value = eventData['Outcome of Event/Activity '] || eventData['Outcome of Event/Activity'] || '';
        document.getElementById('editDescription').value = eventData['Description '] || eventData['Description'] || '';

        editProposedEventModal.style.display = 'block';
    };

    if (closeEditEventModalBtn) {
        closeEditEventModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            editProposedEventModal.style.display = 'none';
        });
    }

    if (editProposedEventForm) {
        editProposedEventForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(editProposedEventForm);
            const data = Object.fromEntries(formData.entries());
            const rowIndex = data.rowIndex;
            // Remove rowIndex from data sent to body to match expected values order
            delete data.rowIndex;

            try {
                const submitBtn = editProposedEventForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Saving...';
                submitBtn.disabled = true;

                const res = await fetch(`http://localhost:5005/api/proposed-events/${rowIndex}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await res.json();
                if (result.success) {
                    alert('Proposed Event updated successfully!');
                    editProposedEventModal.style.display = 'none';
                    // Reload data
                    loadDashboardData();
                } else {
                    alert(result.error || 'Failed to update event');
                }
            } catch (error) {
                console.error('Error updating proposed event:', error);
                alert('Server error while updating event');
            } finally {
                const submitBtn = editProposedEventForm.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Save Changes';
                submitBtn.disabled = false;
            }
        });
    }

    // --- View Proposed Event Modal Logic ---
    const viewProposedEventModal = document.getElementById('viewProposedEventModal');
    const closeViewEventModalBtn = document.getElementById('closeViewEventModal');
    const viewEventDetailsContent = document.getElementById('viewEventDetailsContent');

    const openViewProposedEventModal = (eventData) => {
        if (!viewProposedEventModal || !viewEventDetailsContent) return;
        
        let htmlContent = '';
        const fields = [
            'Sr NO', 'Cluster', 'Institute', 'Department', 'Entity Type', 'Entity Name', 
            'Event Name', 'Proposed Date', 'Level of Event /Activity', 'Type of event /Activity', 
            'Guest Name', 'Affiliation', 'Venue', 'Budget Used', 'Participants', 
            'Recieved on', 'Collected by', 'Outcome of Event/Activity', 'Description'
        ];

        fields.forEach(field => {
            // Check for exact match or match with trailing space (common in sheets)
            const value = eventData[field] || eventData[field + ' '] || eventData[field + '\n'] || 'N/A';
            const span = field === 'Description' ? 'grid-column: span 2;' : '';
            htmlContent += `
                <div style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 8px; ${span}">
                    <div style="font-size: 0.8rem; color: var(--gray); margin-bottom: 0.25rem;">${field}</div>
                    <div style="font-size: 1rem; color: var(--white-pure); word-wrap: break-word;">${value}</div>
                </div>
            `;
        });

        viewEventDetailsContent.innerHTML = htmlContent;
        viewProposedEventModal.style.display = 'block';
    };

    if (closeViewEventModalBtn) {
        closeViewEventModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            viewProposedEventModal.style.display = 'none';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target == addProposedEventModal) {
            addProposedEventModal.style.display = 'none';
        }
        if (e.target == viewProposedEventModal) {
            viewProposedEventModal.style.display = 'none';
        }
        if (e.target == editProposedEventModal) {
            editProposedEventModal.style.display = 'none';
        }
    });

    if (addProposedEventForm) {
        addProposedEventForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(addProposedEventForm);
            const data = Object.fromEntries(formData.entries());

            try {
                const submitBtn = addProposedEventForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Submitting...';
                submitBtn.disabled = true;

                const res = await fetch('http://localhost:5005/api/proposed-events', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });

                const result = await res.json();
                if (result.success) {
                    alert('Proposed Event added successfully!');
                    addProposedEventForm.reset();
                    addProposedEventModal.style.display = 'none';
                    // Reload data
                    loadDashboardData();
                } else {
                    alert(result.error || 'Failed to add event');
                }
            } catch (error) {
                console.error('Error adding proposed event:', error);
                alert('Server error while adding event');
            } finally {
                const submitBtn = addProposedEventForm.querySelector('button[type="submit"]');
                submitBtn.textContent = 'Add to Sheet';
                submitBtn.disabled = false;
            }
        });
    }

    // Initialize
    loadDashboardData();
});
