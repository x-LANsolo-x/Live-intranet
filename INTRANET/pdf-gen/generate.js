const puppeteer = require('puppeteer-core');
const fs = require('fs');

(async () => {
    try {
        const browser = await puppeteer.launch({
            executablePath: '/usr/bin/chromium',
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox']
        });
        const page = await browser.newPage();

        const downloadPath = '/home/nocturn/OAA/INTRANET';
        const client = await page.target().createCDPSession();
        await client.send('Page.setDownloadBehavior', {
            behavior: 'allow',
            downloadPath: downloadPath,
        });

        console.log('Navigating to secretary dashboard...');
        await page.goto('http://localhost:8000/secretary-dashboard.html', { waitUntil: 'networkidle0' });

        console.log('Clicking Download Blank Form via JS...');
        await page.evaluate(() => document.getElementById('generateBlankFormBtn').click());

        console.log('Waiting for modal...');
        await page.waitForSelector('#approvalFormModal.active');

        console.log('Clicking Generate PDF via JS...');
        await page.evaluate(() => document.getElementById('generatePdfBtn').click());

        console.log('Waiting for download to complete (15s max)...');
        let found = false;
        for (let i = 0; i < 15; i++) {
            await new Promise(r => setTimeout(r, 1000));
            const files = fs.readdirSync(downloadPath);
            const pdfFile = files.find(f => f.startsWith('Event_Approval_Form') && f.endsWith('.pdf'));
            const crdownload = files.find(f => f.startsWith('Event_Approval_Form') && f.endsWith('.crdownload'));
            if (pdfFile && !crdownload) {
                console.log('Download completed:', pdfFile);
                found = true;
                break;
            }
        }

        if (!found) {
            console.log('Download did not complete in 15 seconds.');
        }

        await browser.close();
        console.log('Done.');
    } catch (e) {
        console.error('Error:', e);
        process.exit(1);
    }
})();
