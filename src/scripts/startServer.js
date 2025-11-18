import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch({headless: false});
  const page = await browser.newPage();
  
  // Go to login page
  await page.goto('https://aternos.org/go/', {waitUntil: 'networkidle2'});

  try {
    // Replace these with your actual credentials
    const USERNAME = 'SkyNights_SMP';
    const PASSWORD = 'zayn_simon_shams_are_bade_sahab_69420';

    // Find and fill the username field
    await page.waitForSelector('input[type="text"], input[name*="user"], input[name*="email"]', {timeout: 5000});
    const usernameField = await page.$('input[type="text"], input[name*="user"], input[name*="email"]');
    if (usernameField) {
      await usernameField.type(USERNAME);
      console.log('Username entered');
    }

    // Find and fill the password field
    const passwordField = await page.$('input[type="password"]');
    if (passwordField) {
      await passwordField.type(PASSWORD);
      console.log('Password entered');
      await new Promise(resolve => setTimeout(resolve, 2000));
      console.log('Waited 2 seconds');
    }

    // Find and click the login button
    const loginButton = await page.$('button[title="Login"].login-button');
    if (loginButton) {
      await loginButton.click();
      console.log('Login button clicked');
      
      // Wait for navigation after login
      await page.waitForNavigation({waitUntil: 'networkidle2'}).catch(() => null);
      console.log('Logged in successfully!');
     
    // Wait a bit more for the page to fully load
    await new Promise(resolve => setTimeout(resolve, 3000));
    } else {
      console.log('Login button not found');
    }
  } catch (error) {
    console.error('Error during login:', error);
  }

  // Navigate to server page
    console.log('Current URL before navigation:', page.url());
  try {
    await page.goto('https://aternos.org/server/', {waitUntil: 'networkidle2'});
    console.log('Navigated to server page');
      console.log('Current URL after navigation:', page.url());
    
    // Wait for the start button
    await page.waitForSelector('#start', {timeout: 5000}).catch(() => null);
    
    // Click the start button
    const startButton = await page.$('#start');
    if (startButton) {
      await startButton.click();
      console.log('Server started!');
      await page.waitForNavigation({waitUntil: 'networkidle2'}).catch(() => null);
    } else {
      console.log('Start button not found');
    }
  } catch (error) {
    console.error('Error starting server:', error);
  }

  // Keep browser open for a bit to see results
  await new Promise(resolve => setTimeout(resolve, 3000));
  await browser.close();
})();

