/** Section lining, cut to the actual outline. Adjacent parts use opposing slopes. */
import { type Pen, type Point, colors as C, path, shape, withState } from './pen'

export function section(c:Pen,pts:Point[],fill:string|CanvasGradient,spacing=13,
  slope=1,tone='#939188',outline=C.ink,width=3){
  withState(c,()=>{
    shape(c,pts,fill)
    c.clip()
    const x=pts.map(p=>p[0]),y=pts.map(p=>p[1])
    const left=Math.min(...x),right=Math.max(...x),top=Math.min(...y),base=Math.max(...y)
    const run=(base-top)*slope
    for(let i=left-Math.max(0,run);i<=right-Math.min(0,run);i+=spacing){
      path(c,[[i,top],[i+run,base]],tone,1.2)
    }
  })
  path(c,[...pts,pts[0]],outline,width)
}
