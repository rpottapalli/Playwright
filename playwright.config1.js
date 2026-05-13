
import { defineConfig, devices } from '@playwright/test';
import { permission } from 'node:process';

// timeout is given in action level and assertion level and we can give reporter as html .

const config=({

  testDir: './tests',
  timeout : 30*1000,
  expect :{
      timeout :30*1000,
  },

  reporter : 'html',
 projects :[
  {
    name : 'safari',
    use: {
   
    browserName : 'webkit',
    headless :false,
    screenshot : 'on',
    trace : 'on',
   

  },
  name : 'Chrome',
  use: {
   
    browserName : 'chromium',
    retries : 1,
    headless :false,
    screenshot : 'on',
    trace : 'on',
    viewport: { width: 750, height: 768 },
   //  ...devices['Galaxy S III'],
     ignorehttpsErrors : true,
    // permissions:['geoLocation'],
     video :'retain-on-failure',


  },
  }
 ]




});


module.exports = config;