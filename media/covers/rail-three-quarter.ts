/**
 * Mechanical Mastery · Night shoot, three-quarter cover plate
 *
 * Original vector construction in this folder. Proportions, threaded
 * bores, camera cage, carriage and seating refer to the project's own
 * studio assembly. The concept screens are composition references only.
 * No photography, fonts, screen pixels or downloaded artwork are used.
 *
 * Rebuild from the project root with
 * node --import tsx media/covers/rail-three-quarter.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { createCanvas, type Canvas } from '@napi-rs/canvas'
import { Burin, limit } from './rail-engrave'
import { footShadow, foundation, layOut } from './rail-stand'
import { carriage } from './rail-carriage'
import { camera } from './rail-camera'
import { lens } from './rail-optics'

export interface RailCoverOptions {
  /** Distance between the supports in drawing units. */
  span?:number
  /** Output pixels per drawing unit. */
  scale?:number
  /** Thin ivory edge where the drawing passes over the night scene. */
  keyline?:number
}

/** A continuous reserve of ivory follows the outside of the impression.
 * Use the coverage of the drawn figure before adding any cast shadow. */
function reserve(sheet:Canvas,radius:number){
  if(radius<=0)return
  const c=sheet.getContext('2d')
  const w=sheet.width,h=sheet.height
  const rgba=c.getImageData(0,0,w,h)
  const a=rgba.data
  const fringe=new Uint8ClampedArray(w*h)
  const kernel:[number,number][]=[]
  const r=Math.ceil(radius+.5)
  for(let y=-r;y<=r;y++)for(let x=-r;x<=r;x++){
    const k=limit(radius+.5-Math.hypot(x,y))
    if(k)kernel.push([x+y*w,k])
  }
  for(let i=w*r;i<w*(h-r);i++){
    const j=4*i+3
    if(!a[j]||(a[j]===255&&a[j+4]===255&&a[j-4]===255&&a[j+4*w]===255&&a[j-4*w]===255))continue
    for(const [d,k] of kernel)fringe[i+d]=Math.max(fringe[i+d],a[j]*k)
  }
  for(let i=0;i<w*h;i++){
    const j=4*i
    if(!fringe[i]||a[j+3]===255)continue
    const p=a[j+3]/255,f=fringe[i]/255*(1-p),s=p+f
    a[j]=(p*a[j]+f*250)/s
    a[j+1]=(p*a[j+1]+f*247)/s
    a[j+2]=(p*a[j+2]+f*239)/s
    a[j+3]=s*255
  }
  c.putImageData(rgba,0,0)
}

export function renderRailStudy({span=820,scale=2.25,keyline=.72}:RailCoverOptions={}){
  if(!(span>=380&&span<=950&&scale>=.25&&scale<=4&&keyline>=0&&keyline<=3))throw RangeError('Check the size of the rail plate.')
  const d=layOut(span)
  const k=Math.max(2.6,Math.min(4,1.5*scale))
  const originX=Math.floor(972-span*.46-165),originY=64
  const board=createCanvas(Math.ceil((span*.92+390)*k),Math.ceil(654*k))
  const c=board.getContext('2d')
  c.save()
  c.scale(k,k)
  c.translate(-originX,-originY)
  const tool=new Burin(c)
  foundation(tool,d)
  carriage(tool,d)
  camera(tool,d)
  lens(tool,d)
  c.restore()
  reserve(board,k*keyline)
  c.save()
  c.scale(k,k)
  c.translate(-originX,-originY)
  c.globalCompositeOperation='destination-over'
  c.lineJoin='round'
  c.lineCap='round'
  footShadow(tool,d)
  c.restore()
  const pixels=board.data()
  const W=board.width,H=board.height
  let l=W,r=0,t=H,b=0
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    if(pixels[(y*W+x)*4+3]<4)continue
    if(l>x)l=x
    if(r<x)r=x
    if(t>y)t=y
    if(b<y)b=y
  }
  const bleed=Math.max(3,Math.ceil(k/scale))
  l-=bleed
  r+=bleed+1
  t-=bleed
  b+=bleed+1
  if(l<0||r>=W||t<0||b>=H)throw Error('Drawing exceeded the sheet.')
  const width=(r-l)/k,height=(b-t)/k
  const canvas=createCanvas(Math.round(width*scale),Math.round(height*scale))
  const out=canvas.getContext('2d')
  out.imageSmoothingEnabled=true
  out.imageSmoothingQuality='high'
  out.drawImage(board,l,t,r-l,b-t,0,0,canvas.width,canvas.height)
  return {canvas,left:originX+l/k,top:originY+t/k,width,height}
}

export function renderRailPlate(options:RailCoverOptions={}){
  return renderRailStudy(options).canvas
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {canvas,left,top,width,height}=renderRailStudy()
  const target=new URL('../../public/covers/',import.meta.url)
  mkdirSync(target,{recursive:true})
  const bytes=canvas.toBuffer('image/webp',90)
  writeFileSync(new URL('rail-three-quarter.webp',target),bytes)
  console.log({left,top,width,height,pixels:[canvas.width,canvas.height],bytes:bytes.byteLength})
}
