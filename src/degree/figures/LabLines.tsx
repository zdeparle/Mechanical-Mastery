import {gray,ink,paper,path,red} from './Ink'

/** Endpoint tangent in SVG degrees. Use on curved paths whose last segment
 * is too short for a separate straight arrow. */
export function tip(x:number,y:number,angle:number,color=red){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    {path('M-9 -3.5 L0 0 L-9 3.5 Z',1.1,color,color)}
  </g>
}

/** Clip parallel 45-degree ruled lines to an individual convex face.
 * All coordinates stay local to the figure, including on a printed sheet. */
export function section(points:[number,number][],pitch=6,tone=gray,edge=ink,fill=paper){
  const sums=points.map(([x,y])=>x+y)
  const round=(v:number)=>Math.round(v*100)/100
  let strokes=''
  for(let b=Math.min(...sums)+pitch/2;b<Math.max(...sums);b+=pitch){
    const hits:number[]=[]
    for(let i=0;i<points.length;i++){
      const j=(i+1)%points.length
      if((sums[i]>b)===(sums[j]>b))continue
      hits.push(points[i][0]+(points[j][0]-points[i][0])*(b-sums[i])/(sums[j]-sums[i]))
    }
    if(hits.length===2){
      const [x,y]=hits
      strokes+='M'+round(x)+' '+round(b-x)+'L'+round(y)+' '+round(b-y)
    }
  }
  const border='M'+points.map(v=>v.join(' ')).join('L')+'Z'
  return <g>{path(border,1.4,edge,fill)}{path(strokes,.72,tone)}{path(border,1.4,edge)}</g>
}
