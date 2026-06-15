const { google } = require('googleapis');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: '/home/nocturn/OAA/INTRANET/backend/.env' });

async function checkClubsSheet() {
    const auth = new google.auth.GoogleAuth({
        keyFile: '/home/nocturn/OAA/INTRANET/backend/credentials.json',
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });

    try {
        const spreadsheetId = process.env.CLUB_DETAILS_SPREADSHEET_ID;
        console.log(`Checking spreadsheet ID: ${spreadsheetId}`);
        
        // First get sheet names
        const res = await sheets.spreadsheets.get({ spreadsheetId });
        const sheetName = res.data.sheets[0].properties.title;
        console.log(`Using sheet: ${sheetName}`);
        
        const dataRes = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: `${sheetName}!A1:Z5`,
        });
        
        console.log(JSON.stringify(dataRes.data.values, null, 2));
    } catch (e) {
        console.error(e);
    }
}

checkClubsSheet();
