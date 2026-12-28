import {defineConfig} from '@playwright/test'
import {mkdirSync} from 'node:fs'
import {resolve} from 'node:path'
const home=resolve('.cache/qa-tmp/browser-home')
if(process.platform==='darwin')mkdirSync(home+'/Library/Application Support/Firefox/Profiles',{recursive:true})
const firefoxLaunch=process.platform==='darwin'?{env:{...process.env,HOME:home,CFFIXED_USER_HOME:home} as Record<string,string>}:{}
const baseURL=process.env.MM_TEST_URL??'http://127.0.0.1:5275'
export default defineConfig({
  testDir:'tests/browser',timeout:50000,workers:2,fullyParallel:false,
  reporter:'list',outputDir:'.cache/results',
  expect:{timeout:9000},
  use:{baseURL,actionTimeout:9000,trace:'off',screenshot:'off',video:'off'},
  projects:[
    {name:'chromium',use:{browserName:'chromium',launchOptions:{args:['--enable-unsafe-swiftshader']}}},
    {name:'webkit',use:{browserName:'webkit'}},
    {name:'firefox',use:{browserName:'firefox',launchOptions:firefoxLaunch}}
  ],
  webServer:process.env.MM_TEST_URL?undefined:{command:'npm run preview -- --port 5275 --strictPort',url:baseURL,reuseExistingServer:false,timeout:30000}
})
