require('dotenv').config();
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
});

async function getCalendarInfo() {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const spreadsheetId = process.env.CALENDAR_SPREADSHEET_ID;

        const response = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: `Sheet1!A:Z`,
        });
        
        const sheetResponse = await sheets.spreadsheets.get({
            spreadsheetId
        });
        console.log("Tabs:", sheetResponse.data.sheets.map(s => s.properties.title));
        
        const rows = response.data.values;
        if (!rows || rows.length < 3) return console.log('Not enough rows.');
        
        console.log("Row 0:", rows[0]);
        const headers = rows[1]; // Index 1 is headers
        console.log("Headers:", headers);
        const clubNameIndex = headers.findIndex(h => h.trim() === 'Club Name');
        
        console.log(`Club Name column index: ${clubNameIndex}`);
        
        const clubs = new Set();
        for (let i = 2; i < rows.length; i++) {
            if (rows[i][clubNameIndex]) {
                clubs.add(rows[i][clubNameIndex].trim());
            }
        }
        
        console.log('Clubs found in events sheet:');
        console.log(Array.from(clubs));

    } catch (error) {
        console.error("Error fetching sheet:", error.message);
    }
}

getCalendarInfo();
