import {test,expect} from '@playwright/test'

test('an exact count checks the noun and the complete decimal before giving credit',async({page:p})=>{
  await p.setViewportSize({width:320,height:760})
  await p.goto('/courses/calc2/05#problem-4')
  const row=p.locator('#problem-4')
  const field=row.getByRole('textbox',{name:'Panels (count)'})
  await expect(row).toContainText('exact integer')
  for(const input of ['8 teeth','800%','8 strain']){
    await field.fill(input)
    await field.press('Enter')
    await expect(row.getByRole('alert')).toContainText('Check the unit')
    await expect(row.getByRole('button',{name:'Check answer'})).toBeVisible()
  }
  await field.fill('8.000000000000000001')
  await field.press('Enter')
  await expect(row.getByRole('status')).toContainText('Try again')
  await field.fill('8 panels')
  await field.press('Enter')
  await expect(row.getByRole('status')).toContainText('Correct')
  await p.reload()
  await expect(field).toHaveValue('8 panels')
  await expect(row.getByRole('status')).toContainText('Correct')
  expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
  await p.goto('/courses/calc2?view=record')
  await expect(p.locator('dt').filter({hasText:'Missed without help'}).locator('..').locator('dd')).toHaveText('1')
  await expect(p.locator('dt').filter({hasText:'Correct without help'}).locator('..').locator('dd')).toHaveText('0')
})

test('a revised check keeps a previously saved response, confidence, hint and question wording apart from the new form',async({page:p})=>{
  await p.goto('/courses')
  await p.locator('.opening-pair').waitFor()
  await p.evaluate(()=>new Promise<void>((resolve,reject)=>{
    const open=indexedDB.open('mechanical-mastery-v2',2)
    open.onerror=()=>reject(open.error)
    open.onsuccess=()=>{
      const db=open.result,tx=db.transaction('entries','readwrite')
      const put=(key:string,value:unknown)=>tx.objectStore('entries').put({
        path:'guest/'+key,record:{key,rev:'earlier',at:123,value},pending:false
      })
      const entry='coursework:practice:01:entry-763770d93ede-initial-'
      const recall='coursework:calc2:12:recall-a12f966bf787-a-'
      put(entry+'hint',true)
      put(entry+'answer',{entry:'15000%',skipped:false,confidence:'sure',helped:true})
      put(recall+'opened',{from:10,offset:0,due:0})
      put(recall+'draft',{entry:'800%',confidence:'unsure'})
      tx.oncomplete=()=>{db.close();resolve()}
      tx.onerror=()=>reject(tx.error)
    }
  }))
  await p.goto('/courses/practice/readiness?skill=2#check')
  const check=p.locator('#check')
  await check.locator('summary').filter({hasText:'Earlier prerequisite check'}).press('Enter')
  await expect(check.locator('.original-reply')).toHaveText('15000%')
  await expect(check).toContainText('Felt sure')
  await expect(check).toContainText('Hint opened')
  await expect(check.getByRole('textbox')).toHaveValue('')
  await expect(check.getByRole('button',{name:'Try the follow-up'})).toHaveCount(0)
  await p.goto('/courses/recall?round=a12f966bf787-a')
  await expect(p.locator('main')).toContainText('Unsubmitted draft')
  await expect(p.locator('main')).toContainText('Felt unsure')
  await expect(p.locator('.original-reply')).toHaveText('800%')
  await expect(p.locator('main')).not.toContainText('next correction is')
  await p.reload()
  await expect(p.locator('.original-reply')).toHaveText('800%')
})
