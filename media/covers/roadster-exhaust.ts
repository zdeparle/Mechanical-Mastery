import { diff, ink, ivory, limit, mix, norm, paper, rectangle, roundrect, sample, shade, type XY } from './rail-engrave'
import { bearing, origin, oval, spacing, type RoadPen } from './roadster-pen'
import { headerPath, pipeEnd, pipeStart, silencerTip } from './roadster-profile'
import { course } from './roadster-tube'

/** Chrome is drawn in two registers. A few continuous dark bands
 * describe reflected lines. Small cuts across them turn with the bend. */
function downpipe(b:RoadPen){
  const p=course(headerPath)
  const rnd=spacing(845396)
  const line=(h:number,w:number,a=0,z=1,c=ink)=>b.line(p.ribbon(h,a,z),w,c)
  b.stroke(headerPath,18.61)
  b.stroke(headerPath,15.69,ivory)
  line(-5.06,3.51)
  line(-6.05,.61,.023,.917,paper)
  line(-3.05,.52,0,.91)
  line(-1.67,.43,.07,.62)
  line(5.91,.72,.02,.82)
  line(4.71,.43,.07,.34)
  line(6.74,.65,.41,.98)
  line(5.18,1.11,.54,.99)
  line(3.74,.49,.39,.62)
  line(2.71,.47,.64,.933)
  line(1.23,1.82,.44,.91,ivory)
  for(let j=0;j<p.D-1;j+=1.81){
    const u=j/p.D
    const depth=.47+.24*Math.cos(u*9.1)
    const t=rnd(),v=(j+.56*t)/p.D
    b.tip(p.point(u,-7.24),p.point(v,-8.31),.6)
    b.tip(p.point(u,-4.14),p.point(v,-2.77+depth*2.8*t),.46+.17*t)
    if(rnd()<.72)b.mark(p.point(u,-2.21+1.53*rnd()),.22+.16*t)
    if(rnd()<.4)b.mark(p.point(u,-.22+1.87*rnd()),.2+.11*t)
    const low=limit(.16+1.51*(u-.32))
    b.tip(p.point(u,7.34),p.point(v,5.76-(2.3+2.48*low)*t),.47+low*.16)
    if(rnd()<low+.13)b.mark(p.point(u,2.16+2.34*rnd()),.23+.18*rnd())
  }
  line(2.81,1.39,.108,.224,ivory)
  line(.68,.94,.293,.441,ivory)
  line(-3.64,.61,.65,.83,paper)
  line(6.87,.59,.16,.37,ivory)
}

function clip(b:RoadPen,c:XY,angle:number,r:number,w:number){
  b.at(c,angle,()=>{
    b.fill(roundrect(origin,-w/2,-r,w,2*r,1.91),paper,1.31)
    b.edge([w/2-1.53,-r+.94],[w/2-1.53,r-.81],.88)
    b.edge([-w/2+1.44,-r+.92],[-w/2+1.44,r-.93],.63)
    b.fill(rectangle(origin,-w/2+.43,1.18,w-.86,r*.44),ink)
    b.edge([-w/2+.93,3.47],[w/2-.76,3.47],.58,paper)
    for(let i=0;i<4;i++)b.tip([-w/2+.62,r-.98-i*1.42],[w/2-.57,r-.98-i*1.42],.63)
    for(let i=0;i<3;i++)b.tip([-w/2+.61,-r+1.61+i*1.31],[w/2-.61,-r+1.58+i*1.31],.53)
  })
}

function port(b:RoadPen){
  const a=-.269
  b.at(pipeStart,a,()=>{
    b.fill(roundrect(origin,-4,-13.63,15.46,27.26,5.47),ink,1.45)
    b.fill(roundrect(origin,.42,-14.39,7.6,28.78,3.3),paper,1.2)
    b.edge([6.22,-12.67],[6.22,12.66],.74)
    for(let k=0;k<11;k++)b.tip([1.09,k*1.69-8.54],[5.61,k*1.69-8.54],.75)
    b.hex([4.42,-11.27],1.99)
    b.hex([4.42,11.27],1.99)
  })
  clip(b,[628.41,268.42],a,12.68,5.99)
}

