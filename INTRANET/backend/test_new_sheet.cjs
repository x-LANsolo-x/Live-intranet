const { google } = require('googleapis');
const auth = new google.auth.GoogleAuth({
    keyFile: 'credentials.json',
    scopes: ['https://www.googleapis.com/auth/spreadsheets']
});

async function main() {
    const client = await auth.getClient();
    const sheets = google.sheets({ version: 'v4', auth: client });
    const res = await sheets.spreadsheets.get({
        spreadsheetId: '1UkeJL4ScT3ay9sfIFjCDjYd91RIKMter1YCbi3wVo-4'
    });
    const sheetTitle = res.data.sheets.find(s => s.properties.sheetId === 0)?.properties.title;
    console.log("Sheet with gid=0 is:", sheetTitle);
}
main();
