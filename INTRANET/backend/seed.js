require('dotenv').config();
const { google } = require('googleapis');

const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

async function seedData() {
    try {
        const client = await auth.getClient();
        const sheets = google.sheets({ version: 'v4', auth: client });
        const spreadsheetId = process.env.SPREADSHEET_ID;

        const testData = [
            { sheet: 'Secretaries', data: ['Test Secretary', 'sec@cu.in', 'sec', 'Secretaries'] },
            { sheet: 'CFC', data: ['Test Faculty', 'cfc@cu.in', 'cfc', 'CFC'] },
            { sheet: 'Admin', data: ['Super Admin', 'admin@cu.in', 'admin', 'Admin'] }
        ];

        for (const item of testData) {
            await sheets.spreadsheets.values.append({
                spreadsheetId,
                range: `${item.sheet}!A:D`,
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [item.data]
                }
            });
            console.log(`✅ Added test user to ${item.sheet}`);
        }
        console.log("All test data seeded successfully!");
    } catch (error) {
        console.error("Error seeding data:", error.message);
    }
}

seedData();
