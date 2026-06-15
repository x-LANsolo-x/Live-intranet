require('dotenv').config();
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

async function getAuthSheetInfo() {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const spreadsheetId = process.env.SPREADSHEET_ID;

        const sheetNames = ['Admin', 'CFC', 'Secretaries', 'General'];
        
        for (const sheet of sheetNames) {
            const response = await sheets.spreadsheets.values.get({
                spreadsheetId,
                range: `${sheet}!A1:E3`,
            });
            console.log(`\nSheet: ${sheet}`);
            console.log(response.data.values);
        }
    } catch (error) {
        console.error("Error fetching auth sheet:", error.message);
    }
}

getAuthSheetInfo();
