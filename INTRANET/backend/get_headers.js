const { google } = require('googleapis');
const dotenv = require('dotenv');

dotenv.config({ path: '/home/nocturn/OAA/INTRANET/backend/.env' });

async function getHeaders() {
    const auth = new google.auth.GoogleAuth({
        keyFile: '/home/nocturn/OAA/INTRANET/backend/credentials.json',
        scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });

    try {
        const oldRes = await sheets.spreadsheets.values.get({
            spreadsheetId: process.env.CALENDAR_SPREADSHEET_ID,
            range: 'Sheet1!A1:Z3',
        });
        console.log("OLD SHEET HEADERS:");
        console.log(oldRes.data.values[1]);
        
        const newResDept = await sheets.spreadsheets.values.get({
            spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ',
            range: 'DEPT SOCIETIES!A1:Z3',
        });
        console.log("NEW SHEET (DEPT SOCIETIES) HEADERS:");
        console.log(newResDept.data.values[0]);

        const newResClub = await sheets.spreadsheets.values.get({
            spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ',
            range: 'CLUBS!A1:Z3',
        });
        console.log("NEW SHEET (CLUBS) HEADERS:");
        console.log(newResClub.data.values[1]);

    } catch (e) {
        console.error(e);
    }
}

getHeaders();
