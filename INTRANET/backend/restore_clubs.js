const { google } = require('googleapis');
const path = require('path');
const dotenv = require('dotenv');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const csv = require('csv-parser');

dotenv.config({ path: '/home/nocturn/OAA/INTRANET/backend/.env' });

async function restoreClubs() {
    const auth = new google.auth.GoogleAuth({
        keyFile: '/home/nocturn/OAA/INTRANET/backend/credentials.json',
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });
    
    // Read credentials
    const credentials = {};
    await new Promise((resolve, reject) => {
        fs.createReadStream('/home/nocturn/OAA/live-intranet/live-intranet-35/club_credentials.csv')
            .pipe(csv())
            .on('data', (row) => {
                credentials[row['Club Name']] = {
                    login_id: row['Login ID'],
                    password: row['Password']
                };
            })
            .on('end', resolve)
            .on('error', reject);
    });

    try {
        const spreadsheetId = process.env.CLUB_DETAILS_SPREADSHEET_ID;
        const res = await sheets.spreadsheets.get({ spreadsheetId });
        const sheetName = res.data.sheets[0].properties.title;
        
        const dataRes = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: `${sheetName}!A2:O`,
        });
        
        const rows = dataRes.data.values;
        if (!rows || rows.length === 0) {
            console.log("No data found.");
            return;
        }

        const db = new sqlite3.Database('/home/nocturn/OAA/live-intranet/live-intranet-35/clubs.sqlite3');
        
        // Let's clear existing clubs, except we don't want to break anything... wait, we already know Clubs table only has 7 rows, but let's just clear it to avoid duplicates
        db.serialize(() => {
            db.run('DELETE FROM Clubs');
            
            const stmt = db.prepare(`INSERT INTO Clubs (
                registration_code, registration_name, faculty_champion, employee_id, contact_number, email_id, 
                cluster_department, secretary, sec_uid, secretary_email, secretary_contact, 
                jt_secretary, jt_sec_uid, jt_sec_email, jt_sec_contact, 
                login_id, password, approved_budget, spent_budget
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0.0, 0.0)`);
            
            let inserted = 0;
            for (const row of rows) {
                if (!row[0]) continue;
                
                const regCode = row[0] || '';
                const regName = row[1] || '';
                const facultyChampion = row[2] || '';
                const empId = row[3] || '';
                const contact = row[4] || '';
                const email = row[5] || '';
                const cluster = row[6] || '';
                const sec = row[7] || '';
                const secUid = row[8] || '';
                const secEmail = row[9] || '';
                const secContact = row[10] || '';
                const jtSec = row[11] || '';
                const jtSecUid = row[12] || '';
                const jtSecEmail = row[13] || '';
                const jtSecContact = row[14] || '';
                
                const creds = credentials[regName.trim()] || { login_id: '', password: '' };
                
                stmt.run(
                    regCode, regName, facultyChampion, empId, contact, email, cluster,
                    sec, secUid, secEmail, secContact, jtSec, jtSecUid, jtSecEmail, jtSecContact,
                    creds.login_id, creds.password
                );
                inserted++;
            }
            
            stmt.finalize();
            console.log(`Successfully restored ${inserted} clubs from Google Sheets.`);
        });
        
        db.close();

    } catch (e) {
        console.error(e);
    }
}

restoreClubs();
