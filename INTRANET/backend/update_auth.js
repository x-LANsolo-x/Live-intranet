require('dotenv').config();
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

async function updateAuthSheet() {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const spreadsheetId = process.env.SPREADSHEET_ID;

        // Add 'Club Name' column header and 'Cysecsphere' to Row 2 for CFC and Secretaries
        for (const sheet of ['CFC', 'Secretaries']) {
            await sheets.spreadsheets.values.update({
                spreadsheetId,
                range: `${sheet}!E1:E2`,
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [
                        ['Club Name'],
                        ['Cysecsphere']
                    ]
                }
            });
            console.log(`Updated ${sheet} with Club Name.`);
        }
        
        // Also add a test event for Cysecsphere in the Calendar Sheet
        const calSheetId = process.env.CALENDAR_SPREADSHEET_ID;
        await sheets.spreadsheets.values.append({
            spreadsheetId: calSheetId,
            range: 'Sheet1!A:Z',
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [
                    ['99', 'Cysecsphere', 'CSE', 'Cyber Security Awareness Month', 'Regular', 'Annually', 'Level 1', 'A month long awareness drive for safe internet practices.', 'Oct 2026', 'Department', '10000', 'Campus', 'USP', 'N/A', '100', '0', 'None', 'Awareness', 'link']
                ]
            }
        });
        console.log(`Added test event for Cysecsphere to Calendar sheet.`);

    } catch (error) {
        console.error("Error updating sheet:", error.message);
    }
}

updateAuthSheet();
