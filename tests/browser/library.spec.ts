import {chromium,test,expect} from '@playwright/test'
import {publishedFilms,screenFilm} from '../../scripts/screen-film'

const release=process.env.GITHUB_REF==='refs/heads/main'||process.env.GITHUB_BASE_REF==='main'
const live=process.env.MM_LIVE_FILMS==='1'
const list=publishedFilms()
const focus=process.env.MM_SCREEN?.split(',')

test('Explicit reading mode opens a complete scene without transferring a movie',async({page})=>{
 const fetched:string[]=[]
 page.on('request',q=>{if(q.resourceType()==='media')fetched.push(new URL(q.url()).hostname)})
 await page.goto('/watch/06-03?mode=read')
 await expect(page.locator('#watch-heading')).toHaveText('Where will the camera dip?')
 await expect(page.getByRole('button',{name:'Try in the lab'})).toBeVisible()
 await expect(page.locator('main video')).toHaveCount(0)
 expect(fetched).toEqual([])
})

// Main checks every movie with a browser that ships an H.264 decoder.
// The opt-in workstation review repeats each journey in all three engines.
if(release||live){
 if(release&&list.length!==48)throw Error('Complete the inventory before release.')
 if(!list.length||focus?.some(id=>!list.some(f=>f.id===id)))throw Error('Unknown recording.')
 test('Each released film plays, seeks and agrees with its captions and lab',async({browser,browserName,baseURL})=>{
  test.skip(release&&browserName!=='chromium','Use the Chrome installation on the release runner.')
  const selected=list.filter(e=>release||!focus||focus.includes(e.id))
  test.setTimeout(60000+selected.length*55000)
  const engine=release?await chromium.launch({channel:'chrome'}):browser
  try{
   for(const [i,entry] of selected.entries())await test.step(entry.id,async()=>{
    const page=await engine.newPage({baseURL,viewport:{width:i%2?1440:390,height:910},reducedMotion:'reduce'})
    page.setDefaultTimeout(21000)
    try{console.log(await screenFilm(page,entry,true))}
    finally{await page.close()}
   })
  }finally{if(engine!==browser)await engine.close()}
 })
}
