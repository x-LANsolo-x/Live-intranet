const { google } = require('googleapis');
const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

async function main() {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });
    const res = await sheets.spreadsheets.get({
        spreadsheetId: '1xcO6FLizc9TGLd2_ZckxTuInqrAPKyNQkjtJV8E-rpU'
    });
    console.log(JSON.stringify(res.data.sheets.map(s => s.properties.title)));
}
main();
