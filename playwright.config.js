
import { defineConfig, devices } from '@playwright/test';

// timeout is given in action level and assertion level and we can give reporter as html .

const config=({

  testDir: './tests',
  timeout : 30*1000,
  workers :3,
  expect :{
      timeout :30*1000,
  },

  reporter : 'html',
  retries : 1,

use: {
   
    browserName : 'chromium',
    headless :false,
    screenshot : 'on',
    trace : 'on',
   

  },


});


module.exports = config;