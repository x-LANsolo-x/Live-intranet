const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch({
        args: ['--no-sandbox']
    });
    const page = await browser.newPage();
    
    await page.goto('http://localhost:1234/dashboard', { waitUntil: 'networkidle0' });
    
    // Set localStorage and reload to bypass login
    await page.evaluate(() => {
        localStorage.setItem('user', JSON.stringify({
            role_name: 'Department',
            department_name: 'BIO-TECHNOLOGY',
            dept_id: 'CU2026/DEPT/101'
        }));
    });
    
    await page.goto('http://localhost:1234/dashboard', { waitUntil: 'networkidle0' });
    
    // Wait for the table to load events and specifically for the Approval Form button
    await page.waitForFunction(() => {
        return Array.from(document.querySelectorAll('button')).some(b => b.textContent.includes('Approval Form'));
    }, { timeout: 10000 });
    
    // Click the "Approval Form" button
    const buttons = await page.$$('button');
    for (let btn of buttons) {
        const text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Approval Form')) {
            await btn.click();
            console.log('Clicked Approval Form');
            break;
        }
    }

    // Wait for the modal to open
    await page.waitForSelector('input[name="entryBudgApproved"]', { timeout: 5000 });
    
    // Check if input is readonly
    const isReadOnly = await page.$eval('input[name="entryBudgApproved"]', el => el.readOnly);
    console.log("Is entryBudgApproved readonly in actual browser?", isReadOnly);

    // Try typing
    await page.type('input[name="entryBudgApproved"]', '50000');
    
    const value = await page.$eval('input[name="entryBudgApproved"]', el => el.value);
    console.log("Value after typing:", value);

    const balanceValue = await page.$eval('input[name="entryBudgBalance"]', el => el.value);
    console.log("Balance after typing:", balanceValue);

    await browser.close();
})();
