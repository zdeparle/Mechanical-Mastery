/**
 * Verify a protected deployment in two isolated browsers. No saved browser
 * profile or authentication data is used. Pass the Vercel share URL over
 * standard input only. The optional account check uses one disposable
 * workspace and deletes it before the test exits.
 */
import {createInterface} from 'node:readline'
import {randomUUID} from 'node:crypto'
import {mkdir} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {chromium} from '@playwright/test'

const local=process.argv.includes('--local')
const allowed=local?'http://127.0.0.1:5285':'https://mechanical-mastery-git-rebuild-785528-zachary-deparles-projects.vercel.app'
const check=process.argv.includes('--account')
const screenshots=process.env.MM_SHOTS
const sha=process.env.MM_EXPECTED
async function access(){
  if(local)return allowed
  const io=createInterface({input:process.stdin,terminal:false})
  console.log('Waiting for preview access')
  const link=await new Promise(ok=>io.once('line',line=>ok(line.trim())))
  io.close()
  process.stdin.pause()
  return link
}
const link=await access()
if(new URL(link).origin!==allowed)throw Error('Unexpected preview address')
const handle='preview_'+randomUUID().slice(0,16)
const password=randomUUID()+randomUUID()
const browser=await chromium.launch({args:['--enable-unsafe-swiftshader']})
let server
const accounts=[]
const events=[]
let stage='access',created=false,deleted=false
const btn=(p,n)=>p.getByRole('button',{name:n,exact:true}).first()
async function page(){
  const ctx=await browser.newContext({baseURL:allowed,viewport:{width:1440,height:960},reducedMotion:'reduce',serviceWorkers:'allow'})
  const p=await ctx.newPage()
  p.setDefaultTimeout(16000)
  p.on('pageerror',()=>events.push('page error'))
  p.on('response',r=>{
    if(new URL(r.url()).pathname==='/api/workspace')events.push(r.request().method()+' '+r.status())
  })
  const entry=await ctx.request.get(link,{maxRedirects:5,failOnStatusCode:false})
  if(!entry.ok()||new URL(entry.url()).origin!==allowed)throw Error('access')
  await p.goto('/status')
  await p.getByText('480 / 480',{exact:true}).waitFor()
  if(sha&&!await p.locator('main').innerText().then(t=>t.includes(sha.slice(0,8))))throw Error('different revision')
  accounts.push(p)
  return p
}
async function api(p,body){
  return await p.evaluate(async body=>{
    const r=await fetch('/api/workspace',{method:body?'POST':'GET',cache:'no-store',credentials:'same-origin',
      ...(body?{headers:{'X-Workshop-Request':'1','Content-Type':'application/json'},body:JSON.stringify(body)}:{})})
    const data=await r.json().catch(()=>({}))
    return {ok:r.ok,status:r.status,code:data.code==='unavailable'?'unavailable':'',mode:data.mode,user:data.user?.id,
      match:data.user?.handle,private:r.headers.get('cache-control')?.includes('no-store')}
  },body)
}
async function identity(p,create=false){
  await p.goto('/account')
  if(create)await btn(p,'Create').click()
  await p.getByLabel('Username',{exact:true}).fill(handle)
  await p.getByLabel('Password',{exact:true}).fill(password)
  const response=p.waitForResponse(r=>new URL(r.url()).pathname==='/api/workspace'&&r.request().method()==='POST')
  await p.getByRole('form').getByRole('button',{name:create?'Create account':'Sign in',exact:true}).click()
  const result=await response
  if(!result.ok())throw Error('identity')
  if(create){
    created=true
    await btn(p,'I’ve saved it').click()
  }
  await p.getByText('Up to date',{exact:true}).waitFor()
}
async function checkArticle(){
  const context=await browser.newContext({baseURL:allowed,viewport:{width:360,height:800},javaScriptEnabled:false})
  try{
    const gate=await context.request.get(link,{failOnStatusCode:false})
    if(!gate.ok()||new URL(gate.url()).origin!==allowed)throw Error('access')
    const p=await context.newPage()
    p.setDefaultTimeout(13000)
    const r=await p.goto('/lesson/07-01/text')
    const article=p.locator('main article.reading')
    if(r?.status()!==200||await article.locator('math').count()!==1)throw Error('article')
    for(const title of ['Input values for each trial','Extra practice','Show solution']){
      const summary=article.locator('summary').filter({hasText:title}).first()
      await summary.focus()
      await summary.press('Enter')
      if(await summary.locator('..').getAttribute('open')===null)throw Error('disclosure')
    }
    const another=article.locator('details[data-reveal="comparison"]')
    await another.locator('#case').press('Enter')
    await another.locator('[data-reveal="comparison-why"] summary').press('Enter')
    await another.locator('[data-reveal="comparison-why"] p strong').waitFor()
    console.log('Opened the printer lesson, second case and solution without JavaScript')
    await p.goto('/courses/computing/01')
    const staticWeek=p.locator('.static-course')
    await staticWeek.locator('.program summary').first().press('Enter')
    if(await staticWeek.locator('.program samp').first().textContent()!=='3.519')throw Error('static program')
    await staticWeek.locator('#assignment > details > summary').press('Enter')
    await staticWeek.locator('#assignment .program summary').press('Enter')
    if(await staticWeek.locator('#assignment .program samp').textContent()!=='2.513 2.953 m/s')throw Error('static assignment program')
    await staticWeek.locator('#assignment details p').first().waitFor()
    await p.goto('/courses/calc2/lab-01')
    await staticWeek.locator('summary').filter({hasText:'Open the model'}).press('Enter')
    await staticWeek.locator('#record table').waitFor()
    if(await staticWeek.locator('#record tbody tr').count()!==7)throw Error('static observations')
    if(await staticWeek.locator('#record .lab-missing').count()!==3)throw Error('static comparison')
    await staticWeek.locator('summary').filter({hasText:'Reveal Final energy counts'}).press('Enter')
    const report=staticWeek.getByText('Review my reasoning',{exact:true})
    await report.press('Enter')
    await report.locator('..').locator('p').first().waitFor()
    await p.goto('/courses/calc2/case-07')
    await staticWeek.locator('#transfer > details > summary').press('Enter')
    await staticWeek.locator('#transfer > details').getByText(/55.5003/).waitFor()
    console.log('Read the Python week, an assignment, an investigation and a two-part problem without JavaScript')
  }finally{await context.close()}
}
async function valve(p,photo=false){
  await p.goto('/challenge/10-04#one-change')
  const area=p.locator('details').filter({has:p.locator('#one-change')}).first()
  await area.getByLabel('How many marked settings').selectOption('none')
  await btn(area,'Check the marks').click()
  await area.getByText('0 of 21 marks pass',{exact:true}).waitFor()
  await btn(area,'25%').click()
  await area.getByText(/25% · Needs revision/).waitFor()
  await area.getByRole('textbox',{name:/Test Bypass/}).fill('22')
  await area.getByText('22% · Meets the brief',{exact:true}).waitFor()
  await area.getByText(/6.0421 L\/min/).waitFor()
  if(photo){
    await area.locator('#one-change').evaluate(h=>{h.focus();h.scrollIntoView({block:'start'})})
    await capture(p,'valve')
  }
  await btn(area,'Load this setup on the machine').click()
  await p.locator('select[name="design-choice"]').selectOption('a')
  await p.locator('input[name="design-number"]').fill('−31.84 mm')
  await p.locator('select[name="design-probe"]').selectOption('c')
  await btn(p,'Test & save design').click()
  await p.getByText('Evidence checks · 3/3',{exact:true}).waitFor()
  const path=await p.getByRole('link',{name:'Replay this submission'}).getAttribute('href')
  if(!path?.startsWith('/challenge/10-04?design='))throw Error('missing review')
  return path
}
async function compareRail(p){
  await p.goto('/today#experiment-06-03')
  const selector=p.getByRole('combobox',{name:'Choose an experiment'})
  if(await selector.inputValue()!=='06-03')throw Error('requested experiment')
  await btn(p,'5 minutes').click()
  await btn(p,'Start this session').click()
  await p.getByRole('radio',{name:'No. The sag falls to about 0.78 mm.',exact:true}).check()
  await btn(p,'Run the first case').click()
  const readings=p.getByRole('table',{name:'Compare recorded trials'})
  await readings.getByText('3.125 mm',{exact:true}).waitFor()
  if(await readings.getByText('0.195 mm',{exact:true}).count())throw Error('early result')
  await p.getByRole('group',{name:'Choose a case'}).getByRole('button').nth(1).click()
  await readings.getByText('0.195 mm',{exact:true}).waitFor()
  await btn(p,'Compare with my prediction').click()
  await p.getByRole('heading',{name:'Yes. The sag falls to about 0.20 mm.'}).waitFor()
  const url=new URL(p.url())
  return url.pathname+url.search
}
async function capture(p,slug){
  if(!screenshots)return
  await mkdir(screenshots,{recursive:true})
  await p.evaluate(()=>document.fonts.ready)
  await p.waitForTimeout(220)
  await p.mouse.move(0,0)
  await p.screenshot({path:resolve(join(screenshots,slug+'.png'))})
}
try{
  if(local)server=await (await import('vite')).preview({preview:{port:5285,host:'127.0.0.1',strictPort:true}})
  const a=await page()
  stage='inventory'
  const d=await a.request.get('/inventory.json')
  const v=await d.json()
  const required={railCases:4,railCutChecks:464,tools:9,calculations:23,conversions:44,lessons:48,refreshers:48,inspections:48,contrasts:96,families:480,shortStudies:48,shortPrompts:96,channelChecks:288,faults:48,coached:48,targets:48,briefs:24,adjustments:24,chapterForms:24,examForms:2}
  const minimum={workedCases:48,examples:69,mathFeedback:125,probes:365,weeklyUnits:476,courseExamples:1302,courseProblems:2051,fullSequences:34,subjectsWithChecks:34,entrySkills:102,entryQuestions:204,stagedInvestigations:121,comparisonTrials:130,reservedReadings:595,courseMidterms:68,courseFinals:68,courseExamQuestions:2176,extendedCases:68,caseSubjects:34,caseTasks:389,courseInvestigations:136,investigationTasks:546,investigationRows:1018,scenarios:2650,setups:921,comparisons:122,stepChecks:98,matches:56,multiple:8}
  if(!d.ok()||!v.counts||Object.entries(required).some(([k,n])=>v.counts[k]!==n)||
    Object.entries(minimum).some(([k,n])=>!(v.counts[k]>=n))||sha&&v.version!==sha.slice(0,8))throw Error('inventory')
  console.log('Confirmed edition',v.version,'and course inventory')
  await capture(a,'log')
  stage='public routes'
  await a.goto('/#/tools')
  await a.waitForURL('**/tools')
  await a.getByRole('heading',{name:'Engineering tools',exact:true}).waitFor()
  await a.locator('main nav a[href="/tools/beam"]').first().waitFor()
  await capture(a,'tools')
  stage='unit conversion'
  await a.goto('/tools/converter?unit=mm&to=in')
  await a.getByRole('textbox',{name:'Value to convert'}).fill('25.4')
  const converted=a.locator('output[aria-label="Converted value"]')
  await converted.getByText('1',{exact:true}).waitFor()
  await capture(a,'converter')
  await btn(a,'Swap units').click()
  await converted.getByText('25.4',{exact:true}).waitFor()
  stage='flow regime'
  await a.goto('/tools/pipe?case=custom')
  const speed=a.getByRole('textbox',{name:'Mean speed',exact:true})
  await speed.fill('0')
  await a.locator('[data-result="factor"]').getByText('Unavailable',{exact:true}).waitFor()
  await a.locator('[data-result="drop"]').getByText('0',{exact:true}).waitFor()
  await speed.fill('30 cm/s')
  await a.locator('[data-result="re"]').getByText('3000',{exact:true}).waitFor()
  console.log('Verified a reversed inch conversion, stopped flow and a transitional reading')
  stage='lesson calculators'
  await a.goto('/reference')
  await a.getByRole('heading',{name:'Equations & calculators',exact:true}).waitFor()
  await a.locator('article a[href="/reference/06-03"]').first().waitFor()
  await capture(a,'calculators')
  await a.goto('/')
  await a.getByRole('link',{name:'Try a lesson',exact:true}).waitFor()
  await capture(a,'welcome')
  stage='camera prediction'
  await a.goto('/lesson/06-03')
  await btn(a,'Test prediction').waitFor()
  await capture(a,'camera')
  await a.getByLabel('At the center',{exact:true}).check()
  await btn(a,'Test prediction').click()
  await btn(a,'Adjust the rail').click()
  stage='camera rotation'
  const rotate=a.getByLabel('Rotate the rail',{exact:true})
  await rotate.check()
  if(!await rotate.isChecked())throw Error('rotation')
  stage='run rotated rail at center'
  await btn(a,'Run the shot').click()
  stage='camera comparison'
  await a.getByRole('heading',{name:/The roof holds/}).first().waitFor({timeout:30000})
  stage='camera cross section'
  await btn(a,'Read the section').click({timeout:30000})
  await a.getByText(/Same mass. One sixteenth/).waitFor()
  await a.goto('/today')
  await a.getByText('Start this session',{exact:true}).waitFor()
  await capture(a,'returning')
  if(await btn(a,'Start this session').count()){
    await btn(a,'5 minutes').click()
    await btn(a,'Start this session').click()
    await a.getByText('I don’t know yet',{exact:true}).click()
    await btn(a,'Run the first case').click()
    const cases=a.getByRole('group',{name:'Choose a case'})
    await cases.getByRole('button').nth(1).click()
    await btn(a,'Compare with my prediction').click()
    await capture(a,'trial')
    await a.locator('.quick-next summary').press('Enter')
    await a.getByRole('radio',{name:'No. It falls to one quarter.'}).check()
    await btn(a,'Check my answer').click()
    await a.getByText(/That factor offsets part/).waitFor()
    await a.evaluate(()=>window.scrollTo(0,0))
    await capture(a,'short')
  }
  console.log('Verified the camera fix and the returning desk')
  stage='weekly coursework'
  await a.goto('/courses')
  await a.locator('.opening-pair').waitFor()
  await capture(a,'courses')
  await a.getByRole('link',{name:'Integration by parts',exact:true}).first().click()
  await a.locator('#idea-1 math').first().waitFor({state:'attached'})
  await a.evaluate(()=>window.scrollTo(0,0))
  await capture(a,'calculus')
  await a.locator('#idea-1').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'derivation')
  stage='prerequisite check'
  await a.goto('/courses/calc2/readiness')
  await a.getByLabel('Slope',{exact:true}).waitFor()
  await a.evaluate(()=>window.scrollTo(0,0))
  await capture(a,'readiness')
  await a.getByLabel('Slope',{exact:true}).fill('-9')
  await a.getByLabel('How sure are you?').selectOption('sure')
  await btn(a,'Check answer').click()
  await a.locator('#response').filter({hasText:'Holding the squared factor'}).waitFor()
  await a.locator('#response').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'refresher')
  await a.getByRole('link',{name:'Try the follow-up'}).click()
  await a.getByRole('radio',{name:'Horizontal',exact:true}).check()
  await btn(a,'Check answer').click()
  await a.locator('#review').filter({hasText:'Follow-up · Correct without a hint'}).waitFor()
  if(!await a.locator('#review').filter({hasText:'First question · Incorrect'}).count())throw Error('first attempt replaced')
  await a.locator('#review').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'study-plan')
  stage='weekly units'
  await a.goto('/courses/diffeq/01#problem-1')
  const temperature=a.locator('#problem-1 input').first()
  await temperature.fill('-150%')
  await temperature.press('Enter')
  await a.locator('#problem-1 [role=alert]').waitFor()
  await temperature.fill('-90 K/min')
  await temperature.press('Enter')
  await a.locator('#problem-1').getByText('Correct',{exact:true}).waitFor()
  stage='extended problem'
  await a.goto('/courses/calc2/case-07')
  await a.locator('#plan textarea').waitFor()
  await capture(a,'curved-rail')
  await a.locator('#A1 input').fill('768 g')
  await a.locator('#A2 input').fill('0.531732 m')
  await a.locator('#A3 input[value="0"]').check()
  await btn(a,'Check part A').click()
  await a.getByText(/That uses the horizontal distance alone/).waitFor()
  await a.locator('#A1 input').fill('998.125 g')
  await btn(a,'Recheck part A').click()
  await a.locator('#main-argument').getByText(/3 of 3 correct on your latest check/).waitFor()
  await a.locator('#main-argument summary').filter({hasText:/2 of 3 correct without help/}).waitFor()
  await a.getByRole('link',{name:'Continue to part B'}).click()
  await capture(a,'tapered-rail')
  console.log('Verified a first attempt and correction on the curved rail before changing the mass distribution')
  stage='pulse investigation'
  await a.goto('/courses/calc2/01')
  await a.getByRole('link',{name:'Data investigation',exact:true}).click()
  const prediction=a.getByLabel('Initial prediction')
  await prediction.waitFor()
  await a.evaluate(()=>window.scrollTo(0,0))
  await capture(a,'pulse')
  await prediction.fill('The readings alone do not fix the energy integral.')
  await btn(a,'Open the record').click()
  await a.locator('#record table').waitFor()
  await a.locator('#record').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'observations')
  const power=a.getByRole('textbox',{name:'Pulse amplitude (W)'})
  await power.fill('40000 mW')
  await power.press('Enter')
  await a.locator('#problem-1').getByText('Correct',{exact:true}).waitFor()
  stage='reserved observation'
  if(await a.locator('#record .lab-missing').count()!==3||
     await a.locator('#problem-3 input').count()||await a.locator('#report textarea').count())throw Error('unreleased comparison')
  await a.getByLabel('Your forecast').fill('I expect the counter to approach 80 J as the pulse decays.')
  await a.locator('#forecast').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'forecast')
  await btn(a,'Save forecast and reveal').press('Enter')
  await a.locator('#compared-1').getByText(/77.19/).waitFor()
  await a.locator('#compared-1').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'comparison')
  console.log('Recorded a forecast before releasing the three independent counter readings')
  await a.goto('/courses/physics1/lab-02#record')
  await btn(a,'Analyze selected rows').click()
  await a.getByLabel('Response y').selectOption('2')
  for(const i of [1,3])await a.getByRole('checkbox',{name:'Use row '+i,exact:true}).check()
  await a.locator('.analysis-reading').getByText('−0.08',{exact:true}).waitFor()
  await a.locator('.residuals summary').press('Enter')
  await a.locator('.residuals tbody tr').nth(1).getByText('Held out').waitFor()
  await a.locator('.residuals tbody tr').last().getByText('Extrapolation').waitFor()
  await a.locator('.analysis-reading').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(a,'residuals')
  console.log('Checked an integrated pulse and the separation of fitted, withheld and extrapolated observations')
  stage='course programming'
  await a.goto('/courses/computing/01')
  const program=a.locator('.program').first()
  await program.getByRole('textbox',{name:'What line does this print?'}).fill('3.519')
  await btn(program,'Check output').click()
  await program.getByText('Exact match',{exact:true}).waitFor()
  await program.evaluate(el=>el.closest('section')?.scrollIntoView({block:'start'}))
  await capture(a,'computing')
  stage='fixture and chemistry practice'
  await a.goto('/courses/graphics/14')
  await a.getByRole('button',{name:'Print blank worksheet'}).waitFor()
  await capture(a,'fixture')
  const gap=a.locator('#problem-1')
  await gap.locator('input').fill('15 μm')
  await btn(gap,'Check answer').click()
  await gap.getByText('Correct',{exact:true}).waitFor()
  await a.reload()
  await gap.getByText('Correct',{exact:true}).waitFor()
  await a.goto('/courses/chemistry/13')
  const charge=a.locator('#problem-1')
  await charge.locator('input').fill('12 C')
  await btn(charge,'Check answer').click()
  await charge.getByText('Correct',{exact:true}).waitFor()
  await a.evaluate(()=>window.scrollTo(0,0))
  await capture(a,'chemistry')
  console.log('Verified fixture clearances, current integration and saved progress in two new subjects')
  stage='weekly timetable'
  await a.goto('/courses?term=1&week=1')
  await a.getByRole('heading',{name:'One cart, two units'}).waitFor()
  await capture(a,'timetable')
  await a.getByRole('combobox',{name:'Term',exact:true}).selectOption('4')
  await a.getByRole('combobox',{name:'Week',exact:true}).selectOption('14')
  await a.getByRole('link',{name:'Audit a cogeneration plant'}).click()
  stage='thermal systems'
  const balance=a.locator('#problem-1')
  await balance.locator('input').fill('2.3 MW')
  await btn(balance,'Check answer').click()
  await balance.getByText('Correct',{exact:true}).waitFor()
  await a.evaluate(()=>window.scrollTo(0,0))
  await capture(a,'thermodynamics')
  await a.getByRole('link',{name:'Week 14 timetable'}).click()
  await a.getByRole('region',{name:'Thermodynamics',exact:true}).getByRole('link',{name:'Try problem 2'}).waitFor()
  stage='fourth and fifth term decisions'
  await a.getByRole('region',{name:'Circuits and electronics'}).getByRole('link',{name:'Final B'}).waitFor()
  await a.getByRole('combobox',{name:'Term',exact:true}).selectOption('5')
  await a.getByRole('heading',{name:'One meter, two bearings'}).waitFor()
  await capture(a,'week-five')
  await a.getByRole('link',{name:'Size a cooling loop'}).click()
  const lowBranch=a.locator('#problem-2')
  await lowBranch.locator('input').fill('54 L/min')
  await btn(lowBranch,'Check answer').click()
  await lowBranch.getByText(/paths have equal head drop/).waitFor()
  await lowBranch.locator('input').fill('36 L/min')
  await btn(lowBranch,'Check again').click()
  await lowBranch.getByText('Correct',{exact:true}).waitFor()
  await a.evaluate(()=>window.scrollTo(0,0))
  await capture(a,'fluids')
  await a.getByRole('link',{name:'Week 14 timetable'}).click()
  await a.getByRole('region',{name:'Fluid mechanics',exact:true}).getByRole('link',{name:'Revisit problem 2'}).waitFor()
  for(const [course,entry] of [
    ['measure','0.54 kW'],['manufacture','20 μm'],['circuits','0.0075 V'],
    ['controls','158 μm'],['robotics','650 mm'],['mechatronics','400 μs'],['heat','100 K/kW'],['practice','1800'],['energy','240000 W'],
    ['aero','8400 mN'],['capstone1','260 ms'],['capstone2','0.007 mm']
  ]){
    stage='fourteenth week of '+course
    await a.goto('/courses/'+course+'/14')
    const firstTask=a.locator('#problem-1')
    await firstTask.locator('input').fill(entry)
    await btn(firstTask,'Check answer').click()
    await firstTask.getByText('Correct',{exact:true}).waitFor()
    await a.evaluate(()=>window.scrollTo(0,0))
    await capture(a,course)
  }
  console.log('Checked a corrected flow split and twelve final-week design calculations including alternate units')
  stage='finite elements'
  await a.goto('/courses/fea/14')
  const loadCheck=a.locator('.program').first()
  await loadCheck.getByRole('textbox',{name:'What line does this print?'}).fill('12000')
  await btn(loadCheck,'Check output').click()
  await loadCheck.getByText('Exact match',{exact:true}).waitFor()
  await loadCheck.evaluate(el=>el.closest('section')?.scrollIntoView({block:'start'}))
  await capture(a,'lug')
  const meanStress=a.locator('#problem-1')
  await meanStress.locator('input').fill('0.040 GPa')
  await btn(meanStress,'Check answer').click()
  await meanStress.getByText('Correct',{exact:true}).waitFor()
  console.log('Verified the term schedule, power and stress conversions and a discretized load integral')
  stage='course final'
  await a.goto('/courses/physics1/final-a')
  await btn(a,'Start Final A').click()
  await a.getByRole('textbox',{name:/Angular acceleration/}).fill('4 rad/s²')
  await capture(a,'final')
  await btn(a,'Review paper').click()
  await btn(a,'Submit paper').click()
  await btn(a,'Submit now').click()
  await a.getByText(/1 of 20 correct · 19 unanswered/).waitFor()
  await capture(a,'grade')
  stage='weekly practice'
  await a.goto('/courses/physics1/01')
  await a.locator('#idea-1').waitFor()
  await capture(a,'physics')
  const first=a.locator('#problem-1 input').first()
  await first.fill('−2500 mm/s²')
  await first.press('Enter')
  await a.locator('#problem-1').getByText('Correct',{exact:true}).waitFor()
  await a.reload()
  await a.locator('#problem-1').getByText('Correct',{exact:true}).waitFor()
  await a.goto('/today#experiment-04-02')
  const subject=a.getByRole('combobox',{name:'Choose an experiment'})
  if(await subject.inputValue()!=='04-02')throw Error('wrong selection')
  await subject.evaluate(el=>el.closest('section')?.scrollIntoView({block:'start'}))
  await capture(a,'planner')
  console.log('Verified coursework, saved practice, dimensions and the selected experiment')
  stage='fault investigation'
  const learner=await page()
  await learner.goto('/practice/fault?case=s06-03')
  await btn(learner,'Read the second channel').click()
  await btn(learner,'Test A').click()
  await btn(learner,'Test B').click()
  await learner.getByRole('checkbox').first().check()
  await learner.evaluate(()=>window.scrollTo(0,0))
  await capture(learner,'fault')
  await btn(learner,'Check the evidence').click()
  await learner.getByRole('heading',{name:'Case closed'}).waitFor()
  await learner.reload()
  await learner.getByRole('heading',{name:'Case closed'}).waitFor()
  stage='one working instrument'
  await learner.locator('summary').filter({hasText:'What if a channel failed?'}).press('Enter')
  await learner.getByRole('radio',{name:'No extra reading'}).check()
  await btn(learner,'Check my choice').click()
  await learner.getByText('The trials still tie.').waitFor()
  await learner.getByRole('radio',{name:'Recover · Pin reaction'}).check()
  await btn(learner,'Check my choice').click()
  await learner.getByText(/75.00 N in A and 25.00 N in B/).waitFor()
  console.log('Separated two equal camera drops by measuring a support reaction')
  stage='ambiguous record'
  await learner.goto('/practice/fault?case=s01-01')
  await btn(learner,'Read the second channel').click()
  await learner.getByRole('checkbox').first().check()
  await learner.getByRole('checkbox').nth(1).check()
  await btn(learner,'Check the evidence').click()
  await learner.getByRole('combobox').selectOption('seconds')
  await btn(learner,'Inspect the record').click()
  await learner.getByRole('radio').first().check()
  await btn(learner,'Confirm the cause').click()
  await learner.getByRole('heading',{name:'Case closed'}).waitFor()
  stage='follow-up after a missed moment'
  await learner.goto('/quiz/04-01')
  await btn(learner,'Show solution').click()
  await btn(learner,'Next question').click()
  await learner.getByLabel('Signed moment').fill('30 N m')
  await btn(learner,'Check answer').click()
  await learner.getByLabel('It shrinks to zero.',{exact:true}).check()
  await btn(learner,'Compare my reasoning').click()
  await learner.getByText(/force line passes through the socket/).waitFor()
  await learner.getByText('Check a simulated reading',{exact:true}).click()
  await learner.getByText('Check one step',{exact:true}).evaluate(h=>h.scrollIntoView({block:'center'}))
  await capture(learner,'coach')
  stage='math refresher'
  await learner.goto('/math/01-02')
  const answer=learner.getByRole('textbox',{name:'Answer in cm',exact:true})
  await answer.fill('15 cm')
  await answer.press('Enter')
  await learner.getByText(/Which way does it point/).waitFor()
  await answer.fill('−0.15 m')
  await answer.press('Enter')
  await learner.getByText(/Within tolerance/).waitFor()
  await learner.reload()
  await learner.getByText(/Within tolerance/).waitFor()
  await answer.evaluate(a=>a.scrollIntoView({block:'center'}))
  await capture(learner,'math')
  stage='rail comparison'
  await learner.goto('/lab/06-03')
  await learner.locator('summary').filter({hasText:'What would change?'}).press('Enter')
  const panel=learner.getByRole('group',{name:'Predict one change',exact:true})
  await panel.getByRole('radio',{name:'Rise',exact:true}).press('Space')
  await btn(learner,'Compare readings').press('Enter')
  await panel.locator('[data-inspection-result="fall"]').waitFor()
  await panel.getByText('9.375 MPa',{exact:true}).waitFor()
  await panel.evaluate(r=>r.scrollIntoView({block:'center'}))
  await capture(learner,'inspection')
  console.log('Verified an old calculator bookmark, a saved math correction and the change in rail stress')
  stage='inverse calculation'
  await learner.goto('/reference/06-03#find-setting')
  await btn(learner,'Search the range').click()
  await learner.getByRole('heading',{name:'2 settings found'}).waitFor()
  await learner.locator('#find-setting').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(learner,'inverse')
  await btn(learner,'Use 0.1 m in the calculator').click()
  await learner.getByRole('link',{name:'Explore in the lab',exact:true}).click()
  const position=learner.getByLabel('Final camera position value',{exact:true})
  await position.waitFor()
  if(Math.abs(Number(await position.inputValue())-.1)>1e-10)throw Error('unexpected camera position')
  stage='calculation feedback'
  await learner.goto('/lesson/02-03?step=practice')
  await learner.getByLabel('Answer in m',{exact:true}).fill('85 cm')
  await btn(learner,'Check step').click()
  await learner.locator('#calculation-result').getByText(/That is the displacement/).waitFor()
  stage='chapter decision'
  await learner.goto('/challenge/08-04#working-design')
  const torque=learner.getByLabel('Tightening torque value',{exact:true})
  await torque.fill('24')
  await torque.press('Enter')
  await learner.locator('select[name="design-choice"]').selectOption('b')
  await learner.locator('input[name="design-number"]').fill('291.67 N')
  await learner.locator('select[name="design-probe"]').selectOption('c')
  await learner.locator('#working-design').evaluate(h=>h.scrollIntoView({block:'start'}))
  await capture(learner,'design')
  await btn(learner,'Test & save design').click()
  await learner.getByText('Evidence checks · 3/3',{exact:true}).waitFor()
  await learner.getByRole('link',{name:'Replay this submission'}).click()
  await learner.locator('#design-replay').waitFor()
  await learner.reload()
  await learner.getByRole('slider',{name:'Saved run position'}).waitFor()
  stage='one control and a manual setting'
  await valve(learner,true)
  await btn(learner,'Restore my previous setup').click()
  if(await learner.getByLabel('Bypass conductance value',{exact:true}).inputValue()!=='0')throw Error('original setup')
  console.log('Verified all 21 valve marks, a passing manual entry, the signed head margin and restoration')
  stage='practice selection'
  await learner.goto('/practice')
  await learner.getByRole('combobox',{name:'Topic',exact:true}).selectOption('06-03')
  await btn(learner,'Stretch').click()
  await learner.getByText('1 problem · about 2 min',{exact:true}).waitFor()
  await btn(learner,'Start a set').click()
  await learner.getByText('Question 1 / 1',{exact:true}).waitFor()
  console.log('Verified two inverse settings, calculator handoff, a short practice set, targeted feedback and the saved gearbox review')
  stage='camera rail comparison'
  await learner.goto('/tools/beam')
  await learner.getByRole('combobox',{name:'Try an example'}).selectOption({label:'Camera rail'})
  await btn(learner,'Keep for comparison').click()
  stage='edit beam dimensions'
  await learner.getByRole('textbox',{name:'Section width b',exact:true}).fill('1 cm')
  await learner.getByRole('textbox',{name:'Vertical depth h',exact:true}).fill('40')
  stage='read the calculated bending stress'
  await learner.locator('[data-result="stress"]').getByText('9.375',{exact:true}).waitFor()
  await learner.locator('#inputs').evaluate(el=>el.scrollIntoView({block:'start'}))
  stage='capture the beam comparison'
  await capture(learner,'beam')
  stage='return a paused camera to beam bending'
  await btn(learner,'Copy to the rail lab').click()
  await learner.getByText('Comparing with Saved beam calculation at the same run position').waitFor()
  await learner.getByRole('combobox',{name:'Orientation',exact:true}).selectOption('0')
  await learner.getByRole('slider',{name:'Run position',exact:true}).fill('0.2')
  await learner.getByRole('link',{name:'Check this frame in the beam calculator'}).click()
  await btn(learner,'Use this frame').click()
  await learner.locator('[data-result="under-load"]').getByText('0.405',{exact:true}).waitFor()
  console.log('Transferred the paused frame and recovered the local movement at 10 cm')
  stage='scanner and support'
  await learner.goto('/harder/06-03?part=gauge')
  await btn(learner,'Check the readings').click()
  await btn(learner,'Find the low point').click()
  await learner.getByRole('link',{name:'Test a stop here'}).click()
  await btn(learner,'Start with the probe position').click()
  await learner.getByText(/Part of the span exceeds 0.50 mm/).waitFor()
  await learner.locator('#stand-controls').evaluate(el=>el.scrollIntoView({block:'start'}))
  await capture(learner,'stand')
  await btn(learner,'Try the quarter mark').click()
  await learner.getByText('B lifts off',{exact:true}).waitFor()
  await learner.getByText(/seat cannot pull/).filter({hasText:'1.171875 mm'}).waitFor()
  stage='camera cut list'
  await learner.goto('/harder/06-03?part=flanges')
  await btn(learner,'Custom · 0.1 mm').click()
  await learner.getByRole('combobox',{name:/Choose from/}).selectOption('10.6')
  await learner.getByLabel('Cut this size').check()
  await btn(learner,'Check the order').click()
  await learner.getByText(/remaining sag allowance is 6.3 µm/).waitFor()
  await learner.locator('#size-title').evaluate(el=>el.scrollIntoView({block:'start'}))
  await capture(learner,'flanges')
  console.log('Verified the scanner handoff, end lift and a custom cut under the bracket')
  stage='printer fit and independent force test'
  await learner.goto('/projects/ghost')
  const crest=learner.getByRole('combobox',{name:'Compare crest 0 with'})
  await crest.selectOption('12')
  await learner.getByText(/beyond the 120 ms record/).waitFor()
  await crest.selectOption('8')
  for(const [name,value] of [['Fit damping ratio','2'],['Fit natural frequency','100.7']]){
    const field=learner.getByRole('textbox',{name:name+' value',exact:true})
    await field.fill(value)
    await field.press('Enter')
  }
  await learner.locator('summary').filter({hasText:'Separate force test'}).press('Enter')
  await learner.getByRole('region',{name:'Separate force test on the selected head'}).waitFor()
  console.log('Verified the simulated toolhead fit and the separate force test')
  stage='unit-aware readings and scene return'
  await learner.goto('/watch/01-01?mode=read&chapter=5')
  await btn(learner,'Explore this setup').click()
  await btn(learner,'Compare with example').click()
  const panelValues=learner.getByRole('row').filter({hasText:'Panel reading'}).getByRole('cell')
  await panelValues.nth(2).waitFor()
  if((await panelValues.allTextContents()).join('|')!=='1800 mm|1.8 m|1800 mm')throw Error('mixed display units')
  await learner.goto('/watch/04-02?mode=read&chapter=4')
  const scene=learner.locator('main')
  await scene.getByRole('textbox').fill('Identify where the force acts.')
  await btn(learner,'Try in the lab').click()
  await btn(learner,'Compare with example').click()
  await btn(learner,'Save run in notebook').click()
  await learner.goto('/notebook')
  await learner.getByRole('link',{name:/Scene 4.*Saved reading/}).first().click()
  const phase=scene.getByRole('slider',{name:'Run position',exact:true})
  if(await phase.inputValue()!=='0.8')throw Error('unrestored scene')
  await scene.getByRole('link',{name:'Return to the scene'}).click()
  await scene.locator('#scene-4').waitFor()
  if(await scene.getByRole('textbox').inputValue()!=='Identify where the force acts.')throw Error('missing scene response')
  console.log('Verified the same length in meters and millimeters, then reopened a notebook reading at 80% and returned to section four')
  stage='a second worked case'
  await learner.goto('/lesson/11-03?step=worked#case')
  const casePage=learner.locator('main#content .worked-case')
  await casePage.getByText(/window’s share/).waitFor()
  await learner.getByRole('navigation',{name:'Lesson chapters'}).waitFor()
  await casePage.getByRole('radio',{name:'Yes. A hotter window remains in view.',exact:true}).check()
  await casePage.getByRole('button',{name:'Check reasoning'}).click()
  await casePage.getByRole('button',{name:'Try again'}).click()
  await casePage.getByRole('radio',{name:'No. The net direction reverses.',exact:true}).check()
  await casePage.getByRole('button',{name:'Check reasoning'}).click()
  await casePage.locator('#case').evaluate(el=>el.scrollIntoView({block:'start'}))
  await capture(learner,'window')
  await learner.goto('/lesson/11-03/text#case')
  await casePage.getByText(/23\.4% hot view/).waitFor()
  if(!await casePage.getByRole('radio',{name:'No. The net direction reverses.',exact:true}).isChecked())throw Error('correction')
  console.log('Verified the radiation example, a correction and the return to the written case')
  await learner.context().close()
  accounts.splice(accounts.indexOf(learner),1)
  console.log('Verified a saved fault, a tied diagnosis, the extra measurement and a calculated coach response')
  if(check){
    stage='script-free reading'
    await checkArticle()
    stage='private endpoint'
    const status=await api(a)
    if(!status.ok||status.mode!==(local?'local':'private')||status.user||!status.private)throw Error('mode')
    console.log('Guest gets',status.mode,'mode, no profile and no-store')
    stage='temporary registration'
    await identity(a,true)
    stage='short session with a changed condition'
    const plan=await compareRail(a)
    await a.locator('.quick-next summary').press('Enter')
    await a.getByRole('radio',{name:'Yes. Stress and sag change in the same ratio.'}).check()
    await btn(a,'Check my answer').click()
    await a.getByPlaceholder('Optional field note').fill('Check both support reactions.')
    await btn(a,'Keep this run').click()
    await a.getByRole('link',{name:'Open saved run'}).waitFor()
    await a.getByRole('group',{name:'Choose a case'}).getByRole('button').first().click()
    await btn(a,'Keep this run').click()
    await btn(a,'Finish session').click()
    await a.getByText('A stopping point.').waitFor()
    await a.getByRole('link',{name:'Back to Today',exact:true}).click()
    const nextTopic=a.getByRole('combobox',{name:'Choose an experiment'})
    await nextTopic.locator('option:checked').filter({hasText:'Centroids'}).waitFor({state:'attached'})
    stage='private coursework'
    await a.goto('/courses/calc2/01#assignment')
    await a.getByRole('textbox',{name:'Your work',exact:true}).fill('Check both limits of the integral.')
    await btn(a,'Review the assignment').click()
    stage='private prerequisites'
    await a.goto('/courses/physics1/readiness?skill=1#check')
    await btn(a,'Get a hint').click()
    await a.getByLabel('Velocity (mm/s)').fill('-0.003 m/s')
    await a.getByLabel('How sure are you?').selectOption('unsure')
    await btn(a,'Check answer').click()
    await a.locator('#response').filter({hasText:'Correct with a hint'}).waitFor()
    await a.getByRole('link',{name:'Try the follow-up'}).click()
    await a.getByRole('radio',{name:/Both intervals average/}).check()
    await btn(a,'Check answer').click()
    await a.locator('#response').filter({hasText:'Correct without a hint'}).waitFor()
    await a.getByRole('link',{name:'Next skill · 2'}).click()
    await a.getByRole('radio').first().waitFor()
    await btn(a,'Skip and review').click()
    await a.locator('#response').filter({hasText:'Skipped'}).waitFor()
    stage='private investigation'
    await a.goto('/courses/physics1/lab-02')
    const modelNote='A stripe fixed to the bench gives a reference for the translation.'
    const reportNote='Reserve the last two frames to check the model.'
    await a.getByLabel('Initial prediction').fill(modelNote)
    await btn(a,'Open the record').click()
    await btn(a,'Analyze selected rows').click()
    await a.getByRole('checkbox',{name:'Use row 2',exact:true}).check()
    const caseAnswer=a.locator('#problem-1 input').first()
    await caseAnswer.fill('-800 mm/s²')
    await caseAnswer.press('Enter')
    await a.locator('#problem-1').getByText('Correct',{exact:true}).waitFor()
    const cameraForecast='The final vertical position should be below its starting height.'
    await a.getByLabel('Your forecast').fill(cameraForecast)
    await btn(a,'Save forecast and reveal').click()
    await a.locator('#compared-1').getByText(cameraForecast,{exact:true}).waitFor()
    await a.getByRole('textbox',{name:'Your report',exact:true}).fill(reportNote)
    await btn(a,'Review my reasoning').click()
    stage='private project notebook'
    const claimPage='/courses/senior-design?step=28&build=B3&row=R5#evidence'
    const thermalNote='Check the hidden thermal peak.'
    await a.goto(claimPage)
    await a.getByRole('textbox',{name:'Your decision',exact:true}).fill(thermalNote)
    await a.getByLabel('Observed rise').fill('1.82')
    await a.getByLabel('Symmetric reading bound').fill('0.11')
    await a.getByLabel('Extra possible missed peak').fill('0.10')
    await a.locator('#evidence [data-comparison=overlap]').filter({hasText:'1.71 to 2.03 K'}).waitFor()
    await a.locator('#evidence .sheet').evaluate(h=>h.scrollIntoView({block:'start'}))
    await capture(a,'project-thermal')
    stage='private extended problem'
    await a.goto('/courses/robotics/case-07')
    const argument='Velocity transforms by rotation. Relative joint rates must respect both limits.'
    await a.getByLabel('Your plan (optional)').fill('Rotate first.')
    await a.locator('#A1 input').fill('0.25 rev')
    await a.locator('#A2 input').fill('0.3 rad/s')
    await a.locator('#A3 input').fill('80%')
    await a.locator('#A4 input[value="1"]').check()
    await a.getByLabel('Part A argument').fill(argument)
    await btn(a,'Check part A').click()
    await a.locator('#main-argument summary').filter({hasText:/4 of 4 correct without help/}).waitFor()
    await btn(a,'Hint for B1').click()
    await a.locator('#B1 input').fill('-18 mm/s')
    stage='private course paper'
    await a.goto('/courses/calc2/mid-a')
    await btn(a,'Start Midterm A').click()
    await a.getByRole('textbox',{name:'Impulse (N·s)',exact:true}).fill('2776 mN·s')
    await btn(a,'Flag for review').click()
    const coursePaper=new URL(a.url())
    const coursePath=coursePaper.pathname+coursePaper.search
    stage='private design pair'
    const designPath=await valve(a)
    stage='private comparison'
    await a.goto('/lesson/01-01/text#case')
    const worked=a.locator('main#content .worked-case')
    await worked.getByRole('radio',{name:'2.75 mm along each row.',exact:true}).check()
    await worked.getByRole('button',{name:'Check reasoning'}).click()
    await worked.getByText(/Each row still gets 24/).waitFor()
    await a.goto('/tools/beam')
    await a.getByRole('combobox',{name:'Try an example'}).selectOption({label:'Camera rail'})
    await btn(a,'Keep for comparison').click()
    await a.getByRole('textbox',{name:'Section width b',exact:true}).fill('1 cm')
    await a.getByRole('textbox',{name:'Vertical depth h',exact:true}).fill('40')
    await a.locator('[data-result="movement"]').getByText('0.1953125',{exact:true}).waitFor()
    await a.locator('[data-result="movement"]').getByText('Saved · 3.125 mm',{exact:true}).waitFor()
    stage='saved test'
    await a.goto('/test/06')
    await btn(a,'Start test · Form A').click()
    await btn(a,'Flag for review').click()
    await btn(a,'Next question').click()
    await a.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker.controller)
    await a.context().setOffline(true)
    try{
      await a.getByLabel('Centroid height').fill('19.5')
      await a.reload({waitUntil:'domcontentloaded'})
      if(await a.getByLabel('Centroid height').inputValue()!=='19.5')throw Error('offline')
    }finally{await a.context().setOffline(false)}
    const path=new URL(a.url()).pathname
    stage='reconnect and synchronize'
    await a.goto('/account')
    await btn(a,'Sync now').click()
    await a.getByText('Up to date',{exact:true}).waitFor()
    const b=await page()
    await b.goto(path)
    await b.getByText(/isn’t on this device/).waitFor()
    stage='second browser'
    await identity(b)
    stage='resumed coursework'
    await b.goto('/courses/calc2/01#assignment')
    await btn(b,'Hide review').waitFor()
    if(await b.getByRole('textbox',{name:'Your work',exact:true}).inputValue()!=='Check both limits of the integral.')throw Error('assignment transfer')
    console.log('Verified the assignment and review on a second device')
    stage='resumed prerequisites'
    await b.goto('/courses/physics1/readiness?skill=1#check')
    await b.locator('#response').filter({hasText:'Correct with a hint'}).filter({hasText:'Felt unsure'}).waitFor()
    await b.locator('#review').filter({hasText:'First question · Skipped'}).filter({hasText:'Follow-up · Correct without a hint'}).waitFor()
    if(await b.locator('#check input').count())throw Error('immutable response replaced')
    console.log('Recovered prerequisite confidence, hint, skip and a separate follow-up on another device')
    stage='resumed investigation'
    await b.goto('/courses/physics1/lab-02')
    await btn(b,'Hide report review').waitFor()
    await b.locator('#prediction').getByText(modelNote,{exact:true}).waitFor()
    await b.locator('#compared-1').getByText(cameraForecast,{exact:true}).waitFor()
    if(await b.locator('#record .lab-missing').count()||await b.locator('#forecast textarea').count())throw Error('committed forecast')
    if(await b.getByRole('textbox',{name:'Your report',exact:true}).inputValue()!==reportNote||
       !await b.getByRole('checkbox',{name:'Use row 2',exact:true}).isChecked()||
       await b.getByRole('checkbox',{name:'Use row 1',exact:true}).isChecked())throw Error('investigation transfer')
    await b.locator('#problem-1').getByText('Correct',{exact:true}).waitFor()
    console.log('Recovered prediction, selected rows, independent calculation, report and review on another device')
    stage='resumed project notebook'
    await b.goto(claimPage)
    await b.locator('#evidence [data-comparison=overlap]').filter({hasText:'1.71 to 2.03 K'}).waitFor()
    if(await b.getByRole('textbox',{name:'Your decision',exact:true}).inputValue()!==thermalNote||
       await b.getByLabel('Extra possible missed peak').inputValue()!=='0.10')throw Error('project transfer')
    console.log('Recovered the senior design decision and the temperature interval on another device')
    stage='resumed two-part problem'
    await b.goto('/courses/robotics/case-07')
    await b.locator('#main-argument summary').filter({hasText:/4 of 4 correct without help/}).waitFor()
    if(await b.getByLabel('Part A argument').inputValue()!==argument||
       await b.getByLabel('Your plan (optional)').inputValue()!=='Rotate first.'||
       await b.locator('#B1 input').inputValue()!=='-18 mm/s'||
       !await b.locator('#A4 input[value="1"]').isChecked())throw Error('case sync')
    await b.locator('#B1').getByText('Hint.',{exact:true}).waitFor()
    console.log('Recovered the first solution, argument, selected decision, hint and revised case in the second browser')
    stage='resumed midterm'
    await b.goto('/courses/calc2#exams')
    await b.getByRole('link',{name:/Resume Calculus II/}).click()
    if(await b.getByRole('textbox',{name:'Impulse (N·s)',exact:true}).inputValue()!=='2776 mN·s')throw Error('midterm entry')
    await btn(b,'Question 1, answered, flagged').waitFor()
    await btn(b,'Review paper').click()
    await btn(b,'Submit paper').click()
    await btn(b,'Submit now').click()
    await b.getByText(/1 of 12 correct · 11 unanswered/).waitFor()
    stage='resumed short session'
    await b.goto(plan)
    await b.getByText('A stopping point.').waitFor()
    await b.getByText(/Check both support reactions/).waitFor()
    await b.getByText(/Yes. Stress and sag change in the same ratio/).waitFor()
    const runs=b.getByRole('link',{name:/Open saved run ·/})
    if(await runs.count()!==2)throw Error('missing pair')
    await runs.last().click()
    await b.locator('main').getByText('9.375 MPa',{exact:true}).first().waitFor()
    await b.getByRole('link',{name:'Return to the question'}).click()
    await b.getByText('A stopping point.').waitFor()
    console.log('Reopened both short-session records and checked the saved on-edge reading on a second device')
    stage='resumed design pair'
    await b.goto(designPath)
    await b.getByText('This review uses both setups as saved.',{exact:true}).waitFor()
    await b.getByText('Evidence checks · 3/3',{exact:true}).waitFor()
    await b.goto('/challenge/10-04#one-change')
    await b.getByText('22% · Meets the brief',{exact:true}).waitFor()
    if(await b.locator('input[name="design-number"]').inputValue()!=='−31.84 mm')throw Error('lost design answer')
    console.log('Recovered the valve prediction, unmarked setting and saved design comparison on a second device')
    stage='second browser'
    await b.goto('/tools/beam')
    const load=b.locator('[data-result="stress"]')
    await load.getByText('9.375',{exact:true}).waitFor()
    await load.getByText('Saved · 37.5 MPa',{exact:true}).waitFor()
    await b.goto('/lesson/01-01?step=worked#case')
    const saved=b.locator('main#content .worked-case')
    await saved.getByText(/Each row still gets 24/).waitFor()
    if(!await saved.getByRole('radio',{name:'2.75 mm along each row.',exact:true}).isChecked())throw Error('comparison')
    console.log('Reopened the worked case and both rail settings from a second browser')
    await b.goto(path)
    if(await b.getByLabel('Centroid height').inputValue()!=='19.5')throw Error('different answer')
    await btn(b,'Question 1, unanswered, flagged').waitFor()
    stage='hand-in'
    await btn(b,'Review answers').click()
    await btn(b,'Submit test').click()
    await btn(b,'Submit now').click()
    await b.getByText('Your answers',{exact:true}).waitFor()
    await b.goto('/account')
    await btn(b,'Sync now').click()
    await b.getByText('Up to date',{exact:true}).waitFor()
    await btn(a,'Sync now').click()
    await a.getByText('Up to date',{exact:true}).waitFor()
    stage='received course grade'
    await a.goto(coursePath)
    await a.getByText(/1 of 12 correct · 11 unanswered/).waitFor()
    console.log('Verified course exam, flag, unit conversion, submission and synchronized grade in two browsers')
    stage='workshop report'
    await a.goto(path)
    await a.getByText('Your answers',{exact:true}).waitFor()
    await a.goto('/progress')
    await a.locator('main a[href^="/session/"]').first().waitFor()
    if(await a.locator('main a[href^="/session/"]').count()!==1)throw Error('unexpected number of attempts')
    console.log('Verified offline reload, isolated profile, sync and one submitted report')
  }
}catch(e){
  // The full Playwright stack can contain a protected access URL. Retain
  // only the failing script line for diagnosis on this machine and in CI.
  const step=String(e.stack??'').match(/preview-smoke\.mjs:(\d+):\d+/)?.[1]
  console.error(local?'Local check interrupted during':'Hosted check interrupted during',stage,'·',e.name,step?'· line '+step:'')
  process.exitCode=1
}finally{
  if(created){
    for(const p of accounts){
      try{
        await p.context().setOffline(false)
        const status=await api(p)
        if(status.match!==handle||!status.user)continue
        const result=await api(p,{action:'delete',password,account:status.user})
        if(result.ok){deleted=true;break}
      }catch{/* Use the other isolated browser. */}
    }
    if(!deleted&&accounts.length){
      const p=accounts[0]
      try{
        const u=await api(p,{action:'login',handle,password})
        if(u.match===handle&&u.user)deleted=(await api(p,{action:'delete',password,account:u.user})).ok
      }catch{/* Report cleanup failure without logging user data. */}
    }
    if(!deleted){console.error('Temporary account cleanup needs verification');process.exitCode=1}
    else{
      console.log('Temporary account deleted')
      for(const p of accounts){
        const s=await api(p).catch(()=>null)
        if(!s?.ok||s.user){console.error('A browser still reports an active account');process.exitCode=1}
      }
    }
  }
  if(events.includes('page error'))process.exitCode=1
  console.log('Workspace responses',events.join(', '))
  await browser.close()
  if(server)await server.close()
}
