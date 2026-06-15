const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    page.on('pageerror', error => {
        console.log('PAGE ERROR:', error.message);
    });
    page.on('console', msg => {
        if (msg.type() === 'error') {
            console.log('CONSOLE ERROR:', msg.text());
        }
    });
    page.on('response', response => {
        if (!response.ok()) {
            console.log('RESPONSE ERROR:', response.status(), response.url());
        }
    });

    await page.goto('http://localhost:1234', { waitUntil: 'networkidle0' });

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
    let clicked = false;
    for (let btn of buttons) {
        const text = await page.evaluate(el => el.textContent, btn);
        if (text.includes('Approval Form')) {
            await btn.click();
            clicked = true;
            console.log('Clicked Approval Form');
            break;
        }
    }
    
    if (!clicked) {
        console.log('Approval Form button not found');
    }
    
    // Wait a bit to catch errors
    await new Promise(r => setTimeout(r, 2000));
    
    await browser.close();
})();
