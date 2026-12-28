import {createCanvas,GlobalFonts, type Canvas} from '@napi-rs/canvas'
import type {Pen} from './pen'
import type { StudioStill } from '../stage'
import {H,W} from './pen'

export const faces = {
  'Source Serif 4': 'node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2',
  'Source Serif 4 Italic': 'node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-italic.woff2',
  'Inter': 'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
  'IBM Plex Mono': 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2',
}
let ready=false
export function registerFonts(){
  if(ready)return
  for (const [family,path] of Object.entries(faces)) {
    if(!GlobalFonts.registerFromPath(path,family))throw Error('Install the lockfile before rendering '+family)
  }
  ready=true
}

export type DrawFrame=(c:Pen,time:number,still?:StudioStill)=>void
export function studio(draw:DrawFrame, width=1920){
  registerFonts()
  const height=Math.round(width*H/W)
  const canvas=createCanvas(width,height)
  const pen=canvas.getContext('2d') as unknown as Pen
  function frame(t:number,still?:StudioStill):Canvas{
    pen.save()
    pen.scale(width/W,height/H)
    try { draw(pen,t,still) } finally { pen.restore() }
    return canvas
  }
  return {frame,width,height}
}
