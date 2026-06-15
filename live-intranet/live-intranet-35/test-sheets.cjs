require('dotenv').config({ path: '/home/nocturn/OAA/INTRANET/backend/.env' });
const { google } = require('googleapis');
const auth = new google.auth.GoogleAuth({
    keyFile: '/home/nocturn/OAA/INTRANET/backend/credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

async function main() {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });

    // Old sheet
    const oldRes = await sheets.spreadsheets.values.get({
        spreadsheetId: process.env.CALENDAR_SPREADSHEET_ID,
        range: 'Sheet1!A:Z',
    });
    
    console.log("OLD SHEET headers:", oldRes.data.values[1]);
    console.log("OLD SHEET row 1:", oldRes.data.values[2]);

    // New sheet
    const newRes = await sheets.spreadsheets.values.get({
        spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ',
        range: 'CLUB!A:Z',
    });

    // We don't know the header row in the new sheet, so let's log the first 4 rows
    console.log("NEW SHEET R0:", newRes.data.values[0]);
    console.log("NEW SHEET R1:", newRes.data.values[1]);
    console.log("NEW SHEET R2:", newRes.data.values[2]);
    console.log("NEW SHEET R3:", newRes.data.values[3]);
}

main().catch(console.error);
