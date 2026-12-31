/** Scale the original cover plates for smaller screens. Artwork stays
 * separate from live text, links, experiment controls and measurements. */
import { createCanvas,loadImage } from '@napi-rs/canvas'
import { readFileSync,writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'

const plates:[string,number,number,number[]][]=[
  ['roadster-ink',2559,1350,[560,784,920,1500]],
  ['roadster-dusk',2559,1350,[560,784,920,1500]],
  ['rail-three-quarter',2333,1356,[560,920,1500]],
  ['harbor',1800,732,[560,920]],
  ['gears',1024,792,[240,288,440,660]],
  ['piston',1024,1069,[240,288,440,660]],
  ['pump',1024,944,[240,288,440,660]],
  ['carriage',1024,755,[240,288,440,660]]
]

const folder=new URL('../../public/covers/',import.meta.url)
const check=process.argv.includes('--check')
for(const [name,w,h,sizes] of plates){
  const source=await loadImage(readFileSync(new URL(name+'.webp',folder)))
  assert.deepEqual([source.width,source.height],[w,h],name+' dimensions')
  for(const width of sizes){
    const height=Math.round(h*width/w)
    const canvas=createCanvas(width,height), c=canvas.getContext('2d')
    c.imageSmoothingEnabled=true
    c.imageSmoothingQuality='high'
    c.drawImage(source,0,0,width,height)
    const photo=name==='harbor'||name.endsWith('dusk')
    const output=canvas.toBuffer('image/webp',width===784?(photo?73:76):(photo?81:88))
    const rel=name+'-'+width+'.webp'
    const path=new URL(rel,folder)
    if(check)assert(readFileSync(path).equals(output),'Rebuild '+rel)
    else writeFileSync(path,output)
    console.log(rel,output.length)
  }
}
