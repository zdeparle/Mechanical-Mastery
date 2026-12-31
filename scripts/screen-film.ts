/** Exercise the actual progressive file, including the native caption track. */
import {readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
import type {Page} from '@playwright/test'
import type {Film,FilmInventory,FilmManifest} from '../media/types'

export function publishedFilms():FilmInventory[]{
 const manifest:FilmManifest=JSON.parse(readFileSync('public/films/manifest.json','utf8'))
 return manifest.films
}

/** Use a fresh guest context. No saved profile, grading or simulated media. */
export async function screenFilm(p:Page,asset:FilmInventory,allQuestions=false,shot?:()=>Promise<void>){
 const id=asset.id
 const film:Film=JSON.parse(readFileSync('public/films/'+id+'.json','utf8'))
 const main=p.locator('main')
 const movie=main.locator('video')
 const button=(name:string)=>p.getByRole('button',{name,exact:true})
 const ready=async(time?:number)=>{
   await p.waitForFunction(t=>{
     const v=document.querySelector<HTMLVideoElement>('main video')
     return v&&Number.isFinite(v.duration)&&v.readyState>=2&&!v.seeking&&(t===undefined||Math.abs(v.currentTime-t)<.12)
   },time,{timeout:23000})
 }
 await p.goto('/watch/'+id,{waitUntil:'domcontentloaded'})
 await movie.waitFor()
 assert.equal(await movie.locator('source').getAttribute('type'),'video/mp4',id)
 assert.ok((await movie.locator('source').getAttribute('src'))?.endsWith('/'+asset.asset),id+' source')
 await p.waitForFunction(()=>!!document.querySelector<HTMLVideoElement>('main video')?.readyState,undefined,{timeout:23000})
 assert.deepEqual(await movie.evaluate((v:HTMLVideoElement)=>[v.videoWidth,v.videoHeight,Math.round(v.duration*10)]),
   [asset.width,asset.height,Math.round(film.duration*10)],id+' picture and timing')
 await movie.evaluate((v:HTMLVideoElement)=>{v.textTracks[0].mode='hidden'})
 await p.waitForFunction(n=>document.querySelector<HTMLVideoElement>('main video')?.textTracks[0]?.cues?.length===n,film.cues.length,{timeout:16000})
 const native=await movie.evaluate((v:HTMLVideoElement)=>Array.from(v.textTracks[0].cues??[],c=>[c.startTime,c.endTime,(c as VTTCue).text] as const))
 const squash=(s:string)=>s.replace(/\s+/g,' ').trim()
 for(const [i,cue] of film.cues.entries()){
   const [start,end,label]=native[i]
   assert.ok(Math.abs(start-cue.start)<.002&&Math.abs(end-cue.end)<.002,id+' caption time '+i)
   assert.equal(squash(label),squash(cue.text),id+' caption '+i)
 }
 if(await button('Mute').count())await button('Mute').click()
 const toggle=button('Play film')
 await toggle.scrollIntoViewIfNeeded()
 const frame=await movie.boundingBox(), control=await toggle.boundingBox()
 assert.ok(frame && control && control.y>=frame.y+frame.height-1,id+' play control must leave the entire poster visible')
 await toggle.click()
 await p.waitForFunction(()=>Number(document.querySelector<HTMLVideoElement>('main video')?.currentTime)>.25)
 await button('Pause film').click()
 await ready()
 const transcript=main.locator('details').filter({has:p.locator('summary').filter({hasText:'Time-coded transcript'})})
 if(!await transcript.evaluate((d:HTMLDetailsElement)=>d.open))await transcript.locator('summary').click()
 const i=Math.max(1,film.cues.length-2)
 const line=main.locator('[data-line="'+i+'"]')
 await line.click()
 await ready(film.cues[i].start)
 assert.equal(await line.getAttribute('aria-current'),'time',id+' transcript selection')
 const caption=main.locator('.watch-captions span')
 assert.equal(squash(await caption.innerText()),squash(film.cues[i].text),id+' displayed text')
 const view=await movie.boundingBox(), subtitles=await caption.boundingBox()
 assert.ok(view && subtitles && subtitles.y>=view.y+view.height-1,id+' captions must leave the drawing unobstructed')
 const chapters=main.getByRole('navigation',{name:'Film chapters'})
 assert.equal(await chapters.locator('.watch-index-entry').count(),film.chapters.length,id+' chapters')
 assert.equal(await chapters.locator('.watch-review').count(),film.decisions.length,id+' choices')
 assert.ok(await main.evaluate(el=>el.scrollWidth<=el.clientWidth+1),id+' page width')
 await movie.press('Home')
 await ready(0)
 if(shot)await shot()
 if(allQuestions){
   for(const [index,d] of film.decisions.entries()){
     console.log('Open',d.id,'at',d.time)
     await chapters.locator('.watch-review').nth(index).click()
     await ready(d.time)
     const dialog=p.getByRole('dialog',{name:/^Question at/})
     assert.ok(squash(await dialog.innerText()).includes(squash(d.prompt)),id+' prompt '+index)
     await button('Try in the lab').click()
     await button('Compare with example').click()
     if(id==='06-03'&&Number.isFinite(d.preset.height)){
       await dialog.getByText('Can any allowed rectangle pass?',{exact:true}).waitFor()
     }else await dialog.getByText('Readings at the selected instants',{exact:true}).waitFor()
     await button('Resume film').click()
     await p.waitForFunction(t=>Number(document.querySelector<HTMLVideoElement>('main video')?.currentTime)>=t,d.resume)
     if(await button('Pause film').isVisible())await button('Pause film').click()
   }
 }
 await button('Skip to text').click()
 await main.locator('#watch-heading').waitFor()
 assert.equal(await movie.count(),0)
 return {id,seconds:film.duration,cues:native.length,chapters:film.chapters.length,labChecks:allQuestions?film.decisions.length:0}
}
