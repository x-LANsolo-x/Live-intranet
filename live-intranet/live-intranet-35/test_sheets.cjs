const { google } = require('/home/nocturn/OAA/INTRANET/backend/node_modules/googleapis');
const auth = new google.auth.GoogleAuth({ keyFile: '/home/nocturn/OAA/INTRANET/backend/credentials.json', scopes: ['https://www.googleapis.com/auth/spreadsheets'] });
auth.getClient().then(client => {
    const sheets = google.sheets({ version: 'v4', auth: client });
    sheets.spreadsheets.values.get({ spreadsheetId: '1FYfZH967DNvITrjE_entuSmJarJvfAYJSsnxvpWqGyQ', range: 'CLUBS!A1:Z3' }).then(res => {
        console.log(JSON.stringify(res.data.values, null, 2));
    });
});
