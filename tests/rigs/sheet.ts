/** Render a chapter's four machines and explanatory diagrams as a single QA sheet.
 *   node --import tsx tests/rigs/sheet.ts 06 1 > /tmp/rigs.png
 * Last argument optionally selects min, max, alternate, answer or preset number.
 */
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { loadRig } from '../../src/rigs/index'
import { resolve } from 'node:path'
const [chapter='01',progress='1',variant='default',size='630',explode='0',azimuth='24']=process.argv.slice(2)
GlobalFonts.registerFromPath(resolve('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'),'Inter')
GlobalFonts.registerFromPath(resolve('node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2'),'IBM Plex Mono')
const width=Number(size),height=Math.round(width*9/16),canvas=createCanvas(2*width+3,4*height+9)
const c=canvas.getContext('2d')
c.fillStyle='#D3D0C7'
c.fillRect(0,0,canvas.width,canvas.height)
for(let i=0;i<4;i++){
  const rig=await loadRig(chapter+'-0'+(i+1))
  const v=variant==='min'||variant==='max' ? Object.fromEntries(rig.controls.map(k=>[k.key,k[variant]])) :
    variant==='answer'||variant==='alternate'?rig.challenge?.[variant]??rig.defaults:
    rig.presets[Number(variant)]?.values??rig.defaults
  for(let j=0;j<2;j++){
    c.save()
    c.translate(j*(width+3),i*(height+3))
    c.beginPath()
    c.rect(0,0,width,height)
    c.clip()
    rig.draw(c as unknown as CanvasRenderingContext2D,width,height,v,Number(progress),{view:j?'diagram':'machine',baseline:variant==='default'?undefined:rig.defaults,explode:Number(explode),azimuth:Number(azimuth)})
    c.restore()
  }
}
process.stdout.write(canvas.toBuffer('image/png'))
