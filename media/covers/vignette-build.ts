/**
 * Workshop and lesson vignettes, original drawings for Mechanical Mastery.
 * Rendering reads only our path constructions in this folder. The short
 * rail deliberately uses the same camera and carriage as the large cover.
 *
 *   node --import tsx media/covers/vignette-build.ts
 *   node --import tsx media/covers/vignette-build.ts --check
 *
 * No UI, titles or paper background are baked into the exported WebPs.
 */
import assert from 'node:assert/strict'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { renderRailPlate } from './rail-three-quarter'
import { gearPositions, renderGears } from './vignette-gears'
import { renderPiston } from './vignette-piston'
import { renderPump } from './vignette-pump'
import { trim } from './vignette-ink'

const plates={
  gears:renderGears,
  piston:renderPiston,
  pump:renderPump,
  carriage:()=>trim(renderRailPlate({span:571,scale:4,keyline:0}),1024)
}

function checkMesh(){
  const {pair:[wheel,pinion],theta,D,ground}=gearPositions()
  assert.ok(Math.abs(wheel.r+pinion.r-D)<1e-9,'Set the shafts one pitch-radius sum apart.')
  const phase=wheel.n*(theta-wheel.origin)+pinion.n*(theta+Math.PI-pinion.origin)
  assert.ok(Math.abs(Math.cos(phase)+1)<1e-9,'A tooth must enter a space.')
  for(const g of [wheel,pinion]){
    const touch=g.center[1]+Math.max(...g.edges.flatMap(e=>e.pts.map(q=>q[1])))
    assert.ok(Math.abs(touch-ground)<1e-7,'Both gears must rest on the table.')
  }
}

export function drawVignettes(check=false){
  checkMesh()
  const path=new URL('../../public/covers/',import.meta.url)
  if(!check)mkdirSync(path,{recursive:true})
  for(const [id,draw] of Object.entries(plates)){
    const picture=draw()
    const target=new URL(id+'.webp',path)
    const data=picture.toBuffer('image/webp',84)
    if(check)assert.ok(readFileSync(target).equals(data),'Refresh '+id+'.webp with the vignette build command.')
    else writeFileSync(target,data)
    console.log(id,picture.width+' × '+picture.height,data.length+' bytes')
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)drawVignettes(process.argv.includes('--check'))
