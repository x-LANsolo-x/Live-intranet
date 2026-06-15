const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { google } = require('googleapis');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Google Sheets Authentication Setup
// Ensure you have a service account JSON key saved as 'credentials.json' in this folder
// and set SPREADSHEET_ID in your .env file
const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

// Basic Health Check Endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'CU Clubs Backend is running and ready to connect to Google Sheets.' });
});

// Example: Fetch Data from a Sheet
app.get('/api/data/:sheetName', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: process.env.SPREADSHEET_ID,
            range: `${req.params.sheetName}!A:Z`, // Fetch all data
        });

        const rows = response.data.values;
        if (!rows || rows.length === 0) {
            return res.status(404).json({ message: 'No data found in this sheet.' });
        }

        // Logic to parse rows into JSON objects based on header row
        const headers = rows[0];
        const data = rows.slice(1).map(row => {
            let obj = {};
            headers.forEach((header, i) => {
                obj[header] = row[i] || '';
            });
            return obj;
        });

        res.json({ data });
    } catch (error) {
        console.error('Google Sheets Error:', error);
        res.status(500).json({ error: 'Failed to fetch data from Google Sheets' });
    }
});

// Fetch Events from the Master Calendar Sheet
app.get('/api/events', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        
        // Determine which sheet to fetch based on role
        const isDepartment = req.query.role === 'Department';
        const sheetRange = isDepartment ? 'DEPT SOCIETIES!A:Z' : 'CLUBS!A:Z';

        // Fetch Old Sheet
        let oldRes;
        if (isDepartment) {
            oldRes = await sheets.spreadsheets.values.get({
                spreadsheetId: process.env.CALENDAR_SPREADSHEET_ID,
                range: 'Sheet1!A:Z', 
            });
        } else {
            oldRes = await sheets.spreadsheets.values.get({
                spreadsheetId: '1UkeJL4ScT3ay9sfIFjCDjYd91RIKMter1YCbi3wVo-4',
                range: "'CLUB Calender '!A:Z", 
            });
        }

        // Fetch New Sheet
        const newRes = await sheets.spreadsheets.values.get({
            spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ',
            range: sheetRange, 
        });

        const oldRows = oldRes.data.values;
        const newRows = newRes.data.values;

        if (!oldRows || oldRows.length < 3) {
            return res.json({ events: [] });
        }

        const oldHeaders = oldRows[1];
        
        // Parse old events
        let oldEvents = oldRows.slice(2).map(row => {
            let obj = {};
            oldHeaders.forEach((header, i) => {
                obj[header.trim()] = row[i] || '';
            });
            return obj;
        });


        const newHeaders = newRows && newRows.length > (isDepartment ? 0 : 1) ? newRows[isDepartment ? 0 : 1] : [];

        const headerMapping = {
            'EVENT NAME': 'Event Name',
            'TYPE OF EVENT/ACTIVITY': 'Type of Activity',
            'LEVEL OF EVENT/ACTIVITY': 'Event/activity Type',
            'PROPOSED DATE': 'Proposed Date',
            'BUDGET USED': 'Mention Proposed Budget [ in Numbers]',
            'VENUE': 'Proposed Venue',
            'DEPARTMENT': 'Club Name',
            'ENTITY NAME': 'Entity Name',
            'OUTCOME OF ACTIVITY': 'Excepted Outcome',
            'DESCRIPTION': 'Descrptions',
            'PARTICIPANTS': 'Internal',
            'GUEST NAME [AFFILIATION/DESIGNATION]': 'Proposed Collaboration Partner'
        };

        // Parse new events
        let newEvents = newRows && newRows.length > (isDepartment ? 1 : 2) ? newRows.slice(isDepartment ? 1 : 2).map(row => {
            let obj = {};
            newHeaders.forEach((header, i) => {
                let key = header.trim();
                if (isDepartment && headerMapping[key]) {
                    obj[headerMapping[key]] = row[i] || '';
                }
                obj[key] = row[i] || '';
            });
            return obj;
        }) : [];

        // Keys to override from the new sheet
        const overrideKeys = [
            'club name', 'club name ', 'department name', 'event name', 
            'event/activity type', 'type of activity', 
            'proposed date', 'proposed budget'
        ];
        
        if (isDepartment) {
            overrideKeys.push('descrptions');
        }

        // Merge logic
        let mergedEvents = oldEvents.map((oldE, idx) => {
            const srNo = oldE['SR No'];
            const newE = newEvents.find(e => e['SR No'] === srNo) || newEvents[idx] || {};

            Object.keys(newE).forEach(newKey => {
                const normalizedNewKey = newKey.trim().toLowerCase();
                if (overrideKeys.includes(normalizedNewKey)) {
                    // Find matching key in oldE (case-insensitive) to preserve original casing for the frontend
                    const oldKey = Object.keys(oldE).find(k => k.trim().toLowerCase() === normalizedNewKey);
                    if (oldKey) {
                        oldE[oldKey] = newE[newKey];
                    } else {
                        // If it doesn't exist in old, just add it
                        oldE[newKey.trim()] = newE[newKey];
                    }
                }
            });

            return oldE;
        }).filter(e => {
            const eventNameKey = Object.keys(e).find(k => k.toLowerCase().trim() === 'event name');
            return eventNameKey && e[eventNameKey].trim() !== '';
        });

        // Filter by club if requested
        let events = req.query.role === 'Department' ? newEvents.filter(e => {
            const eventNameKey = Object.keys(e).find(k => k.toLowerCase().trim() === 'event name');
            return eventNameKey && e[eventNameKey].trim() !== '';
        }) : mergedEvents;

        if (req.query.club) {
            const requestedClub = req.query.club.toLowerCase().trim();
            events = events.filter(e => {
                const clubKey = Object.keys(e).find(k => {
                    const lowerK = k.toLowerCase().trim();
                    return lowerK === 'club name' || lowerK === 'entity name' || lowerK === 'department' || lowerK === 'department name';
                });
                const rawClubName = clubKey ? e[clubKey] : '';
                const rowClub = rawClubName.toLowerCase().trim();
                return rowClub.includes(requestedClub) || requestedClub.includes(rowClub);
            });
        }

        res.json({ events });
    } catch (error) {
        console.error('Events Fetch Error:', error);
        res.status(500).json({ error: 'Failed to fetch events from Google Sheets' });
    }
});

