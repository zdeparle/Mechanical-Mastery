import {test,expect} from '@playwright/test'

const cases=[
  ['/lesson/07-01/text','article.reading math'],
  ['/reference','article a[href="/reference/06-03"]'],
  ['/watch/07-02?mode=read','textarea'],
  ['/math/01-02','input[type=text]'],
  ['/lab/06-03','input[aria-label="Final camera position value"]']
] as const

test('a first visit can reopen the current text, handbook, reader and lab after disconnection',async({browser,baseURL,browserName})=>{
  test.skip(browserName!=='chromium'||!!process.env.MM_TEST_URL,'Exercise the production service worker using a fresh first visit for each case.')
  test.setTimeout(90000)
  for(const [path,selector] of cases)await test.step(path,async()=>{
    const context=await browser.newContext({baseURL,viewport:{width:390,height:844},serviceWorkers:'allow',reducedMotion:'reduce'})
    try{
      const page=await context.newPage()
      const failures:string[]=[]
      const root=page.locator('main#content')
      const loaded=root.locator(selector).first()
      await page.goto(path,{waitUntil:'domcontentloaded'})
      await expect(loaded).toBeAttached({timeout:11000})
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
      expect(cached.filter(p=>!/^\/(?:assets\/[\w.-]+\.(?:css|js|woff2)|films\/(?:manifest|\d\d-\d\d\.read)\.json|handbook\.json|mark\.svg)$/.test(p))).toEqual([])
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
  await expect.poll(()=>page.evaluate(async()=>!!await caches.match('/handbook.json')),{timeout:6500}).toBe(true)
  await page.unroute('**/handbook.json')
  await page.context().setOffline(true)
  try{
    await page.reload({waitUntil:'domcontentloaded'})
    await expect(entry).toBeVisible()
  }finally{await page.context().setOffline(false)}
})
