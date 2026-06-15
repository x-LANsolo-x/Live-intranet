const { google } = require('googleapis');
const path = require('path');
const auth = new google.auth.GoogleAuth({
    keyFile: path.join(__dirname, 'credentials.json'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

async function run() {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });
    const res = await sheets.spreadsheets.get({
        spreadsheetId: '1_RE6n6V6yb2DL89HjkAACxgAkigMh1eJEAjGk3NI8Ig'
    });
    console.log(res.data.sheets.map(s => s.properties.title));
}
run().catch(console.error);