function mount(b:RoadPen){
  // Static frame hanger behind the collector. Both swingarm and rear
  // spring can move independently of this support.
  b.shape('M804 373 L814 362.4 L840 388.1 L838 397 L822.1 391 Z',ink,1.07)
  b.shape('M814 374 L817 370.51 L832 388 L825 387.69 Z',ivory,.79)
  b.stroke('M808.1 372.41 L828 392 L836 392',.79,paper)
  b.stroke('M816 365.44 L837.73 388.99',.63,paper)
  b.hex([813,369.13],3.36,-.33)
  b.fill(roundrect(origin,772.73,389.9,8.71,33.46,3),ink,1.12)
  b.hex([777.13,395],3.15)
  b.hex([777.13,420.34],2.56)
}

function muffler(b:RoadPen){
  const rnd=spacing(1007361)
  const L=norm(diff(silencerTip,pipeEnd))
  b.at(pipeEnd,bearing(pipeEnd,silencerTip),()=>{
    const shape='M0 -9 C30 -11 132 -22 137 -19 L166 -12 Q170 0 166 12 L137 19 C132 22 30 11 0 9 Z'
    b.shape(shape,ivory,1.76)
    b.clipped(shape,()=>{
      const radius=(x:number)=>x<137?
        9.4+10.71*(x/137):mix(19.61,12.11,(x-137)/(L-137))
      const rows=(h:number,a=0,z=L)=>sample(88,t=>{
        const x=mix(a,z,t)
        return [x,radius(x)*h]
      })
      const band=(top:number,bot:number,colour:string)=>b.fill([...rows(top),...rows(bot).reverse()],colour)
      band(-.88,-.71,shade)
      band(-.12,.69,ink)
      band(.76,.89,ink)
      b.line(rows(-.77),.72)
      b.line(rows(-.47,36,136),.57)
      b.line(rows(-.23),.79)
      b.line(rows(-.036),.55,paper)
      b.line(rows(.16),.83,ivory)
      b.line(rows(.4,1.74,137.8),.54,paper)
      b.line(rows(.52),.77,paper)
      b.line(rows(.86),.39,paper)
      b.line(rows(-.49,140,166),1.36,ivory)
      b.line(rows(-.42,41,111),1.94,ivory)
      for(let i=0;i<98;i++){
        const x=1.14+i*1.67,r=radius(x)
        const u=rnd(),shine=limit(.6+.31*Math.cos(x*.084))
        b.tip([x,-.91*r],[x+.31,-r*(.74-.18*u)],.44+.11*u)
        if(rnd()<.62)b.mark([x,-r*(.69-.1*rnd())],.22+.12*u)
        if(rnd()<.81)b.tip([x,-.06*r],[x+.38,r*(-.18-.24*shine*u)],.47)
        if(rnd()<.62)b.mark([x,.04*r],.21+.1*u,paper)
        b.tip([x,.22*r],[x+.49,r*(.21+.32*u)],.46,ivory)
        if(rnd()<.64)b.mark([x,.59*r],.18+.13*u,paper)
        b.tip([x,.95*r],[x+.48,.71*r],.57)
      }
      // A flare in the reflected floor fades as it crosses the cone.
      b.stroke('M11 2.3 Q85 4.76 118 4.33',.71,ivory)
      b.stroke('M11 -3.37 Q84 -7.72 124 -7.85',.77,ivory)
      b.stroke('M139 1.42 L165 1.06 M138.9 6.91 L166 5.26',.63,paper)
      b.stroke('M139 -15.76 L166 -9.54 M141 -17.51 L165 -10.93',.78)
    })
    b.shape(shape,'',1.58)
    // The rolled joint, retaining seam and end of the baffle tube.
    b.shape('M134.46 -19.58 Q138.19 0 134.68 19.53 L138.33 19.26 Q141.11 0 138.02 -18.79 Z',ivory,1.12)
    b.stroke('M136.76 -18.41 Q139.74 -.12 136.37 18.88',.76)
    for(let i=0;i<12;i++)b.tip([136.49,.74+i*1.43],[139.09,.86+i*1.34],.47)
    b.fill(oval([L-.35,0],2.49,12.2),ivory,1.23)
    b.fill(oval([L+.26,0],1.24,9.33),ink,.56)
    b.stroke('M0 -8 Q2 0 0 8 M2 -8.4 Q3.93 0 2 8.4',.74)
    b.edge([4,-6.7],[4,6.51],.59)
  })
}

export function exhaust(b:RoadPen){
  mount(b)
  downpipe(b)
  port(b)
  clip(b,[777.18,409.21],-.018,11.68,7.32)
  clip(b,[835.76,398.26],-.21,11.94,7.72)
  muffler(b)
}
