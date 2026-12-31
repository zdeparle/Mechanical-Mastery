import {test,expect,type Page} from '@playwright/test'
import {randomUUID} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {parseArchive} from '../../src/core/records'

const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first()
const press=(p:Page,name:string)=>button(p,name).press('Enter')
// Account requests have a 25-second deadline, including the local password check.
const accountWait={timeout:25000}
const ready=(p:Page)=>expect(p.getByText('Up to date',{exact:true})).toBeVisible(accountWait)
const person=()=>({name:'qa'+randomUUID().replaceAll('-','').slice(0,30),pass:randomUUID()})
type Student=ReturnType<typeof person>
async function signIn(p:Page,user:Student,create=false,merge=false){
  await p.goto('/account')
  if(create)await press(p,'Create')
  await p.getByLabel('Username',{exact:true}).fill(user.name)
  await p.getByLabel('Password',{exact:true}).fill(user.pass)
  if(merge)await p.getByLabel('Copy guest work into my account').check()
  await p.getByRole('form').getByRole('button',{name:create?'Create account':'Sign in',exact:true}).press('Enter')
  if(create){
    await expect(button(p,'I’ve saved it')).toBeVisible(accountWait)
    await press(p,'I’ve saved it')
  }
  await ready(p)
}
async function cleanUp(p:Page,user:Student){
  await p.goto('/account')
  await p.getByText('Remove this account',{exact:true}).press('Enter')
  await press(p,'Delete account')
  await expect(p.getByRole('dialog')).toBeVisible()
  await fits(p)
  await p.getByLabel(/I understand this can’t/).check()
  await p.getByLabel('Current password',{exact:true}).fill(user.pass)
  await press(p,'Permanently delete')
  await expect(p.getByRole('heading',{name:'Guest workspace'})).toBeVisible(accountWait)
}
async function exportWork(p:Page){
  await p.goto('/settings#data')
  const download=p.waitForEvent('download')
  await press(p,'Export my work')
  const text=await readFile(await (await download).path(),'utf8')
  return {text,entries:parseArchive(text)}
}
async function upload(p:Page,text:string){
  await p.getByLabel('Progress export').setInputFiles({name:'progress.json',mimeType:'application/json',buffer:Buffer.from(text)})
}
const fits=async(p:Page)=>{
  expect(await p.evaluate(()=>[document.documentElement,...document.querySelectorAll('dialog[open]')].every(e=>e.scrollWidth<=e.clientWidth+1))).toBe(true)
}

test.beforeEach(({baseURL})=>{
  test.skip(!baseURL||!/^http:\/\/(127\.0\.0\.1|localhost):/.test(baseURL),'Disposable accounts on local development storage only.')
  test.setTimeout(135000)
})

test.describe('Interrupted account service',()=>{
  // Intercept only the private endpoint. A worker already controlling a
  // navigation can bypass route fixtures in WebKit. The offline tests
  // below run with the real public worker enabled.
  test.use({serviceWorkers:'block'})

  test('guest preferences and an export remain available without an account service',async({page:p})=>{
    await p.setViewportSize({width:320,height:640})
    await p.route('**/api/workspace',route=>route.fulfill({json:{mode:'unavailable',user:null}}))
    await p.goto('/account')
    await expect(p.locator('#account')).toContainText('Account sync is unavailable')
    await expect(p.getByRole('form')).toHaveCount(0)
    await fits(p)
    await p.getByRole('link',{name:'Export and data controls'}).press('Enter')
    await press(p,'Dark')
    const saved=await exportWork(p)
    expect(saved.entries.find(x=>x.key==='preferences')?.value).toMatchObject({theme:'dark'})
    await expect(p.locator('html')).toHaveAttribute('data-theme','dark')
    await expect(button(p,'Check again')).toBeVisible()
    await p.unroute('**/api/workspace')
    await press(p,'Check again')
    await press(p,'Sign in or create an account')
    await expect(p.getByLabel('Keep this guest workspace separate')).toBeChecked()
  })

  test('a failed check never reports success and a late edit in another tab survives sign-out',async({page:a,context})=>{
    const user=person()
    await a.setViewportSize({width:390,height:844})
    await signIn(a,user,true)
    await a.route('**/api/workspace',route=>route.abort('failed'),{times:1})
    await press(a,'Sync now')
    await expect(a.locator('#account [role=alert]')).toBeVisible()
    await expect(a.getByText('Up to date',{exact:true})).toHaveCount(0)
    await fits(a)
    await press(a,'Sync now')
    await ready(a)
    const b=await context.newPage()
    await b.goto('/settings')
    await ready(b)
    let release!:()=>void,started!:()=>void
    const proceed=new Promise<void>(done=>{release=done}),waiting=new Promise<void>(done=>{started=done})
    await a.route('**/api/workspace',async route=>{
      if(route.request().method()==='POST'&&route.request().postDataJSON().action==='logout'){
        started()
        await proceed
      }
      await route.continue()
    })
    await press(a,'Sign out')
    await press(a,'Sign out & clear')
    try{
      await waiting
      await press(b,'Dark')
      await expect(b.locator('html')).toHaveAttribute('data-theme','dark')
      await expect(a.locator('html')).toHaveAttribute('data-theme','dark')
    }finally{release()}
    await expect(a.getByRole('heading',{name:'Guest workspace'})).toBeVisible()
    await expect(a.locator('html')).toHaveAttribute('data-theme','paper')
    await expect(a.locator('#account')).toContainText('Sign back in')
    await b.close()
    await signIn(a,user)
    await expect(a.locator('html')).toHaveAttribute('data-theme','dark')
    await cleanUp(a,user)
  })
})

