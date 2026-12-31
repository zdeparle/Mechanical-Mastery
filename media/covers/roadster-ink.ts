/**
 * Mechanical Mastery · Roadster, side elevation for the public spread.
 *
 * Original paths, stroke work and punctures. No pixels from concept
 * screens, outside assets, decals, lettering or model renders enter
 * this plate. Its sheet coordinates are shared with the studio model.
 * Rebuild from the root with
 * node --import tsx media/covers/roadster-ink.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { createCanvas } from '@napi-rs/canvas'
import { RoadPen } from './roadster-pen'
import { crop } from './roadster-profile'
import { grounding, wheels } from './roadster-wheel'
import { drive } from './roadster-drive'
import { cycle } from './roadster-cycle'
import { exhaust } from './roadster-exhaust'
import { engine } from './roadster-power'
import { fork, head, cables } from './roadster-steering'
import { trim } from './roadster-trim'

function plate(draw:(pen:RoadPen)=>void){
  const canvas=createCanvas(crop.width*3,crop.height*3)
  const c=canvas.getContext('2d')
  c.scale(3,3)
  c.translate(-crop.x,-crop.y)
  draw(new RoadPen(c))
  c.resetTransform()
  return canvas
}

/** All three views use exactly the same transparent, uncropped
 * surround so their axle and ground locations stay in register. */
export function renderRoadsterGround(){
  return plate(grounding)
}

export function renderRoadsterInk(ground=true){
  return plate(b=>{
    if(ground)grounding(b)
    wheels(b)
    drive(b)
    cycle(b)
    cables(b)
    engine(b)
    exhaust(b)
    trim(b)
    fork(b)
    head(b)
  })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const canvas=renderRoadsterInk()
  const dir=new URL('../../public/covers/',import.meta.url)
  mkdirSync(dir,{recursive:true})
  const bytes=canvas.toBuffer('image/webp',92)
  writeFileSync(new URL('roadster-ink.webp',dir),bytes)
  console.log({width:canvas.width,height:canvas.height,bytes:bytes.byteLength})
}