// Fetch all proposed calendar from tracker sheets for both clubs and departments
app.get('/api/all-proposed-calendar', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        
        // Fetch CLUBS Sheet
        const clubsRes = await sheets.spreadsheets.values.get({
            spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ',
            range: 'CLUBS!A:Z', 
        });

        // Fetch DEPT SOCIETIES Sheet
        const deptsRes = await sheets.spreadsheets.values.get({
            spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ',
            range: 'DEPT SOCIETIES!A:Z', 
        });

        let allEvents = [];

        // Parse CLUBS
        const clubsRows = clubsRes.data.values;
        if (clubsRows && clubsRows.length >= 3) {
            const headers = clubsRows[1];
            const events = clubsRows.slice(2).map(row => {
                let obj = {};
                headers.forEach((header, i) => {
                    obj[header.trim()] = row[i] || '';
                });
                obj['EntityType'] = 'Club';
                return obj;
            }).filter(e => e['Event Name'] && e['Event Name'].trim() !== '');
            allEvents = allEvents.concat(events);
        }

        // Parse DEPT SOCIETIES
        const deptsRows = deptsRes.data.values;
        if (deptsRows && deptsRows.length >= 2) {
            const headers = deptsRows[0];
            const headerMapping = {
                'EVENT NAME': 'Event Name',
                'TYPE OF EVENT/ACTIVITY': 'Type of Activity',
                'LEVEL OF EVENT/ACTIVITY': 'Event/activity Type',
                'PROPOSED DATE': 'Proposed Date',
                'BUDGET USED': 'Mention Proposed Budget [ in Numbers]',
                'VENUE': 'Proposed Venue',
                'DEPARTMENT': 'Club Name', // Maps to entity_name in frontend
                'STATUS': 'Status',
                'OUTCOME OF ACTIVITY': 'Briefly elaborate about the outcome of the event'
            };
            const events = deptsRows.slice(1).map(row => {
                let obj = {};
                headers.forEach((header, i) => {
                    let key = header.trim();
                    if (headerMapping[key]) {
                        obj[headerMapping[key]] = row[i] || '';
                    } else {
                        obj[key] = row[i] || '';
                    }
                });
                obj['EntityType'] = 'Department';
                return obj;
            }).filter(e => e['Event Name'] && e['Event Name'].trim() !== '');
            allEvents = allEvents.concat(events);
        }

        res.json({ events: allEvents });
    } catch (error) {
        console.error('All Proposed Calendar Fetch Error:', error);
        res.status(500).json({ error: 'Failed to fetch events' });
    }
});