test('keyboard signup keeps guest work separate. A later transfer and import identify the destination',async({page:p,browserName})=>{
  // Option+Tab includes all controls on macOS WebKit.
  const tab=()=>p.keyboard.press(browserName==='webkit'&&process.platform==='darwin'?'Alt+Tab':'Tab')
  const user=person()
  user.name='w'.repeat(20)+user.name.slice(-12)
  await p.setViewportSize({width:320,height:640})
  await p.goto('/settings#data')
  const trial={key:'minutes',at:100,value:5}
  await upload(p,JSON.stringify({app:'mechanical-mastery',schema:1,entries:[trial]}))
  await expect(p.getByRole('dialog')).toContainText('guest workspace')
  await press(p,'Merge work')
  const guest=await exportWork(p)
  expect(guest.entries.find(x=>x.key==='minutes')).toMatchObject(trial)
  await p.goto('/account')
  await button(p,'Sign in').focus()
  await tab()
  await expect(button(p,'Create')).toBeFocused()
  await p.keyboard.press('Enter')
  await tab()
  await tab()
  await expect(p.getByLabel('Username',{exact:true})).toBeFocused()
  await p.keyboard.insertText(user.name)
  await tab()
  await p.keyboard.insertText(user.pass)
  await tab()
  await tab()
  await expect(p.getByLabel('Keep this guest workspace separate')).toBeChecked()
  await expect(p.getByLabel('Keep this guest workspace separate')).toBeFocused()
  await fits(p)
  await tab()
  await expect(p.getByRole('link',{name:'How data is handled'})).toBeFocused()
  await tab()
  await expect(button(p,'Create account')).toBeFocused()
  await p.keyboard.press('Enter')
  const key=p.getByRole('dialog')
  await expect(key).toContainText('@'+user.name,accountWait)
  const original=await key.locator('code').innerText()
  await fits(p)
  await p.keyboard.press('Escape')
  await expect(button(p,'Show key again')).toBeFocused()
  await p.keyboard.press('Enter')
  await expect(button(p,'Copy recovery key')).toBeFocused()
  // Exercise the manual fallback without touching the system clipboard.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:undefined,configurable:true}))
  await p.keyboard.press('Enter')
  await expect(key.locator('code')).toBeFocused()
  expect(await key.locator('code').evaluate(el=>getSelection()?.toString()===el.textContent)).toBe(true)
  await press(p,'I’ve saved it')
  await ready(p)
  await expect(p.getByRole('heading',{name:'Your account'})).toBeFocused()
  await fits(p)
  await p.getByRole('button',{name:/Account and workshop menu/}).press('Enter')
  const menu=p.getByRole('navigation',{name:'All areas'})
  await expect(menu).toBeVisible()
  expect(await menu.evaluate(el=>{
    const {left,right}=el.getBoundingClientRect()
    return left>=0&&right<=innerWidth&&el.scrollWidth<=el.clientWidth+1
  })).toBe(true)
  await p.keyboard.press('Escape')
  await press(p,'Replace recovery key')
  await p.getByLabel('Current password',{exact:true}).fill(user.pass)
  await press(p,'Issue new key')
  await expect(key.locator('code')).toBeVisible(accountWait)
  expect(await key.locator('code').innerText()!==original).toBe(true)
  await press(p,'I’ve saved it')
  const own=await exportWork(p)
  expect(own.entries.some(x=>x.key==='minutes')).toBe(false)
  expect([user.pass,original].some(secret=>own.text.includes(secret))).toBe(false)
  await upload(p,guest.text)
  await expect(p.getByRole('dialog')).toContainText('@'+user.name)
  await fits(p)
  await p.keyboard.press('Escape')
  await expect(p.getByRole('dialog')).toHaveCount(0)
  expect((await exportWork(p)).entries.some(x=>x.key==='minutes')).toBe(false)
  await upload(p,JSON.stringify({app:'mechanical-mastery',schema:2,entries:[{...trial,value:null,rev:'gone'}]}))
  await expect(p.getByRole('dialog')).toContainText('includes deletions')
  await press(p,'Cancel')
  await press(p,'Sign out')
  await press(p,'Sign out & clear')
  await expect(p.getByRole('heading',{name:'Guest workspace'})).toBeVisible()
  expect((await exportWork(p)).entries.find(x=>x.key==='minutes')).toMatchObject(trial)
  await signIn(p,user,false,true)
  expect((await exportWork(p)).entries.find(x=>x.key==='minutes')).toMatchObject(trial)
  await upload(p,JSON.stringify({app:'mechanical-mastery',schema:2,entries:[{...trial,value:15,rev:'another',at:200},{}]}))
  await expect(p.locator('#data [role=alert]')).toContainText('incomplete')
  expect((await exportWork(p)).entries.find(x=>x.key==='minutes')).toMatchObject(trial)
  await cleanUp(p,user)
})

