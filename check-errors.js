import puppeteer from 'puppeteer';
import fs from 'fs';

const logs = [];
const log = (msg) => {
  logs.push(msg);
  console.log(msg);
};
(async () => {
  const browser = await puppeteer.launch({ headless: "new", args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  
  page.on('console', msg => {
    if (msg.type() === 'error') {
      log('PAGE ERROR: ' + msg.text());
    }
  });

  page.on('pageerror', error => {
    log('UNCAUGHT EXCEPTION: ' + error.message);
  });

  page.on('requestfailed', request => {
    log('REQUEST FAILED: ' + request.url() + ' ' + (request.failure() ? request.failure().errorText : ''));
  });

  try {
    await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2', timeout: 15000 });
    console.log('Page loaded successfully');
    
    // Check if ErrorBoundary rendered
    const errorText = await page.evaluate(() => {
      const el = document.querySelector('pre');
      return el ? el.innerText : null;
    });
    
    if (errorText) {
      log('ErrorBoundary caught: ' + errorText);
    } else {
      log('ErrorBoundary NOT visible. No <pre> found.');
    }
  } catch (e) {
    log('Puppeteer navigation error: ' + e.message);
  } finally {
    fs.writeFileSync('pup-errors.txt', logs.join('\n'));
    await browser.close();
  }
})();
