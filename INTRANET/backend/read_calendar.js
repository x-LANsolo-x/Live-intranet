require('dotenv').config();
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

async function getSheetInfo() {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const spreadsheetId = '1xcO6FLizc9TGLd2_ZckxTuInqrAPKyNQkjtJV8E-rpU';

        // Get sheet names
        const metadata = await sheets.spreadsheets.get({ spreadsheetId });
        const sheetName = metadata.data.sheets[0].properties.title;
        console.log(`First Sheet Name: ${sheetName}`);

        // Get first few rows
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: `${sheetName}!A1:Z5`,
        });

        console.log("Sheet Headers & Data:");
        console.log(response.data.values);
    } catch (error) {
        console.error("Error fetching sheet:", error.message);
    }
}

getSheetInfo();
