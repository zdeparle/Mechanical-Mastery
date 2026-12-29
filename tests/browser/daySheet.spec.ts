import {test,expect,type Page} from '@playwright/test'

const button=(p:Page,name:string)=>p.getByRole('button',{name,exact:true}).first()
async function setup(p:Page){
  await p.goto('/today')
  await button(p,'15 minutes').click()
  await button(p,'Start this session').click()
  await button(p,'Skip this step').click()
  await expect(button(p,'Open questions')).toBeVisible()
  const id=new URL(p.url()).searchParams.get('plan')
  if(!id)throw Error('The step has no plan')
  return {id,key:'mm2:guest:agenda:'+id+':1'}
}
async function hold(p:Page,key:string){
  await p.evaluate(key=>new Promise<void>(resolve=>{
    void navigator.locks.request(key,()=>new Promise<void>(unlock=>{
      addEventListener('release-test-step',()=>unlock(),{once:true})
      resolve()
    }))
  }),key)
}
async function pending(p:Page,key:string,n:number){
  await expect.poll(()=>p.evaluate(async key=>(await navigator.locks.query()).pending?.filter(o=>o.name===key).length,key)).toBe(n)
}
const release=(p:Page)=>p.evaluate(()=>{dispatchEvent(new Event('release-test-step'))})

test('two tabs requesting the same mix converge even when the first write is delayed',async({page:p,context})=>{
  const {key}=await setup(p)
  const q=await context.newPage()
  await q.goto(p.url())
  await expect(button(q,'Open questions')).toBeVisible()
  await hold(p,key)
  await Promise.all([button(p,'Open questions').click(),button(q,'Open questions').click()])
  await pending(p,key,2)
  await release(p)
  await expect(p).toHaveURL(/\/session\/[a-z0-9-]+$/i)
  await expect(q).toHaveURL(p.url())
  await button(p,'Ask the coach').click()
  await expect(button(q,'Next hint')).toBeVisible()
  await q.goto('/practice')
  await expect(q.locator('main a[href^="/session/"]')).toHaveCount(1)
})
test('a pending launch cannot write a new answer sheet into a skipped step',async({page:p})=>{
  const {key}=await setup(p)
  await hold(p,key)
  await button(p,'Open questions').click()
  await pending(p,key,1)
  await button(p,'Skip this step').click()
  await expect(p.locator('main h1')).toHaveText('Session set aside.')
  await release(p)
  await pending(p,key,0)
  await expect.poll(()=>p.evaluate(async key=>(await navigator.locks.query()).held?.filter(o=>o.name===key).length,key)).toBe(0)
  await p.reload()
  await expect(p.locator('main h1')).toHaveText('Session set aside.')
  await p.goto('/practice')
  await expect(p.locator('main a[href^="/session/"]')).toHaveCount(0)
})
test('a saved sheet whose agenda pointer is missing reopens with the same help and answers',async({page:p})=>{
  const {id}=await setup(p)
  const route=p.url()
  await button(p,'Open questions').click()
  await button(p,'Ask the coach').click()
  await expect(button(p,'Next hint')).toBeVisible()
  const sheet=p.url()
  // Restore exactly the on-disk state immediately before the agenda
  // write. The first commit already contains the learner’s question.
  await p.evaluate(id=>new Promise<void>((resolve,reject)=>{
    const request=indexedDB.open('mechanical-mastery-v2',2)
    request.onerror=()=>reject(request.error)
    request.onsuccess=()=>{
      const db=request.result,tx=db.transaction('entries','readwrite'),store=tx.objectStore('entries')
      const item=store.get('guest/agenda:'+id)
      item.onsuccess=()=>{
        const saved=item.result
        saved.record.value.tasks[1].sheet=''
        store.put(saved)
      }
      tx.oncomplete=()=>{db.close();resolve()}
      tx.onabort=()=>reject(tx.error)
    }
  }),id)
  await p.goto(route)
  await button(p,'Open questions').click()
  await expect(p).toHaveURL(sheet)
  await expect(button(p,'Next hint')).toBeVisible()
})