test('an offline hand-in, a second device and an older export keep the accepted result',async({page:a,browser,context,baseURL})=>{
  test.skip(!!baseURL?.endsWith(':5274'),'Requires the built offline shell.')
  const user=person()
  const right=await browser.newContext({baseURL,viewport:{width:1440,height:900}})
  const b=await right.newPage()
  const sync=async(p:Page)=>{
    await p.goto('/account')
    await press(p,'Sync now')
    await ready(p)
  }
  const handIn=async(p:Page,value:string)=>{
    await p.getByLabel('Centroid height').fill(value)
    await press(p,'Review answers')
    await press(p,'Submit test')
    await press(p,'Submit now')
    await expect(p.getByText('Your answers',{exact:true})).toBeVisible()
  }
  const result=async(p:Page)=>{
    const copy=await exportWork(p)
    const reports=copy.entries.filter(x=>x.key.startsWith('submit:'))
    expect(reports.length).toBe(1)
    return {rev:reports[0].rev,text:copy.text}
  }
  try{
    await a.setViewportSize({width:390,height:844})
    await signIn(a,user,true)
    await a.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker.controller)
    await context.setOffline(true)
    await a.reload({waitUntil:'domcontentloaded'})
    await expect(a.locator('#account')).toContainText('Offline')
    await expect(a.getByText('Up to date',{exact:true})).toHaveCount(0)
    await expect(a.locator('#account [role=alert]')).toHaveCount(0)
    await expect(button(a,'Replace recovery key')).toBeDisabled()
    await context.setOffline(false)
    await ready(a)
    await a.goto('/test/06')
    await press(a,'Start test · Form A')
    await press(a,'Flag for review')
    await press(a,'Next question')
    await a.getByLabel('Centroid height').fill('19.5')
    const path=new URL(a.url()).pathname
    await sync(a)
    await signIn(b,user)
    await fits(b)
    await b.goto(path)
    await expect(b.getByLabel('Centroid height')).toHaveValue('19.5')
    await a.goto(path)
    await expect(a.getByLabel('Centroid height')).toHaveValue('19.5')
    await a.waitForFunction(()=>document.documentElement.dataset.offline==='ready'&&!!navigator.serviceWorker.controller)
    await context.setOffline(true)
    await a.reload({waitUntil:'domcontentloaded'})
    await handIn(a,'19.5')
    const local=await result(a)
    await handIn(b,'8')
    await sync(b)
    const accepted=await result(b)
    expect(local.rev).not.toBe(accepted.rev)
    await context.setOffline(false)
    await ready(a)
    expect((await result(a)).rev).toBe(accepted.rev)
    // Importing the earlier speculative answer on this device must not
    // resurrect a score the server has already settled on the other one.
    await context.setOffline(true)
    await upload(a,local.text)
    await press(a,'Merge work')
    await expect(a.getByRole('dialog')).toHaveCount(0)
    expect((await result(a)).rev).toBe(accepted.rev)
    await context.setOffline(false)
    await sync(a)
    expect((await result(a)).rev).toBe(accepted.rev)
    await cleanUp(b,user)
  }finally{
    await context.setOffline(false)
    await right.close()
  }
})