// Propose New Event
app.post('/api/events/propose', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });

        const values = [[
            '', // SR No
            req.body.clubName || '',
            req.body.departmentName || '',
            req.body.eventName || '',
            req.body.activityType || '',
            req.body.periodicity || '',
            req.body.typeOfActivity || '',
            req.body.descriptions || '',
            req.body.proposedDate || '',
            req.body.proposedBudget || '',
            req.body.budgetInNumbers || '',
            req.body.proposedVenue || '',
            req.body.usp || '',
            req.body.collaborationPartner || '',
            req.body.internalCount || '',
            req.body.externalCount || '',
            req.body.industryAssociation || '',
            req.body.expectedOutcome || '',
            req.body.presentationLink || ''
        ]];

        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.CALENDAR_SPREADSHEET_ID,
            range: 'Sheet1!A:S',
            valueInputOption: 'USER_ENTERED',
            requestBody: { values }
        });

        res.json({ success: true, message: 'Event proposed successfully!' });
    } catch (error) {
        console.error('Event Propose Error:', error);
        res.status(500).json({ success: false, error: 'Failed to propose event to Google Sheets' });
    }
});

// Fetch events from Proposed Events Sheet
app.get('/api/proposed-events', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: process.env.PROPOSED_EVENTS_SPREADSHEET_ID,
            range: 'Sheet1!A:Z', 
        });

        const rows = response.data.values;
        if (!rows || rows.length < 2) { 
            return res.json({ events: [] });
        }

        const headers = rows[0];
        
        let events = rows.slice(1).map(row => {
            let obj = {};
            headers.forEach((header, i) => {
                const cleanHeader = header.trim();
                obj[cleanHeader] = row[i] || '';
            });
            return obj;
        });

        res.json({ events });
    } catch (error) {
        console.error('Proposed Events Fetch Error:', error);
        res.status(500).json({ error: 'Failed to fetch proposed events' });
    }
});

// Add new Proposed Event
app.post('/api/proposed-events', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });

        const values = [[
            req.body.srNo || '',
            req.body.cluster || '',
            req.body.institute || '',
            req.body.department || '',
            req.body.entityType || '',
            req.body.entityName || '',
            req.body.eventName || '',
            req.body.proposedDate || '',
            req.body.levelOfEvent || '',
            req.body.typeOfEvent || '',
            req.body.guestName || '',
            req.body.affiliation || '',
            req.body.venue || '',
            req.body.budgetUsed || '',
            req.body.participants || '',
            req.body.receivedOn || '',
            req.body.collectedBy || '',
            req.body.outcome || '',
            req.body.description || ''
        ]];

        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.PROPOSED_EVENTS_SPREADSHEET_ID,
            range: 'Sheet1!A:S',
            valueInputOption: 'USER_ENTERED',
            requestBody: { values }
        });

        res.json({ success: true, message: 'Proposed Event added successfully!' });
    } catch (error) {
        console.error('Proposed Event Add Error:', error);
        res.status(500).json({ success: false, error: 'Failed to add proposed event' });
    }
});

