document.addEventListener('DOMContentLoaded', () => {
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

    // Logout Logic (Mockup for now)
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if(confirm("Are you sure you want to log out?")) {
                window.location.href = 'index.html';
            }
        });
    }

    // --- Live Google Sheets Events Logic ---
    const dashboardEventsTableBody = document.getElementById('dashboardEventsTableBody');
    
    // Global variable for Club Details
    let globalClubDetails = [];
    
    // Fetch Club Details asynchronously
    const fetchClubDetails = async () => {
        try {
            const res = await fetch('http://localhost:5005/api/club-details');
            if (res.ok) {
                const data = await res.json();
                globalClubDetails = data.details || [];
            }
        } catch (e) {
            console.error('Failed to fetch club details:', e);
        }
    };
    fetchClubDetails();

    const getClubRecord = (clubName) => {
        if (!clubName || globalClubDetails.length === 0) return null;
        return globalClubDetails.find(c => {
            const name = c['Registration Name'] || c['Name'] || c['name'] || c['Club Name'] || '';
            return name.toLowerCase().includes(clubName.toLowerCase()) || clubName.toLowerCase().includes(name.toLowerCase());
        });
    };

    if (dashboardEventsTableBody) {
        
        // 1. Inject Modal HTML into the body dynamically
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        modalOverlay.id = 'eventDetailsModal';
        modalOverlay.innerHTML = `
            <div class="modal-content">
                <button class="modal-close" id="modalCloseBtn">&times;</button>
                <h2 id="modalEventTitle">Event Details</h2>
                <div class="modal-grid" id="modalGrid">
                    <!-- Fields will be injected here -->
                </div>
            </div>
        `;
        document.body.appendChild(modalOverlay);

        const modalCloseBtn = document.getElementById('modalCloseBtn');
        modalCloseBtn.addEventListener('click', () => {
            modalOverlay.classList.remove('active');
        });

        // 2. Fetch and Render
        const loadDashboardEvents = async () => {
            try {
                // Get the logged in user's club from localStorage
                const userClub = localStorage.getItem('userClub') || '';
                
                // Update profile header if club is known
                const profileNameDiv = document.querySelector('.user-profile div div:first-child');
                const profileRoleDiv = document.querySelector('.user-profile div div:last-child');
                
                const userName = localStorage.getItem('userName') || 'Test User';
                if (profileNameDiv) profileNameDiv.textContent = userName;
                if (profileRoleDiv && userClub) profileRoleDiv.textContent += ` | ${userClub}`;

                const url = userClub ? `http://localhost:5005/api/events?club=${encodeURIComponent(userClub)}` : 'http://localhost:5005/api/events';
                const response = await fetch(url);
                if (response.ok) {
                    const data = await response.json();
                    const events = data.events || [];
                    
                    if (events.length === 0) {
                        dashboardEventsTableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--gray);">No proposed events found for ${userClub || 'your club'}.</td></tr>`;
                        return;
                    }

                    dashboardEventsTableBody.innerHTML = ''; // Clear loading

                    const getRank = (typeStr) => {
                        const s = (typeStr || '').toLowerCase();
                        if (s.includes('flagship')) return 1;
                        if (s.includes('core') || s.includes('star')) return 2;
                        if (s.includes('regular')) return 3;
                        return 4;
                    };

                    events.sort((a, b) => getRank(a['Event/activity Type']) - getRank(b['Event/activity Type']));

                    events.forEach(ev => {
                        const tr = document.createElement('tr');
                        
                        const eventName = ev['Event Name'] || ev['Event Name '] || 'Unknown Event';
                        const proposedDate = ev['Proposed Date'] || ev['Proposed Date '] || 'TBD';
                        const budget = ev['Proposed Budget'] || 'Not Specified';
                        const eventType = ev['Event/activity Type'] || 'Regular';
                        
                        tr.innerHTML = `
                            <td>${eventName}</td>
                            <td>${eventType}</td>
                            <td>${proposedDate}</td>
                            <td>${budget}</td>
                            <td style="display:flex; gap: 0.5rem;">
                                <button class="nav-btn details-btn" style="padding: 0.5rem 1rem; font-size: 0.8rem; border-color: var(--primary); color: var(--primary);">Details</button>
                                <button class="nav-btn generate-form-btn" style="padding: 0.5rem 1rem; font-size: 0.8rem; border-color: #ffaa00; color: #ffaa00;">Approval Form</button>
                            </td>
                        `;
                        
                        // Handle Details Click
                        tr.querySelector('.details-btn').addEventListener('click', () => {
                            document.getElementById('modalEventTitle').textContent = eventName;
                            const modalGrid = document.getElementById('modalGrid');
                            modalGrid.innerHTML = '';
                            
                            // Loop through every single column from the Google Sheet
                            Object.entries(ev).forEach(([key, value]) => {
                                const valStr = value.trim() === '' ? 'N/A' : value;
                                const fieldDiv = document.createElement('div');
                                fieldDiv.className = 'modal-field';
                                fieldDiv.innerHTML = `
                                    <strong>${key}</strong>
                                    <span>${valStr}</span>
                                `;
                                modalGrid.appendChild(fieldDiv);
                            });

                            modalOverlay.classList.add('active');
                        });

                        // Handle Generate Form Click
                        const dataEntryModal = document.getElementById('approvalDataEntryModal');
                        tr.querySelector('.generate-form-btn').addEventListener('click', () => {
                            if (dataEntryModal) {
                                // Auto-fill fields in data entry modal
                                const eventClub = userClub || (Object.keys(ev).find(k => k.toLowerCase() === 'club name') ? ev[Object.keys(ev).find(k => k.toLowerCase() === 'club name')] : '');
                                document.getElementById('entryEntityName').value = eventClub;
                                document.getElementById('entryEventName').value = ev['Event Name'] || '';
                                
                                // Auto-fill from Club Details
                                const clubRecord = getClubRecord(eventClub);
                                if (clubRecord) {
                                    const faculty = clubRecord['Faculty Champion'] || '';
                                    const eid = clubRecord['Employee ID'] || '';
                                    const email = clubRecord['Email ID'] || '';
                                    const contact = clubRecord['Contact Number'] || '';
                                    const entityNum = clubRecord['Registration Code'] || '';
                                    
                                    if (document.getElementById('entryCoordName')) document.getElementById('entryCoordName').value = faculty;
                                    if (document.getElementById('entryCoordEid')) document.getElementById('entryCoordEid').value = eid;
                                    if (document.getElementById('entryCoordEmail')) document.getElementById('entryCoordEmail').value = email;
                                    if (document.getElementById('entryCoordContact')) document.getElementById('entryCoordContact').value = contact;
                                    if (document.getElementById('entryCoordDesignation')) document.getElementById('entryCoordDesignation').value = 'Faculty Champion';
                                    if (document.getElementById('entryRegNum')) document.getElementById('entryRegNum').value = entityNum;
                                }
                                
                                const eventTypeStr = (ev['Event/activity Type'] || '').toLowerCase();
                                const entryEventType = document.getElementById('entryEventType');
                                if (eventTypeStr.includes('regular')) entryEventType.value = 'Regular';
                                else if (eventTypeStr.includes('core') || eventTypeStr.includes('star')) entryEventType.value = 'Core';
                                else if (eventTypeStr.includes('flagship')) entryEventType.value = 'Flagship';
                                else entryEventType.value = '';

                                document.getElementById('entryEventCategory').value = ev['Type of Activity'] || '';
                                document.getElementById('entryOrganizedBy').value = ev['Department Name'] || userClub || '';
                                document.getElementById('entryVenue').value = ev['Proposed Venue'] || '';
                                document.getElementById('entryDateTime').value = ev['Proposed Date'] || '';
                                document.getElementById('entryOutcome').value = ev['Excepted Outcome'] || '';

                                const internalCnt = parseInt(ev['Internal'] || '0') || 0;
                                const externalCnt = parseInt(ev['External'] || '0') || 0;
                                document.getElementById('entryParticipantsCount').value = (internalCnt + externalCnt) || '';
                                document.getElementById('entryDescription').value = ev['Descrptions'] || '';
                                document.getElementById('entryBudgRequired').value = ev['Mention Proposed Budget [ in Numbers]'] || '';

                                // Source of Fund
                                const fundStr = (ev['Proposed Budget'] || '').toLowerCase();
                                document.getElementById('entryFundCentral').checked = fundStr.includes('central');
                                document.getElementById('entryFundDept').checked = fundStr.includes('dept') || fundStr.includes('department');

                                // Show data entry modal
                                dataEntryModal.classList.add('active');
                            }
                        });
                        
                        dashboardEventsTableBody.appendChild(tr);
                    });
                }
            } catch (err) {
                console.error("Failed to load dashboard events:", err);
                dashboardEventsTableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: red;">Failed to load events.</td></tr>`;
            }
        };

        loadDashboardEvents();
    }

    // --- Propose Event Form Logic ---
    const openProposeModalBtn = document.getElementById('openProposeModalBtn');
    const proposeEventModal = document.getElementById('proposeEventModal');
    const closeProposeModalBtn = document.getElementById('closeProposeModalBtn');
    const proposeEventForm = document.getElementById('proposeEventForm');

    if (openProposeModalBtn && proposeEventModal) {
        openProposeModalBtn.addEventListener('click', () => {
            proposeEventModal.classList.add('active');
        });

        closeProposeModalBtn.addEventListener('click', () => {
            proposeEventModal.classList.remove('active');
        });

        proposeEventForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = document.getElementById('proposeSubmitBtn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'SUBMITTING...';
            submitBtn.disabled = true;

            const userClub = localStorage.getItem('userClub') || '';

            const payload = {
                clubName: userClub,
                departmentName: document.getElementById('propDepartment').value,
                eventName: document.getElementById('propEventName').value,
                activityType: document.getElementById('propActivityType').value,
                periodicity: document.getElementById('propPeriodicity').value,
                typeOfActivity: document.getElementById('propTypeOfActivity').value,
                descriptions: document.getElementById('propDescriptions').value,
                proposedDate: document.getElementById('propDate').value,
                proposedBudget: document.getElementById('propBudget').value,
                budgetInNumbers: document.getElementById('propBudgetNum').value,
                proposedVenue: document.getElementById('propVenue').value,
                usp: document.getElementById('propUsp').value,
                collaborationPartner: document.getElementById('propCollab').value,
                internalCount: document.getElementById('propInternal').value,
                externalCount: document.getElementById('propExternal').value,
                industryAssociation: document.getElementById('propIndustry').value,
                expectedOutcome: document.getElementById('propOutcome').value,
                presentationLink: document.getElementById('propLink').value
            };

            try {
                const response = await fetch('http://localhost:5005/api/events/propose', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();
                if (response.ok && data.success) {
                    alert('Event successfully proposed and added to the master calendar!');
                    proposeEventModal.classList.remove('active');
                    proposeEventForm.reset();
                    
                    // Reload events
                    if (typeof loadDashboardEvents === 'function') {
                        loadDashboardEvents();
                    }
                } else {
                    alert('Failed to propose event: ' + (data.error || 'Unknown error'));
                }
            } catch (err) {
                console.error('Error proposing event:', err);
                alert('Could not connect to the server.');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    
    // --- Data Entry Modal Global Controls ---
    const closeDataEntryBtn = document.getElementById('closeDataEntryBtn');
    const dataEntryModal = document.getElementById('approvalDataEntryModal');
    const previewPdfBtn = document.getElementById('previewPdfBtn');
    const approvalFormModal = document.getElementById('approvalFormModal');

    if (closeDataEntryBtn && dataEntryModal) {
        closeDataEntryBtn.addEventListener('click', () => {
            dataEntryModal.classList.remove('active');
        });
    }

    if (previewPdfBtn && dataEntryModal && approvalFormModal) {
        previewPdfBtn.addEventListener('click', () => {
            // Transfer data to PDF layout
            // Get all spans with id starting with pdf
            const transfer = (entryId, pdfId) => {
                const src = document.getElementById(entryId);
                const dest = document.getElementById(pdfId);
                if (src && dest) dest.innerText = src.value || '';
            };

            transfer('entryReceivedDate', 'pdfReceivedDate');
            transfer('entryRegNum', 'pdfRegNum');
            transfer('entryActivityId', 'pdfActivityId');
            
            const entityType = document.getElementById('entryEntityType').value;
            if (document.getElementById('pdfEntityClub')) document.getElementById('pdfEntityClub').checked = entityType === 'Club';
            if (document.getElementById('pdfEntityCommunity')) document.getElementById('pdfEntityCommunity').checked = entityType === 'Community';
            if (document.getElementById('pdfEntityDeptSoc')) document.getElementById('pdfEntityDeptSoc').checked = entityType === 'Departmental Society';
            if (document.getElementById('pdfEntityProfSoc')) document.getElementById('pdfEntityProfSoc').checked = entityType === 'Professional Society';
            
            transfer('entryEntityName', 'pdfEntityName');
            transfer('entryEventName', 'pdfEventName');
            
            const eventType = document.getElementById('entryEventType').value;
            if (document.getElementById('pdfEventRegular')) document.getElementById('pdfEventRegular').checked = eventType === 'Regular';
            if (document.getElementById('pdfEventCore')) document.getElementById('pdfEventCore').checked = eventType === 'Core';
            if (document.getElementById('pdfEventFlagship')) document.getElementById('pdfEventFlagship').checked = eventType === 'Flagship';
            
            transfer('entryEventCategory', 'pdfCategory');
            transfer('entryOrganizedBy', 'pdfOrganizedBy');
            transfer('entryVenue', 'pdfVenue');
            transfer('entryDateTime', 'pdfDateTime');
            transfer('entryTechSkill', 'pdfTechSkill');
            transfer('entryOtherSkill', 'pdfOtherSkill');
            transfer('entrySdg', 'pdfSdg');
            transfer('entryUgc', 'pdfUgc');
            
            const eventMode = document.getElementById('entryEventMode').value;
            if (document.getElementById('pdfModeOnline')) document.getElementById('pdfModeOnline').checked = eventMode === 'Online';
            if (document.getElementById('pdfModeOffline')) document.getElementById('pdfModeOffline').checked = eventMode === 'Offline';
            if (document.getElementById('pdfModeHybrid')) document.getElementById('pdfModeHybrid').checked = eventMode === 'Hybrid';
            
            transfer('entryOutcome', 'pdfOutcome');
            
            transfer('entryCoordName', 'pdfCoordName');
            transfer('entryCoordEid', 'pdfCoordEid');
            transfer('entryCoordEmail', 'pdfCoordEmail');
            transfer('entryCoordDesignation', 'pdfCoordDesignation');
            transfer('entryCoordContact', 'pdfCoordContact');
            
            if (document.getElementById('pdfPartInternal')) document.getElementById('pdfPartInternal').checked = document.getElementById('entryPartInternal').checked;
            if (document.getElementById('pdfPartNational')) document.getElementById('pdfPartNational').checked = document.getElementById('entryPartNational').checked;
            if (document.getElementById('pdfPartInterdept')) document.getElementById('pdfPartInterdept').checked = document.getElementById('entryPartInterdept').checked;
            
            transfer('entryParticipantsCount', 'pdfParticipants');
            transfer('entryDescription', 'pdfDescription');

            if (document.getElementById('pdfFundCentral')) document.getElementById('pdfFundCentral').checked = document.getElementById('entryFundCentral').checked;
            if (document.getElementById('pdfFundDept')) document.getElementById('pdfFundDept').checked = document.getElementById('entryFundDept').checked;

            transfer('entryGuestName', 'pdfGuestName');
            transfer('entryGuestAffil', 'pdfGuestAffil');
            transfer('entryGuestSubject', 'pdfGuestSubject');
            transfer('entrySection', 'pdfSection');

            transfer('entryBudgApproved', 'pdfBudgApproved');
            transfer('entryBudgUsed', 'pdfBudgUsed');
            transfer('entryBudgBalance', 'pdfBudgBalance');
            transfer('entryBudgSponsor', 'pdfBudgSponsor');
            transfer('entryBudgRequired', 'pdfBudgetRequired');

            if (document.getElementById('pdfDocDetails')) document.getElementById('pdfDocDetails').checked = document.getElementById('entryDocDetails').checked;
            if (document.getElementById('pdfDocGuest')) document.getElementById('pdfDocGuest').checked = document.getElementById('entryDocGuest').checked;
            if (document.getElementById('pdfDocBudget')) document.getElementById('pdfDocBudget').checked = document.getElementById('entryDocBudget').checked;

            const blankLines = document.getElementById('blankDescriptionLines');
            const pdfDesc = document.getElementById('pdfDescription');
            if(blankLines) blankLines.style.display = 'none';
            if(pdfDesc) pdfDesc.style.display = 'block';

            if(document.getElementById('sigFaculty1')) document.getElementById('sigFaculty1').innerHTML = 'Faculty champion/Chapter advisor';
            if(document.getElementById('sigCoCurricular1')) document.getElementById('sigCoCurricular1').innerHTML = 'Co-Curricular Coordinator<br>/Branch Counsellor';
            if(document.getElementById('blockHod1')) document.getElementById('blockHod1').style.display = 'block';
            if(document.getElementById('sigFaculty2')) document.getElementById('sigFaculty2').innerHTML = 'Faculty champion/Chapter advisor';
            if(document.getElementById('blockHod2')) document.getElementById('blockHod2').style.display = 'block';
            if(document.getElementById('normalAcademicLeaders')) document.getElementById('normalAcademicLeaders').style.display = 'block';
            if(document.getElementById('centralAcademicLeaders')) document.getElementById('centralAcademicLeaders').style.display = 'none';
            if(document.getElementById('centralFormDisclaimer')) document.getElementById('centralFormDisclaimer').style.display = 'none';
            if(document.getElementById('labelPdfDocBudgetTxt')) document.getElementById('labelPdfDocBudgetTxt').innerText = 'Budget Summary';

            dataEntryModal.classList.remove('active');
            approvalFormModal.classList.add('active');
        });
    }

    // --- Generate Blank Form Logic ---
    const generateBlankFormBtn = document.getElementById('generateBlankFormBtn');
    if (generateBlankFormBtn && approvalFormModal) {
        generateBlankFormBtn.addEventListener('click', () => {
            // Clear all text values
            const pdfValues = document.getElementById('pdfContainer').querySelectorAll('.pdf-value');
            pdfValues.forEach(el => {
                if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
                    el.value = '';
                } else {
                    el.innerText = '';
                }
            });

            // Clear all checkboxes
            const checkboxes = document.getElementById('pdfContainer').querySelectorAll('input[type="checkbox"]');
            checkboxes.forEach(cb => cb.checked = false);

            const blankLines = document.getElementById('blankDescriptionLines');
            const pdfDesc = document.getElementById('pdfDescription');
            if(blankLines) blankLines.style.display = 'flex';
            if(pdfDesc) pdfDesc.style.display = 'none';

            if(document.getElementById('sigFaculty1')) document.getElementById('sigFaculty1').innerHTML = 'Faculty champion/Chapter advisor';
            if(document.getElementById('sigCoCurricular1')) document.getElementById('sigCoCurricular1').innerHTML = 'Co-Curricular Coordinator<br>/Branch Counsellor';
            if(document.getElementById('blockHod1')) document.getElementById('blockHod1').style.display = 'block';
            if(document.getElementById('sigFaculty2')) document.getElementById('sigFaculty2').innerHTML = 'Faculty champion/Chapter advisor';
            if(document.getElementById('blockHod2')) document.getElementById('blockHod2').style.display = 'block';
            if(document.getElementById('normalAcademicLeaders')) document.getElementById('normalAcademicLeaders').style.display = 'block';
            if(document.getElementById('centralAcademicLeaders')) document.getElementById('centralAcademicLeaders').style.display = 'none';
            if(document.getElementById('centralFormDisclaimer')) document.getElementById('centralFormDisclaimer').style.display = 'none';
            if(document.getElementById('labelPdfDocBudgetTxt')) document.getElementById('labelPdfDocBudgetTxt').innerText = 'Budget Summary';

            approvalFormModal.classList.add('active');
        });
    }

    // --- Generate Central Form Logic ---
    const generateCentralFormBtn = document.getElementById('generateCentralFormBtn');
    if (generateCentralFormBtn && approvalFormModal) {
        generateCentralFormBtn.addEventListener('click', () => {
            // Clear all text values
            const pdfValues = document.getElementById('pdfContainer').querySelectorAll('.pdf-value');
            pdfValues.forEach(el => {
                if (el.tagName.toLowerCase() === 'input' || el.tagName.toLowerCase() === 'textarea') {
                    el.value = '';
                } else {
                    el.innerText = '';
                }
            });

            // Clear all checkboxes
            const checkboxes = document.getElementById('pdfContainer').querySelectorAll('input[type="checkbox"]');
            checkboxes.forEach(cb => cb.checked = false);

            // Auto-fill from Club Details
            const userClub = localStorage.getItem('userClub') || '';
            const clubRecord = getClubRecord(userClub);
            if (clubRecord) {
                const faculty = clubRecord['Faculty Champion'] || '';
                const eid = clubRecord['Employee ID'] || '';
                const email = clubRecord['Email ID'] || '';
                const contact = clubRecord['Contact Number'] || '';
                const entityNum = clubRecord['Registration Code'] || '';
                const clubName = clubRecord['Registration Name'] || userClub;
                
                if (document.getElementById('pdfEntityName')) document.getElementById('pdfEntityName').innerText = clubName;
                if (document.getElementById('pdfCoordName')) document.getElementById('pdfCoordName').innerText = faculty;
                if (document.getElementById('pdfCoordEid')) document.getElementById('pdfCoordEid').innerText = eid;
                if (document.getElementById('pdfCoordEmail')) document.getElementById('pdfCoordEmail').innerText = email;
                if (document.getElementById('pdfCoordContact')) document.getElementById('pdfCoordContact').innerText = contact;
                if (document.getElementById('pdfCoordDesignation')) document.getElementById('pdfCoordDesignation').innerText = 'Faculty Champion';
                if (document.getElementById('pdfRegNum')) document.getElementById('pdfRegNum').innerText = entityNum;
            }

            const blankLines = document.getElementById('blankDescriptionLines');
            const pdfDesc = document.getElementById('pdfDescription');
            if(blankLines) blankLines.style.display = 'flex';
            if(pdfDesc) pdfDesc.style.display = 'none';

            // Change signatures for Central Form
            if(document.getElementById('sigFaculty1')) document.getElementById('sigFaculty1').innerHTML = 'Student Secretary';
            if(document.getElementById('sigCoCurricular1')) document.getElementById('sigCoCurricular1').innerHTML = 'Faculty Champion';
            if(document.getElementById('blockHod1')) document.getElementById('blockHod1').style.display = 'none';
            if(document.getElementById('sigFaculty2')) document.getElementById('sigFaculty2').innerHTML = 'Faculty Champion';
            if(document.getElementById('blockHod2')) document.getElementById('blockHod2').style.display = 'none';
            if(document.getElementById('normalAcademicLeaders')) document.getElementById('normalAcademicLeaders').style.display = 'none';
            if(document.getElementById('centralAcademicLeaders')) document.getElementById('centralAcademicLeaders').style.display = 'block';
            if(document.getElementById('centralFormDisclaimer')) document.getElementById('centralFormDisclaimer').style.display = 'block';
            if(document.getElementById('labelPdfDocBudgetTxt')) document.getElementById('labelPdfDocBudgetTxt').innerText = 'Brief About Event';

            approvalFormModal.classList.add('active');
        });
    }

    // --- Approval Modal Global Controls ---
    const closeApprovalModalBtn = document.getElementById('closeApprovalModalBtn');
    const generatePdfBtn = document.getElementById('generatePdfBtn');

    if (closeApprovalModalBtn && approvalFormModal) {
        closeApprovalModalBtn.addEventListener('click', () => {
            approvalFormModal.classList.remove('active');
        });
    }

    if (generatePdfBtn && approvalFormModal) {
        generatePdfBtn.addEventListener('click', () => {
            const element = document.getElementById('pdfContainer');
            
            // Optional: convert textareas to divs momentarily so they don't have scrollbars in PDF
            const textareas = element.querySelectorAll('textarea');
            textareas.forEach(ta => {
                ta.style.height = ta.scrollHeight + 'px';
            });

            const opt = {
                margin:       0,
                filename:     'Event_Approval_Form.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true },
                jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            const originalText = generatePdfBtn.innerHTML;
            generatePdfBtn.innerHTML = 'Generating...';

            const originalOverflow = approvalFormModal.style.overflowY;
            const originalPosition = approvalFormModal.style.position;
            const originalHeight = approvalFormModal.style.height;
            approvalFormModal.style.overflowY = 'visible';
            approvalFormModal.style.position = 'absolute';
            approvalFormModal.style.height = 'auto';
            
            html2pdf().set(opt).from(element).save().then(() => {
                generatePdfBtn.innerHTML = originalText;
                approvalFormModal.style.overflowY = originalOverflow;
                approvalFormModal.style.position = originalPosition;
                approvalFormModal.style.height = originalHeight;
            }).catch(err => {
                console.error('PDF Generation Error:', err);
                generatePdfBtn.innerHTML = originalText;
                approvalFormModal.style.overflowY = originalOverflow;
                approvalFormModal.style.position = originalPosition;
                approvalFormModal.style.height = originalHeight;
                alert('Failed to generate PDF.');
            });
        });
    }

});