test.describe('Browser connectivity hints',()=>{
  // Keep the private route observable in WebKit. The preceding hand-in
  // test uses the real offline shell and the browser's own network flags.
  test.use({serviceWorkers:'block'})
  const offline=(p:Page)=>p.evaluate(()=>{
    Object.defineProperty(navigator,'onLine',{value:false,configurable:true})
    window.dispatchEvent(new Event('offline'))
  })
  const recordRequests=async(p:Page,failFirst=false)=>{
    const methods:string[]=[]
    await p.route('**/api/workspace',route=>{
      methods.push(route.request().method())
      return failFirst&&methods.length===1?route.abort('failed'):route.continue()
    })
    return methods
  }

  test('an offline guest can check again when the browser still reports offline',async({page:p})=>{
    await p.addInitScript(()=>{Object.defineProperty(navigator,'onLine',{value:false,configurable:true})})
    const methods=await recordRequests(p)
    await p.setViewportSize({width:320,height:640})
    await p.goto('/account')
    await expect(button(p,'Check again')).toBeEnabled()
    await expect(p.getByRole('form')).toHaveCount(0)
    await fits(p)
    expect(methods).toEqual([])
    await press(p,'Check again')
    await expect(p.getByRole('form').getByRole('button',{name:'Sign in'})).toBeEnabled()
    expect(methods).toEqual(['GET'])
    expect(await p.evaluate(()=>navigator.onLine)).toBe(false)
  })

  test('Sync now verifies the session despite an offline hint and keeps edits after an expired session',async({page:p,context})=>{
    const user=person()
    await p.setViewportSize({width:390,height:844})
    await signIn(p,user,true)
    await p.goto('/settings')
    await ready(p)
    const methods=await recordRequests(p,true)
    await offline(p)
    await press(p,'Dark')
    await expect(button(p,'Sync now')).toBeEnabled()
    await press(p,'Sync now')
    await expect(p.locator('#account')).toContainText('Your work is still on this device.')
    await expect(p.locator('#account')).toContainText('1 local change')
    await fits(p)
    expect(methods).toEqual(['GET'])
    await p.getByRole('button',{name:/Account and workshop menu/}).press('Enter')
    const retry=p.getByRole('navigation',{name:'All areas'}).getByRole('button',{name:/^Sync now/})
    await expect(retry).toBeEnabled()
    await retry.press('Enter')
    await ready(p)
    await p.keyboard.press('Escape')
    expect(methods).toEqual(['GET','GET','POST'])
    expect(await p.evaluate(()=>navigator.onLine)).toBe(false)
    await offline(p)
    await press(p,'Paper')
    await context.clearCookies()
    await press(p,'Sync now')
    await expect(p.getByRole('heading',{name:'Guest workspace'})).toBeVisible()
    await expect(p.locator('#account')).toContainText('unsynced work remains in this browser')
    expect(methods).toEqual(['GET','GET','POST','GET'])
    await signIn(p,user)
    await expect(p.locator('html')).toHaveAttribute('data-theme','paper')
    await cleanUp(p,user)
  })

  test('a hidden tab can miss the online event and recover on return without idle network probes',async({page:p})=>{
    const user=person()
    await p.clock.install()
    await signIn(p,user,true)
    await p.goto('/settings')
    await ready(p)
    const methods=await recordRequests(p)
    await offline(p)
    await press(p,'Dark')
    await expect(p.locator('#account')).toContainText('1 local change')
    await p.clock.runFor(36000)
    await p.evaluate(()=>{
      Object.defineProperty(document,'hidden',{value:true,configurable:true})
      document.dispatchEvent(new Event('visibilitychange'))
      Object.defineProperty(navigator,'onLine',{value:true,configurable:true})
    })
    await p.clock.fastForward(130000)
    expect(methods).toEqual([])
    await p.evaluate(()=>{
      Reflect.deleteProperty(document,'hidden')
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await ready(p)
    expect(methods).toEqual(['GET','POST'])
    await p.clock.fastForward(180000)
    expect(methods).toEqual(['GET','POST'])
    await cleanUp(p,user)
  })

  test('a failed identity check blocks both scheduled uploads and tab-return sync until verified',async({page:p})=>{
    const user=person()
    await p.clock.install()
    await signIn(p,user,true)
    await p.goto('/settings')
    await ready(p)
    const methods=await recordRequests(p,true)
    await offline(p)
    await press(p,'Dark')
    await p.evaluate(()=>{
      Reflect.deleteProperty(navigator,'onLine')
      window.dispatchEvent(new Event('online'))
    })
    await expect(p.locator('#account [role=alert]')).toBeVisible()
    await press(p,'Paper')
    await p.clock.fastForward(180000)
    await p.evaluate(()=>{document.dispatchEvent(new Event('visibilitychange'))})
    await expect(p.locator('#account')).toContainText('1 local change')
    expect(methods).toEqual(['GET'])
    await press(p,'Sync now')
    await ready(p)
    expect(methods).toEqual(['GET','GET','POST'])
    await cleanUp(p,user)
  })
})