// Update an existing Proposed Event
app.put('/api/proposed-events/:rowIndex', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const rowIndex = req.params.rowIndex;

        const values = [[
            req.body.srNo || '',
            req.body.cluster || '',
            req.body.institute || '',
            req.body.department || '',
            req.body.entityType || '',
            req.body.entityName || '',
            req.body.eventName || '',
            req.body.proposedDate || '',
            req.body.levelOfEvent || '',
            req.body.typeOfEvent || '',
            req.body.guestName || '',
            req.body.affiliation || '',
            req.body.venue || '',
            req.body.budgetUsed || '',
            req.body.participants || '',
            req.body.receivedOn || '',
            req.body.collectedBy || '',
            req.body.outcome || '',
            req.body.description || ''
        ]];

        await sheets.spreadsheets.values.update({
            spreadsheetId: process.env.PROPOSED_EVENTS_SPREADSHEET_ID,
            range: `Sheet1!A${rowIndex}:S${rowIndex}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: { values }
        });

        res.json({ success: true, message: 'Proposed Event updated successfully!' });
    } catch (error) {
        console.error('Proposed Event Update Error:', error);
        res.status(500).json({ success: false, error: 'Failed to update proposed event' });
    }
});

// Auth: Sign Up (General Students Only)
app.post('/api/auth/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Missing required fields' });
        }

        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });

        // Append to the "General" sheet
        // Assuming columns: A=Name, B=Email, C=Password, D=Role
        await sheets.spreadsheets.values.append({
            spreadsheetId: process.env.SPREADSHEET_ID,
            range: 'General!A:D',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[name, email, password, 'Student']]
            }
        });

        res.json({ success: true, message: 'Account created successfully', role: 'Student' });
    } catch (error) {
        console.error('Signup Error:', error);
        res.status(500).json({ error: 'Signup failed. Check server logs or Google credentials.' });
    }
});

// Auth: Login (Cross-Sheet Verification)
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ error: 'Missing email or password' });
        }

        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        
        // Define the hierarchy of sheets to check
        const sheetNames = ['Admin', 'CFC', 'Secretaries', 'General'];
        
        for (const sheet of sheetNames) {
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId: process.env.SPREADSHEET_ID,
                range: `${sheet}!A:E`, // A=Name, B=Email, C=Password, D=Role, E=Club Name
            });

            const rows = response.data.values;
            if (!rows || rows.length === 0) continue; // Skip empty sheets

            // Start checking from row 1 (skipping header row 0)
            for (let i = 1; i < rows.length; i++) {
                const sheetEmail = rows[i][1];
                const sheetPass = rows[i][2];
                const sheetRole = rows[i][3] || sheet; // Default to sheet name if Role column is empty
                const sheetClub = rows[i][4] || ''; // Column E: Club Name
                
                if (sheetEmail === email && sheetPass === password) {
                    return res.json({ 
                        success: true, 
                        message: 'Login successful', 
                        role: sheetRole,
                        name: rows[i][0],
                        clubName: sheetClub
                    });
                }
            }
        }

        // If loop finishes without returning, credentials not found
        res.status(401).json({ success: false, message: 'Invalid email or password' });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ error: 'Login failed due to server error.' });
    }
});

// Auth: Club Login (SQLite Verification)
app.post('/api/auth/club-login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Missing email or password' });
    }

    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
        if (err) {
            console.error("Could not connect to database", err);
            return res.status(500).json({ error: 'Database connection failed' });
        }
    });

    db.get('SELECT registration_name FROM Clubs WHERE login_id = ? AND password = ?', [email.trim(), password], (err, row) => {
        if (err) {
            console.error("Database query error", err);
            db.close();
            return res.status(500).json({ error: 'Login failed due to server error' });
        }
        
        if (row) {
            db.close();
            return res.json({
                success: true,
                message: 'Login successful',
                role_name: 'Club',
                department_name: row.registration_name,
                name: row.registration_name
            });
        }
        
        // Fallback to departments table
        db.get('SELECT name FROM departments WHERE login_id = ? AND password = ?', [email.trim(), password], (err, deptRow) => {
            if (err) {
                db.close();
                console.error("Database query error", err);
                return res.status(500).json({ error: 'Login failed due to server error' });
            }

            if (deptRow) {
                db.close();
                return res.json({
                    success: true,
                    message: 'Login successful',
                    role_name: 'Department',
                    department_name: deptRow.name,
                    name: deptRow.name
                });
            } else {
                // Fallback to roles table
                db.get('SELECT name, role FROM roles WHERE login_id = ? AND password = ?', [email.trim(), password], (err, roleRow) => {
                    db.close();
                    if (err) {
                        console.error("Database query error", err);
                        return res.status(500).json({ error: 'Login failed due to server error' });
                    }
                    
                    if (roleRow) {
                        return res.json({
                            success: true,
                            message: 'Login successful',
                            role_name: roleRow.role,
                            department_name: roleRow.name,
                            name: roleRow.name
                        });
                    } else {
                        return res.status(401).json({ success: false, message: 'Invalid email or password' });
                    }
                });
            }
        });
    });
});

// Fetch all club credentials for Admin Panel
app.get('/api/clubs/credentials', (req, res) => {
    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
        if (err) {
            console.error("Could not connect to database", err);
            return res.status(500).json({ error: 'Database connection failed' });
        }
    });

    db.all('SELECT registration_name, login_id, password FROM Clubs', [], (err, rows) => {
        if (err) {
            console.error("Database query error", err);
            db.close();
            return res.status(500).json({ error: 'Query failed' });
        }
        res.json(rows);
        db.close();
    });
});

// Fetch Club Details from SQLite database
app.get('/api/club-details', (req, res) => {
    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
        if (err) {
            console.error("Could not connect to database", err);
            return res.status(500).json({ error: 'Database connection failed' });
        }
    });

    db.all('SELECT * FROM Clubs', [], (err, rows) => {
        if (err) {
            console.error("Database query error", err);
            db.close();
            return res.status(500).json({ error: 'Query failed' });
        }
        
        // Map SQLite columns back to the expected Google Sheets header format
        const details = rows.map(row => ({
            'Registration Code': row.registration_code || '',
            'Registration Name': row.registration_name || '',
            'Club Name': row.registration_name || '', // Alias for backwards compatibility
            'Faculty Champion': row.faculty_champion || '',
            'Employee ID': row.employee_id || '',
            'Contact Number': row.contact_number || '',
            'Email ID': row.email_id || '',
            'Cluster / Department': row.department ? `${row.cluster || ''} - ${row.department}` : (row.cluster || ''),
            'Secretary': row.secretary || '',
            'Sec. UID': row.sec_uid || '',
            'Secretary Email': row.secretary_email || '',
            'Secretary Contact': row.secretary_contact || '',
            'Jt. SECRETARY': row.jt_secretary || '',
            'Jt. SEC. UID': row.jt_sec_uid || '',
            'Jt. SEC EMAIL': row.jt_sec_email || '',
            'Jt. SEC CONTACT': row.jt_sec_contact || '',
            'approved_budget': row.approved_budget,
            'spent_budget': row.spent_budget || 0.0
        }));

        res.json({ details });
        db.close();
    });
});

// Fetch Department Details from SQLite database
app.get('/api/department-details', (req, res) => {
    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
        if (err) {
            console.error("Could not connect to database", err);
            return res.status(500).json({ error: 'Database connection failed' });
        }
    });

    db.all('SELECT * FROM departments', [], (err, rows) => {
        if (err) {
            console.error("Database query error", err);
            db.close();
            return res.status(500).json({ error: 'Query failed' });
        }
        
        // Map SQLite columns back to the expected Google Sheets header format (same as Clubs)
        const details = rows.map(row => ({
            'Registration Code': row.dept_id || row.registration_code || '',
            'Registration Name': row.name || row.registration_name || '',
            'Club Name': row.name || row.registration_name || '', // Alias for backwards compatibility
            'Faculty Champion': row.faculty_advisor_name || '',
            'Employee ID': '', // Not present in department table
            'Contact Number': row.faculty_co_mobile || '',
            'Email ID': row.faculty_advisor_email || '',
            'Cluster / Department': row.name || '',
            'Secretary': row.secretary_name || '',
            'Sec. UID': '', // Extract from email if needed, but keeping it empty for now
            'Secretary Email': row.secretary_email || '',
            'Secretary Contact': '',
            'Jt. SECRETARY': row.joint_secretary_name || '',
            'Jt. SEC. UID': '',
            'Jt. SEC EMAIL': row.joint_secretary_email || '',
            'Jt. SEC CONTACT': '',
            'approved_budget': row.approved_budget,
            'spent_budget': row.spent_budget || 0.0,
            // Additional department-specific fields
            'Coordinator': row.coordinator || '',
            'Session': row.session || ''
        }));

        res.json({ details });
        db.close();
    });
});

// Update Club Budget
app.post('/api/clubs/update-budget', express.json(), (req, res) => {
    const { registration_code, approved_budget, required_budget } = req.body;
    console.log('Received budget update request:', req.body);
    
    if (!registration_code) return res.status(400).json({ error: 'Registration code required' });

    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
        if (err) return res.status(500).json({ error: 'Database connection failed' });
    });

    const tableName = registration_code.startsWith('CU2026/DEPT/') ? 'departments' : 'Clubs';
    const idField = registration_code.startsWith('CU2026/DEPT/') ? 'dept_id' : 'registration_code';

    db.get(`SELECT approved_budget, spent_budget FROM ${tableName} WHERE ${idField} = ?`, [registration_code], (err, row) => {
        if (err) {
            db.close();
            return res.status(500).json({ error: 'Database query error' });
        }
        if (!row) {
            db.close();
            return res.status(404).json({ error: 'Club/Department not found' });
        }

        let newApprovedBudget = row.approved_budget;
        // Only set approved_budget if it is currently null/empty in DB and passed in request
        if ((newApprovedBudget === null || newApprovedBudget === undefined) && approved_budget !== undefined) {
            newApprovedBudget = parseFloat(approved_budget) || null;
        }

        // Increment spent budget
        let additionalSpent = 0.0;
        if (required_budget) {
            // Extract numbers from required_budget string (e.g. "Less than 5000" -> 5000)
            const match = String(required_budget).match(/\d+/);
            if (match) additionalSpent = parseFloat(match[0]);
        }
        let newSpentBudget = (row.spent_budget || 0.0) + additionalSpent;

        db.run(`UPDATE ${tableName} SET approved_budget = ?, spent_budget = ? WHERE ${idField} = ?`, 
            [newApprovedBudget, newSpentBudget, registration_code], 
            (err) => {
                db.close();
                if (err) return res.status(500).json({ error: 'Failed to update budget' });
                res.json({ success: true, approved_budget: newApprovedBudget, spent_budget: newSpentBudget });
            }
        );
    });
});

// Fetch all Submitted Approval Forms
app.get('/api/approval-forms', async (req, res) => {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });

        let allForms = [];
        
        for (const sheetName of ['Club', 'Dept Societies']) {
            try {
                const response = await sheets.spreadsheets.values.get({
                    spreadsheetId: '1_RE6n6V6yb2DL89HjkAACxgAkigMh1eJEAjGk3NI8Ig',
                    range: `'${sheetName}'!A:Z`, 
                });

                const rows = response.data.values;
                if (!rows || rows.length < 2) continue;

                const headers = rows[0];
                const forms = rows.slice(1).map(row => {
                    let obj = {};
                    headers.forEach((header, i) => {
                        const cleanHeader = header.trim();
                        obj[cleanHeader] = row[i] || '';
                    });
                    // Add entityType source to distinguish
                    obj['_source'] = sheetName;
                    return obj;
                });
                
                allForms = allForms.concat(forms);
            } catch (err) {
                console.error(`Error fetching sheet ${sheetName}:`, err.message);
            }
        }

        // Return forms in reverse chronological order based on timestamp (column A usually)
        allForms.reverse();

        res.json({ forms: allForms });
    } catch (error) {
        console.error('Approval Forms Fetch Error:', error);
        res.status(500).json({ error: 'Failed to fetch approval forms' });
    }
});

// Submit Approval Form Data to New Sheet
app.post('/api/approval-forms/submit', express.json(), async (req, res) => {
    console.log('Received form submission request:', req.body.entryEventName);
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });

        const data = req.body;
        
        const values = [[
            new Date().toISOString(),
            data.entryReceivedDate || '',
            data.entryRegNum || '',
            data.entryActivityId || '',
            data.entryEntityType || '',
            data.entryEntityName || '',
            data.entryEventName || '',
            data.entryEventType || '',
            data.entryEventCategory || '',
            data.entryOrganizedBy || '',
            data.entryVenue || '',
            data.entryDateTime || '',
            data.entryTechSkill || '',
            data.entryOtherSkill || '',
            data.entrySdg || '',
            data.entryUgc || '',
            data.entryEventMode || '',
            data.entryOutcome || '',
            data.entryParticipantsCount || '',
            data.entryDescription || '',
            data.entryCoordName || '',
            data.entryCoordEid || '',
            data.entryCoordEmail || '',
            data.entryCoordDesignation || '',
            data.entryCoordContact || '',
            data.entryPartInternal ? 'Yes' : 'No',
            data.entryPartNational ? 'Yes' : 'No',
            data.entryPartInterdept ? 'Yes' : 'No',
            data.entryFundCentral ? 'Yes' : 'No',
            data.entryFundDept ? 'Yes' : 'No',
            data.entryGuestName || '',
            data.entryGuestAffil || '',
            data.entryGuestSubject || '',
            data.entrySection || '',
            data.entryBudgApproved || '',
            data.entryBudgUsed || '',
            data.entryBudgBalance || '',
            data.entryBudgSponsor || '',
            data.entryBudgRequired || ''
        ]];

        const entityType = (data.entryEntityType || '').toLowerCase();
        const destSheet = entityType.includes('department') ? 'Dept Societies' : 'Club';

        await sheets.spreadsheets.values.append({
            spreadsheetId: '1_RE6n6V6yb2DL89HjkAACxgAkigMh1eJEAjGk3NI8Ig',
            range: `'${destSheet}'!A:Z`,
            valueInputOption: 'USER_ENTERED',
            requestBody: { values }
        });

        // 2. Update specific fields in the original sheet
        try {
            const clubSheetId = '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ';
            const sourceSheetName = destSheet === 'Dept Societies' ? 'DEPT SOCIETIES' : 'CLUBS';
            const clubSheetRes = await sheets.spreadsheets.values.get({
                spreadsheetId: clubSheetId,
                range: `${sourceSheetName}!A:Z`
            });
            const clubRows = clubSheetRes.data.values || [];
            
            // Event Name is at index 3 in CLUBS sheet, index 6 in DEPT SOCIETIES
            const eventNameIdx = destSheet === 'Dept Societies' ? 6 : 3;
            const startRow = destSheet === 'Dept Societies' ? 1 : 2;
            const targetEventName = (data.entryEventName || '').trim().toLowerCase();
            let targetRowIdx = -1;
            
            for (let i = startRow; i < clubRows.length; i++) {
                if (clubRows[i][eventNameIdx] && clubRows[i][eventNameIdx].trim().toLowerCase() === targetEventName) {
                    targetRowIdx = i; // 0-based index of the row
                    break;
                }
            }

            if (targetRowIdx !== -1) {
                const guestInfo = data.entryGuestAffil ? `${data.entryGuestName} [${data.entryGuestAffil}]` : (data.entryGuestName || '');
                let updateValues;
                let rangeToUpdate;
                const rowNumber = targetRowIdx + 1; // Convert 0-based index to 1-based row number for A1 notation

                if (destSheet === 'Dept Societies') {
                    const updateValues = [
                        guestInfo,                                 // K: GUEST NAME [AFFILIATION/DESIGNATION]
                        data.entryVenue || '',                     // L: VENUE
                        data.entryBudgUsed || '',                  // M: BUDGET USED
                        data.entryParticipantsCount || '',         // N: PARTICIPANTS
                        data.entrySection || '',                   // O: SECTIONS
                        data.entryReceivedDate || '',              // P: RECEIVED ON
                        'Form Submitted',                          // Q: STATUS OF ACTIVITY/EVENT
                        data.entryCoordName || 'System',           // R: COLLECTED BY
                        data.entryOutcome || '',                   // S: OUTCOME OF ACTIVITY
                        data.entryActivityId || '',                // T: CUIMS ACTIVITY ID
                        data.entryDescription || ''                // U: DESCRIPTION
                    ];
                    await sheets.spreadsheets.values.update({
                        spreadsheetId: clubSheetId,
                        range: `${sourceSheetName}!K${rowNumber}:U${rowNumber}`,
                        valueInputOption: 'USER_ENTERED',
                        requestBody: { values: [updateValues] }
                    });
                } else {
                    // For CLUBS, update I to T contiguously.
                    const updateValues = [
                        data.entryDateTime || '',                  // I: Proposed Date
                        data.entryDescription || '',               // J: Description
                        guestInfo,                                 // K: GUEST NAME [AFFILIATION/DESIGNATION]
                        data.entryVenue || '',                     // L: VENUE
                        data.entryBudgUsed || '',                  // M: BUDGET USED
                        data.entryParticipantsCount || '',         // N: PARTICIPANTS
                        data.entrySection || '',                   // O: SECTIONS
                        data.entryOutcome || '',                   // P: OUTCOME OF ACTIVITY
                        data.entryReceivedDate || '',              // Q: RECEIVED ON
                        'Form Submitted',                          // R: STATUS OF ACTIVITY/EVENT
                        data.entryCoordName || 'System',           // S: COLLECTED BY
                        data.entryActivityId || ''                 // T: CUIMS ACTIVITY ID
                    ];
                    await sheets.spreadsheets.values.update({
                        spreadsheetId: clubSheetId,
                        range: `${sourceSheetName}!I${rowNumber}:T${rowNumber}`,
                        valueInputOption: 'USER_ENTERED',
                        requestBody: { values: [updateValues] }
                    });
                }
            }
        } catch (updateError) {
            console.error('Failed to update specific fields:', updateError);
            // Non-fatal error, continue
        }

        res.json({ success: true, message: 'Response submitted successfully!' });
    } catch (error) {
        console.error('Approval Form Submit Error:', error);
        res.status(500).json({ success: false, error: 'Failed to submit form data' });
    }
});
// POST: Update Event Status in Master Tracker
app.post('/api/update-master-status', async (req, res) => {
    try {
        const { eventName, entityName, newStatus } = req.body;
        if (!eventName || !newStatus) {
            return res.status(400).json({ error: 'Missing eventName or newStatus' });
        }

        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const masterId = '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ';

        let updated = false;
        for (const sheet of ['CLUBS', 'DEPT SOCIETIES']) {
            const sheetRes = await sheets.spreadsheets.values.get({
                spreadsheetId: masterId,
                range: `${sheet}!A:Z`
            });
            const rows = sheetRes.data.values;
            if (!rows || rows.length < 2) continue;

            const headerRowIdx = sheet === 'CLUBS' ? 1 : 0;
            const headers = rows[headerRowIdx];
            
            let eventNameIdx = headers.findIndex(h => h && h.trim().toLowerCase() === 'event name');
            let statusIdx = headers.findIndex(h => h && (h.trim().toLowerCase() === 'status' || h.trim().toLowerCase() === 'status of activity/event'));

            if (eventNameIdx === -1 || statusIdx === -1) {
                console.log(`Skipping sheet ${sheet}: Missing columns. EventNameIdx: ${eventNameIdx}, StatusIdx: ${statusIdx}`);
                continue;
            }

            const targetEventName = eventName.trim().toLowerCase();
            const startRow = headerRowIdx + 1;
            
            for (let i = startRow; i < rows.length; i++) {
                if (rows[i] && rows[i][eventNameIdx] && rows[i][eventNameIdx].trim().toLowerCase() === targetEventName) {
                    const rowNumber = i + 1; 
                    
                    // Column letter calculation (A, B, C... AA, AB)
                    let colLetter = '';
                    let temp = statusIdx;
                    while (temp >= 0) {
                        colLetter = String.fromCharCode(65 + (temp % 26)) + colLetter;
                        temp = Math.floor(temp / 26) - 1;
                    }
                    
                    await sheets.spreadsheets.values.update({
                        spreadsheetId: masterId,
                        range: `${sheet}!${colLetter}${rowNumber}`,
                        valueInputOption: 'USER_ENTERED',
                        requestBody: { values: [[newStatus]] }
                    });
                    
                    updated = true;
                    break;
                }
            }
            if (updated) break;
        }

        if (updated) {
            res.json({ success: true, message: 'Status updated successfully' });
        } else {
            res.status(404).json({ success: false, error: 'Event not found in master sheets' });
        }
    } catch (error) {
        console.error('Update Master Status Error:', error);
        res.status(500).json({ error: 'Failed to update status' });
    }
});

// POST: Submit Event Publication
app.post('/api/event-publication', (req, res) => {
    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READWRITE, (err) => {
        if (err) {
            console.error('Error connecting to database:', err);
            return res.status(500).json({ error: 'Database connection failed' });
        }
    });

    const { login_id, club_name, event_name, event_description, event_date, event_time, venue, registration_link, poster_base64 } = req.body;
    
    if (!login_id || !event_name || !event_date) {
        return res.status(400).json({ error: 'Missing required fields' });
    }

    const query = `
        INSERT INTO EventPublications (login_id, club_name, event_name, event_description, event_date, event_time, venue, registration_link, poster_base64)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(query, [login_id, club_name, event_name, event_description, event_date, event_time, venue, registration_link, poster_base64], function(err) {
        db.close();
        if (err) {
            console.error('Error inserting event publication:', err);
            return res.status(500).json({ error: 'Failed to submit event publication' });
        }
        res.json({ success: true, message: 'Event publication submitted successfully', id: this.lastID });
    });
});

// GET: Fetch Event Publications for a club
app.get('/api/event-publication/:login_id', (req, res) => {
    const dbPath = path.resolve(__dirname, '../../live-intranet/live-intranet-35/clubs.sqlite3');
    const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
        if (err) {
            console.error('Error connecting to database:', err);
            return res.status(500).json({ error: 'Database connection failed' });
        }
    });

    const { login_id } = req.params;

    const query = `SELECT * FROM EventPublications WHERE login_id = ? ORDER BY created_at DESC`;
    
    db.all(query, [login_id], (err, rows) => {
        db.close();
        if (err) {
            console.error('Error fetching event publications:', err);
            return res.status(500).json({ error: 'Failed to fetch event publications' });
        }
        res.json({ success: true, data: rows });
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 Google Sheets integration initialized.`);
});
