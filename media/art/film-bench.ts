import { Plate } from '../../src/rigs/plate'
import { field, header, type Pen } from './pen'

/** Close-ups share the line weights and sign conventions of the interactive
 * drawings. Use their primitives at unit scale on the 1280 × 720 film page.
 * The region below y = 624 belongs to the optional caption track.
 */
export function sheet(c:Pen,category:string,title:string){
  field(c)
  const p=new Plate(c,960,540,{view:'diagram'})
  header(c,category,title)
  return p
}
