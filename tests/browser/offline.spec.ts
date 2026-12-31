import {test,expect} from '@playwright/test'

const cases=[
  ['/lesson/07-01/text','article.reading math'],
  ['/lesson/11-03/text#case','details.worked-case[open] fieldset'],
  ['/reference','article a[href="/reference/06-03"]'],
  ['/courses/physics1/01','#problem-1 input'],
  ['/courses/term-1/design','#A1 input'],
  ['/courses/calc2/field-notes','#grid-a-0-0'],
  ['/courses/computing/14','.program button'],
  ['/courses/calc2/lab-01#record','#record table'],
  ['/courses/calc2/mid-a','button.primary'],
  ['/courses/capstone2/14','#problem-1 input'],
  ['/courses/capstone1/lab-10#record','#record table'],
  ['/watch/07-02?mode=read','textarea'],
  ['/math/01-02','input[type=text]'],
  ['/lab/06-03','input[aria-label="Final camera position value"]']
] as const

// Each first visit has its own clock, context and cache. A slow device must
// still exercise the reader even if an earlier course page fails to load.
for(const [path,selector] of cases)test('a first visit reopens offline · '+path,async({browser,baseURL,browserName})=>{
  test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Exercise the production service worker using a fresh first visit for each case.')
  await test.step(path,async()=>{
    const context=await browser.newContext({baseURL,viewport:{width:390,height:844},serviceWorkers:'allow',reducedMotion:'reduce'})
    try{
      const page=await context.newPage()
      const failures:string[]=[]
      const root=page.locator('main#content')
      const loaded=root.locator(selector).first()
      await page.goto(path,{waitUntil:'domcontentloaded'})
      await expect(loaded).toBeAttached({timeout:11000})
      if(path.startsWith('/watch/'))await expect(root.getByRole('button',{name:'Watch from here'})).toBeVisible()
      await page.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker?.controller)
      await page.evaluate(()=>document.fonts.ready)
      const heading=await root.locator('h1').first().textContent()
      page.on('requestfailed',r=>{
        const url=new URL(r.url())
        if(!url.pathname.startsWith('/api/'))failures.push(url.pathname)
      })
      await context.setOffline(true)
      await page.reload({waitUntil:'domcontentloaded'})
      await expect.soft(loaded,path).toBeAttached({timeout:5200})
      await expect.soft(root.locator('h1').first(),path).toHaveText(heading!,{timeout:2500})
      expect.soft(failures.filter(s=>/\.(js|css|json)$/.test(s)),path).toEqual([])
      const cached=await page.evaluate(async()=>{
        const entries=await Promise.all((await caches.keys()).map(async k=>(await (await caches.open(k)).keys()).map(r=>new URL(r.url))))
        return entries.flat().map(u=>u.pathname+u.search)
      })
      expect(cached.length).toBeGreaterThan(0)
      if(path.startsWith('/watch/')){
        const cueFile=cached.find(u=>/^\/readings\/[a-f0-9]{16}\/films\/07-02\.json$/.test(u))
        expect(cueFile).toBeTruthy()
        expect(cached).toContain(cueFile!.replace('.json','.read.json'))
        await expect(root.getByRole('button',{name:'Watch from here'})).toBeVisible()
        await expect(root.getByRole('alert')).toHaveCount(0)
      }
      expect(cached.filter(p=>!/^\/(?:assets\/[\w.-]+\.(?:css|js|woff2)|readings\/[a-f0-9]{16}\/(?:films\/(?:manifest|\d\d-\d\d\.read|07-02)\.json|handbook\.json)|mark\.svg)$/.test(p))).toEqual([])
    }finally{await context.close()}
  })
})

test('a handbook request started before installation and completed after control stays available offline',async({page,browserName})=>{
  test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Exercise a real service worker change on loopback.')
  // Establish this ordering explicitly. Which request happens first normally
  // depends on disk speed and on the browser’s own registration scheduling.
  await page.addInitScript(()=>{
    const sw=navigator.serviceWorker
    const original=sw.register.bind(sw)
    const gate=new Promise<void>(resolve=>window.addEventListener('install-for-test',()=>resolve(),{once:true}))
    sw.register=async(...args)=>{await gate;return original(...args)}
  })
  let allow!:()=>void
  const hold=new Promise<void>(accept=>{allow=accept})
  await page.route('**/handbook.json',async route=>{await hold;await route.continue()})
  const started=page.waitForRequest('**/handbook.json')
  try{
    await page.goto('/reference',{waitUntil:'domcontentloaded'})
    await started
    await page.evaluate(()=>window.dispatchEvent(new Event('install-for-test')))
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller&&document.documentElement.dataset.offline==='ready')
  }finally{allow()}
  const entry=page.locator('main#content article a[href="/reference/06-03"]').first()
  await expect(entry).toBeVisible()
  const url=(await started).url()
  expect(new URL(url).pathname).toMatch(/^\/readings\/[a-f0-9]{16}\/handbook\.json$/)
  await expect.poll(()=>page.evaluate(async url=>!!await caches.match(url),url),{timeout:6500}).toBe(true)
  await page.unroute('**/handbook.json')
  await page.context().setOffline(true)
  try{
    await page.reload({waitUntil:'domcontentloaded'})
    await expect(entry).toBeVisible()
  }finally{await page.context().setOffline(false)}
})

test('a previously cached reading cannot substitute for the current text or displace a saved note',async({page,browserName})=>{
  test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Use a production cache on an isolated origin.')
  const path='/watch/07-02?mode=read'
  await page.goto(path)
  const main=page.locator('main#content')
  const answer=main.getByRole('textbox')
  const note='I need to compare torque and rotational inertia.'
  const older='An earlier edition of the pulley paragraph.'
  const ready=()=>page.waitForFunction(()=>!!navigator.serviceWorker.controller&&document.documentElement.dataset.offline==='ready')
  const chapter=main.getByRole('button',{name:'Watch from here'})
  await answer.fill(note)
  await expect(chapter).toBeVisible()
  await ready()
  const before=await main.innerText()
  await page.evaluate(async line=>{
    const name=(await caches.keys()).find(k=>k.startsWith('mechanical-mastery-public:'))!
    const box=await caches.open(name)
    const url='/films/07-02.read.json'
    const data=await (await fetch(url)).json()
    data.chapters[0].lines[0]=line
    await box.put(url,Response.json(data))
  },older)
  for(const disconnected of [false,true]){
    await page.context().setOffline(disconnected)
    try{
      await page.reload({waitUntil:'domcontentloaded'})
      await expect(answer).toHaveValue(note)
      await expect(chapter).toBeVisible()
      await expect(main).not.toContainText(older)
      expect(await main.innerText()).toBe(before)
      if(!disconnected)await ready()
    }finally{await page.context().setOffline(false)}
  }
})
