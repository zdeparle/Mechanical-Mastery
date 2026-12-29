import {test,expect} from '@playwright/test'
import {getItem} from '../../src/bank'
import {guideFor} from '../../src/course/coach'
import {answer} from '../recovery/examples'

test('a revised comparison preserves the earlier answer and two open tabs agree on the new choice',async({page:p,context})=>{
  const id='07-03'
  const guide=await guideFor(id)
  const original=guide!.probes.find(q=>q.topic==='frequency-period')!
  const revised=guide!.probes.find(q=>q.topic==='mode-mass')!
  const miss=answer(await getItem(id,'exam',0),1,{error:'inversion'})
  await p.setViewportSize({width:360,height:800})
  await p.goto('/settings')
  await expect(p.getByRole('button',{name:'Export my work'})).toBeVisible()
  const rows=[
    {key:'answer:'+miss.id,value:miss},
    {key:'coach:'+id+':'+miss.id,value:{probe:original.id,choice:'b',checked:true}}
  ]
  await p.evaluate(entries=>new Promise<void>((resolve,reject)=>{
    const request=indexedDB.open('mechanical-mastery-v2',2)
    request.onerror=()=>reject(request.error)
    request.onsuccess=()=>{
      const db=request.result
      const tx=db.transaction('entries','readwrite')
      for(const {key,value} of entries)tx.objectStore('entries').put({
        path:'guest/'+key,record:{key,value,rev:'earlier-recommendation',at:1},pending:false
      })
      tx.oncomplete=()=>{db.close();resolve()}
      tx.onabort=()=>reject(tx.error)
    }
  }),rows)
  const path='/repair/'+id
  await p.goto(path)
  const old=p.locator('details').filter({hasText:'Earlier comparisons on this answer'})
  await expect(p.getByRole('group',{name:revised.question})).toBeVisible()
  await expect(p.getByRole('button',{name:'Compare my reasoning'})).toBeDisabled()
  await old.locator('summary').press('Enter')
  await expect(old).toContainText(original.question)
  await expect(old).toContainText(original.other)
  await expect(old).toContainText(original.explanation)
  await expect(p.getByText(revised.explanation)).toHaveCount(0)
  const q=await context.newPage()
  await q.goto(path)
  const second=q.getByRole('radio',{name:revised.right})
  await expect(second).not.toBeChecked()
  await p.getByRole('radio',{name:revised.right}).press('Space')
  await expect(second).toBeChecked()
  await q.getByRole('button',{name:'Compare my reasoning'}).press('Enter')
  await expect(p.getByText(revised.explanation,{exact:true})).toBeVisible()
  await expect(p.getByRole('radio',{name:revised.right})).toBeDisabled()
  await p.reload()
  await expect(p.getByText(revised.explanation,{exact:true})).toBeVisible()
  await p.getByRole('button',{name:'Try the comparison again'}).press('Enter')
  await expect(second).not.toBeChecked()
  await old.locator('summary').press('Enter')
  await expect(old).toContainText(original.other)
  await expect(p.locator('main')).toContainText(miss.grade.feedback)
  expect(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1)
})
