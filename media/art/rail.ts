/** 06–03. A ten-part edit keyed to the recorded voice and the live carriage. */
import {type StudioStill,probePosition,travel} from '../stage'
import {beam, bendingAt, stripMoment,projection} from '../../src/rail/model'
import {
  type Pen, type Point, colors as C, W, H, field, header, mix, smooth, phase,
  box, shape, path, arrow, dot, label, opacity, withState, viewport, gradient, ticks
} from './pen'

type RailDrawing = (c: Pen, w: number, h: number, options: {
  unloaded?: boolean
  clean?: boolean; edge?: boolean; position?: number; magnification?: number; ghost?: boolean
  view?: 'wide' | 'camera' | 'diagram'; time?: number; width?: number; height?: number
})=>void

const flat = beam()
const edge = beam(10,40)
const mid = (v:number,d:number)=>v.toFixed(d)

function badge(c: Pen,text:string, x=50, y=51) {
  const width=22+text.length*15.5
  box(c,x-13,y-23,width,46,'#08090ae6',8)
  label(c,text,x,y,25,C.paper,'left','mono',width-18)
}

/** A cut end viewed along the shaft. The hatched face is the only change in orientation. */
function section(c:Pen, x:number,y:number,scale:number,angle:number, options:{dimensions?:boolean;hatch?:boolean}={}) {
  const {dimensions=false,hatch=true}=options
  withState(c,()=>{
    c.translate(x,y)
    c.rotate(angle)
    const w=40*scale,h=10*scale
    const ink=C.ink
    box(c,-w/2,-h/2,w,h,C.action)
    if(hatch)viewport(c,-w/2,-h/2,w,h,()=>{
      for(let i=-h;i<w;i+=12)path(c,[[i,0],[i+h,h]],'#33161199',1.25)
    })
    path(c,[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2],[-w/2,-h/2]],ink,3)
    path(c,[[-w/2+3,-h/2+3],[w/2-3,-h/2+3]],'#ffd4af',1.5)
    if(dimensions){
      for(const d of [-1,1]) {
        path(c,[[d*w/2,-h/2-8],[d*w/2,-h/2-66]],ink,2)
        path(c,[[w/2+8,d*h/2],[w/2+66,d*h/2]],ink,2)
      }
      arrow(c,[-w/2,-h/2-42],[w/2,-h/2-42],ink,'dimension',2.5,16)
      arrow(c,[w/2+42,-h/2],[w/2+42,h/2],ink,'dimension',2.5,16)
      withState(c,()=>{
        c.translate(0,-h/2-42); c.rotate(-angle)
        box(c,-60,-23,120,46,C.paper,3)
        label(c,'40 mm',0,0,32,ink,'center','mono')
      })
      withState(c,()=>{
        c.translate(w/2+42,0)
        c.rotate(-angle)
        c.translate(107,0)
        label(c,'10 mm',0,0,32,ink,'center','mono')
      })
    }
  })
}

/** Two softly seamed fingertips hold the part. Finger paths terminate beyond the crop. */
function hand(c:Pen,t:number){
  field(c)
  label(c,'RAIL SECTION',63,67,26,C.warm,'left','mono')
  const lift=1-smooth(t,17.55,18.35)
  withState(c,()=>{
    c.translate(lift*36,lift*118)
    c.translate(680,330);c.rotate(-.07*lift);c.translate(-680,-330)
    const glove = C.paper
    const shadow = '#d3cfc5'
    const outline = C.ink
    const fill=(f:CanvasGradient|string)=>{
      c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=outline;c.lineWidth=3.3;c.stroke()
      withState(c,()=>{
        c.clip()
        const x0=72,y0=74
        for(let i=-52;i<180;i++){
          path(c,[[x0+i*7,y0],[x0+i*7-370,760]],f===shadow?'#191a188f':'#191a182e',1.25)
        }
      })
    }
    c.beginPath()
    c.moveTo(-50,413); c.bezierCurveTo(67,389,65,307,202,248)
    c.bezierCurveTo(342,176,445,182,529,232)
    c.bezierCurveTo(571,262,601,314,583,365)
    c.bezierCurveTo(554,461,483,480,417,580)
    c.bezierCurveTo(357,642,322,717,305,850)
    c.lineTo(-60,850); fill(shadow)
    c.beginPath()
    c.moveTo(-25,405); c.bezierCurveTo(103,347,111,198,266,157)
    c.bezierCurveTo(356,133,460,150,536,186)
    c.bezierCurveTo(591,216,557,267,523,270)
    c.lineTo(428,270)
    c.bezierCurveTo(337,267,361,331,328,386)
    c.bezierCurveTo(280,457,145,511,-20,548)
    fill(glove)
    c.beginPath(); c.moveTo(427,253); c.bezierCurveTo(448,199,505,194,541,235)
    c.bezierCurveTo(543,257,527,262,512,262);c.lineTo(436,262)
    fill('#e9e5dc')
    for(let i=0;i<3;i++){
      c.beginPath(); c.moveTo(327+i*14,174); c.quadraticCurveTo(298+i*15,206,322+i*14,245)
      c.strokeStyle='#2a2c2f'; c.lineWidth=3;c.stroke()
    }
    for(let i=0;i<12;i++){
      c.beginPath();c.moveTo(92-i*4,348+i*9)
      c.bezierCurveTo(220,225+i*11,282,352+i*6,350,291+i*3)
      c.lineWidth=1.2;c.strokeStyle='#191a1878';c.stroke()
    }
    section(c,683,330,12,0)
    c.beginPath()
    c.moveTo(-36,597); c.bezierCurveTo(67,503,167,500,273,457)
    c.bezierCurveTo(411,393,461,387,529,390)
    c.bezierCurveTo(589,390,627,441,571,502)
    c.bezierCurveTo(507,573,437,565,391,628)
    c.lineTo(315,820);c.lineTo(-40,820)
    fill(glove)
    c.beginPath();c.moveTo(450,432);c.bezierCurveTo(493,397,554,408,576,437)
    c.quadraticCurveTo(586,465,548,495);c.bezierCurveTo(500,530,416,478,450,432)
    fill('#e9e5dc')
    for (let i=0;i<3;i++){
      c.beginPath();c.moveTo(352+i*14,452);c.quadraticCurveTo(343+i*14,507,387+i*14,538)
      c.strokeStyle='#24272a';c.lineWidth=3;c.stroke()
    }
    const reveal=smooth(t,17.77,18.49)
    opacity(c,reveal,()=>{
      path(c,[[443,141],[443,114],[923,114],[923,247]],C.grey,2)
      arrow(c,[443,114],[923,114],C.ink,'dimension',2.5,16)
      label(c,'40 mm',683,70,40,C.ink,'center','mono')
      path(c,[[939,270],[1016,270]],C.grey,2);path(c,[[939,390],[1016,390]],C.grey,2)
      arrow(c,[993,270],[993,390],C.ink,'dimension',2.5,16)
      label(c,'10 mm',1020,330,38,C.ink,'left','mono')
    })
    opacity(c,smooth(t,18.9,19.6),()=>{
      label(c,'400 mm²',863,476,60,C.ink,'center','display')
      label(c,'CROSS-SECTIONAL AREA',863,535,26,C.warm,'center','mono')
    })
  })
}

function gauge(c:Pen,t:number, draw:RailDrawing, still?:StudioStill) {
  field(c)
  const x=travel(t,10,14.47)
  const result=beam(40,10,x)
  const sag=result.sag
  if(still)still.draw(c)
  else draw(c,W,H,{position:x,magnification:10,time:t})
  badge(c,'Sag ×10',1038,54)
  const anchor=still?.anchors.cut??[x,.62]
  const xx=anchor[0]*W,yy=anchor[1]*H
  const px=xx+77,py=yy+73
  const line:Point[]=[[xx,yy],[px-17,py],[px,py]]
  path(c,line,'#151919b4',7)
  path(c,line,C.paper,3.1)
  dot(c,xx,yy,8,C.paper)
  box(c,px+5,py-29,222,58,'#0e1218c4',4)
  label(c,mid(sag+1e-12,2)+' mm',px+20,py,41,C.paper,'left','mono')
  badge(c,'1.000 m   /   100 N',65,54)
  opacity(c,smooth(t,14.86,15.58),()=>{
    box(c,740,92,458,77,'#191a18ed',5)
    label(c,'Shot limit',764,130,31,C.paper)
    label(c,'0.50 mm',1172,130,39,C.warning,'right','mono')
  })
}

/** Same 100 N, same scale on both diagrams. No gauge until the prediction has been made. */
function compare(c:Pen,t:number) {
  field(c)
  const moment=smooth(t,39.23,40.04)
  const showSection=smooth(t,42.07,42.76)
  header(c,'100 N at midspan',showSection>.5?'Where is the metal?':'The reactions stay the same')
  for(let side=0;side<2;side++){
    const cx=side?947:333
    const q=side?edge:flat
    opacity(c,1-showSection,()=>{
      const x0=cx-245
      const scale=34.3
      const y=(a:number)=>294+q.deflection(a)*scale
      const points:Point[]=Array.from({length:99},(_,i)=>[x0+490*i/98,y(i/98)])
      path(c,[[x0-5,294],[x0+495,294]],C.steel,2,[10,8])
      const rollIn=smooth(t,30.11,31.1)
      path(c,points.map(([x,a])=>[x,mix(294,a,rollIn)]),side?C.warm:C.ink,side?19:7)
      arrow(c,[cx,198],[cx,mix(294,y(.5),rollIn)-18],C.warm,'load',5,22)
      label(c,'100 N',cx-28,211,29,C.warm,'right','mono')
      for(const d of [0,1]){
        const x=x0+490*d
        arrow(c,[x,396],[x,310],C.teal,'reaction',5,20)
        opacity(c,smooth(t,36.23,38.2),()=>label(c,(d?q.right:q.left)+' N',x,428,31,C.teal,'center','mono'))
      }
      opacity(c,moment,()=>label(c,'M = '+q.M+' N·m',cx,464,31,C.violet,'center','mono'))
    })
    opacity(c,showSection,()=>{
      section(c,cx,338,7.8,side*Math.PI/2)
      path(c,[[cx-228,338],[cx+228,338]],C.ink,4,[15,11])
      for(const sign of [-1,1]){
        const y=338+sign*(side?127:31.75)
        dot(c,cx,y,9,C.ink);dot(c,cx,y,6,C.paper)
      }
    })
    label(c,side?'On edge':'Flat',cx,546,42,C.ink,'center','display')
  }
  path(c,[[640,170],[640,561]],C.rule,2)
  opacity(c,1-showSection,()=>label(c,'Vertical sag ×70  ·  Schematic thickness',640,605,24,C.grey,'center','mono'))
}

function patches(c:Pen,t:number){
  field(c)
  const p=smooth(t,60.79,63.8), q=smooth(t,64.55,65.78), moment=smooth(t,66.72,67.93)
  header(c,'Fixed curvature','Follow two equal areas')
  const y0=362
  path(c,[[60,y0],[675,y0]],C.grey,3,[15,8])
  label(c,'Neutral axis',67,y0-28,26,C.grey,'left','mono')
  for(const sign of [-1,1]){
    const base=y0+sign*75
    const cy=y0+sign*75*(1+p)
    opacity(c,.4*p,()=>{
      box(c,235,base-10,205,20,C.grey,2)
      path(c,[[235,base],[440,base]],C.grey,1.5,[5,5])
    })
    box(c,235,cy-10,205,20,sign<0?C.warm:C.teal,3)
    box(c,235,cy-11,205,5,C.paper,2)
    arrow(c,[479,y0],[479,cy],C.grey,'dimension',2.5,13)
    label(c,p<.01?'y':p>.99?'2y':(1+p).toFixed(1)+'y',500,(y0+cy)/2,28,C.ink,'left','mono')
    opacity(c,q,()=>{
      const end=218
      const x=end-76*(1+p)
      arrow(c,[sign<0?x:end,cy],[sign<0?end:x,cy],sign<0?C.warm:C.teal,'internal',5,21)
    })
  }
  const x=712
  label(c,'dA',x,244,46,C.ink,'left','display')
  label(c,'Same tiny area',x+113,244,32,C.grey)
  opacity(c,q,()=>{
    label(c,'× 2',x,325,44,C.warm,'left','display')
    label(c,'Force per patch',x+113,325,32,C.grey)
  })
  opacity(c,moment,()=>{
    label(c,'× 2',x,406,44,C.grey,'left','display')
    label(c,'Lever arm',x+113,406,32,C.grey)
  })
  opacity(c,smooth(t,68.86,69.81),()=>{
    path(c,[[x,466],[1180,466]],C.grey,2)
    label(c,'× 4',x,530,47,C.teal,'left','display')
    label(c,'Bending moment',x+113,530,32,C.ink)
  })
}

function integrate(c:Pen,t:number) {
  field(c)
  header(c,'On edge   /   10 × 40 mm','Add the strips')
  const sample=stripMoment(10,40,32,0)
  const reveal=smooth(t,71.76,75.95)*sample.strips.length
  let total=0
  for (const [i,s] of sample.strips.entries()){
    const y=184+12*i
    const p=phase(reveal-i)
    const h=10
    box(c,125,y,96,h,C.rule)
    const color=i<16?C.warm:C.teal
    opacity(c,p,()=>{
      box(c,125,y,96,h,color)
      box(c,255,y,s.contribution/4600*343,h,color)
    })
    total+=s.contribution*p
  }
  path(c,[[55,375],[598,375]],C.ink,2,[9,8])
  label(c,'y = 0',47,399,22,C.ink,'left','mono')
  label(c,'Strip contribution to I',254,593,25,C.grey,'left','mono')
  label(c,'I = ∫ y² dA',706,234,69,C.warm,'left','display')
  label(c,'Second moment of area',706,319,37,C.ink,'left','display')
  path(c,[[706,373],[1187,373]],C.rule,2)
  label(c,'Running sum',706,437,31,C.grey)
  label(c,Math.round(total).toLocaleString('en-US')+' mm⁴',706,510,59,C.ink,'left','mono',506)
}

function rotate(c:Pen,t:number,brief=false){
  field(c)
  const p=brief?smooth(t,27.8,29.7):smooth(t,80.62,83.5)
  header(c,brief?'Unloaded':'Rectangle   /   Centroidal axis',brief?'A quarter turn':'Count both dimensions')
  section(c,341,363,8.7,p*Math.PI/2,{dimensions:true})
  if(brief) {
    label(c,Math.round(p*90)+'°',813,316,109,C.ink,'center','display')
    label(c,'400 mm²',813,441,52,C.teal,'center','mono')
    label(c,'Same area',813,507,33,C.grey,'center')
    return
  }
  label(c,'I  =',663,258,60,C.ink,'left','display')
  label(c,'b',834,218,61,C.teal,'center','display')
  label(c,'h³',913,218,61,C.violet,'center','display')
  path(c,[[796,258],[951,258]],C.ink,3)
  label(c,'12',874,305,50,C.ink,'center','display')
  opacity(c,1-smooth(p,0,.2)+smooth(p,.8,1),()=>{
    label(c,p>.5?'b = 10 mm':'b = 40 mm',768,384,35,C.teal,'left','mono')
    label(c,p>.5?'h = 40 mm':'h = 10 mm',768,442,35,C.violet,'left','mono')
  })
  opacity(c,smooth(t,81.05,81.91),()=>label(c,'4³',842,538,65,C.violet,'center','display'))
  opacity(c,smooth(t,82.6,83.87),()=>label(c,'¼ ×',758,538,62,C.teal,'right','display'))
  opacity(c,smooth(t,84.54,85.56),()=>label(c,'= 16',918,538,70,C.ink,'left','display'))
}

function predict(c:Pen,t:number){
  field(c)
  header(c,'Center deflection','How far will it drop?')
  const reveal=smooth(t,94.31,94.71)
  const work=smooth(t,92.03,94.11)
  for(let i=0;i<16;i++){
    const x=62+i*34
    box(c,x,236,29,89,C.rule,3)
    box(c,x,236,29,89,i===0?C.warm:C.grey,3)
    box(c,x,409,29,89,C.rule,3)
    if(i===0)opacity(c,work,()=>box(c,x,409,29,89,C.warm,3))
  }
  label(c,'3.125 mm',692,280,61,C.ink,'left','mono')
  opacity(c,1-reveal,()=>label(c,'? mm',692,453,61,C.warm,'left','mono'))
  opacity(c,reveal,()=>label(c,edge.sag.toFixed(3)+' mm',692,453,61,C.warm,'left','mono'))
  label(c,'Flat',62,195,30,C.grey)
  label(c,'On edge',62,368,30,C.grey)
  label(c,'16× the bending stiffness',62,571,38,C.ink,'left','display')
  opacity(c,work,()=>label(c,'3.125 ÷ 16',692,571,35,C.warm,'left','mono'))
}

function challenge(c:Pen,t:number) {
  field(c)
  header(c,'Solid rectangular section','Will it clear the bracket?')
  const size=9
  const y=378,x=343
  const p=smooth(t,113.21,115.38)
  const d=mix(21,12,p)*size
  const closed=smooth(t,119.66,121.05)
  const h=mix(40,24,closed)
  const w=400/h
  for(const sign of [-1,1]){
    const dy=y+sign*d
    const by=sign>0?dy:dy-29
    box(c,70,by,531,29,C.ink,3)
    for(let i=0;i<21;i++)path(c,[[72+i*25,by+23],[87+i*25,by+6]],C.rule,3)
    box(c,70,sign>0?dy:dy-3,531,3,C.action)
  }
  const drawHeight=h*size
  box(c,x-w*size/2,y-drawHeight/2,w*size,drawHeight,C.rule,2)
  if(drawHeight/2>d){
    for(const sign of [-1,1]){
      const excess=drawHeight/2-d
      box(c,x-w*size/2,sign<0?y-drawHeight/2:y+d,w*size,excess,C.action)
    }
  }
  arrow(c,[629,y-d],[629,y+d],C.ink,'dimension',3,19)
  opacity(c,p,()=>label(c,Math.round(2*d/size)+' mm',669,y,37,C.ink,'left','mono'))
  label(c,'MAX SAG',916,241,26,C.grey,'left','mono')
  label(c,'0.50 mm',916,300,48,C.ink,'left','display')
  label(c,'FIXED AREA',916,405,26,C.grey,'left','mono')
  label(c,'400 mm²',916,464,48,C.ink,'left','display')
  opacity(c,closed,()=>label(c,'Width = area ÷ height',343,579,32,C.warm,'center','display'))
}


/** A vertical level-camera shift is a change of projection, not a tilting horizon.
 * Subframe samples integrate a short shutter while the nearby windows cross the lens. */
function lens(c:Pen,draw:RailDrawing,t:number,turned:boolean,begin:number,end:number,guides=true){
  const center=travel(t,begin,end)
  const samples=t>begin&&t<end?5:1
  for(let i=0;i<samples;i++){
    const a=travel(t+(i-(samples-1)/2)/(samples*48),begin,end)
    withState(c,()=>{
      c.globalAlpha=1/(1+i)
      draw(c,W,H,{edge:turned,view:'camera',position:a,magnification:10,clean:true,time:t})
    })
  }
  if(!guides)return
  const model=beam(turned?10:40,turned?40:10,center)
  const y0=H*.438
  const y=y0+projection(model.sag,W)
  if(turned){
    const original=y0+projection(beam(40,10,center).sag,W)
    path(c,[[.09*W,original],[.91*W,original]],C.warning,3,[8,6])
    if(t>end){
      box(c,150,original-57,158,43,'#071324df',2)
      label(c,'First run',229,original-35,24,C.paper,'center','mono')
    }
  }
  if(model.sag>1.65){
    arrow(c,[540,y0],[540,y],C.paper,'dimension',3,11)
  }
  box(c,92,y0+20,209,48,'#191a18ef',3)
  label(c,'Zero guide',196,y0+43,27,C.paper,'center','mono')
  const text=t<95?'100 mm field   /   Roof 300 mm away':'The 90° Fix'
  if(t<95)badge(c,text,134,86)
  else{
    box(c,106,72,395,73,'#191a18ef',3)
    label(c,text,132,108,48,C.paper,'left','display')
    opacity(c,smooth(t,96.53,96.83),()=>{
      box(c,672,444,491,138,'#191a18ed',2)
      label(c,'Camera drop',706,482,28,C.fog,'left','mono')
      label(c,model.sag.toFixed(2)+' mm',706,537,48,C.paper,'left','mono')
      label(c,'≤ 0.50 mm',1130,539,28,C.fog,'right','mono')
    })
  }
}

function opening(c:Pen,t:number,draw:RailDrawing,still:StudioStill|undefined){
  if(t<2.86) {
    field(c)
    still?.draw(c)
    path(c,[[63,75],[111,75]],C.action,4)
    label(c,'MECHANICS OF MATERIALS',127,75,22,C.grey,'left','mono')
    label(c,'Why does',58,163,77,C.ink,'left','display')
    label(c,'the shot',58,243,77,C.ink,'left','display')
    label(c,'drift?',58,325,83,C.ink,'left','italic')
    if(still&&t<.36){
      const [ax,ay]=still.anchors.wheel
      const x=ax*W,y=ay*H,r=107,cx=1110,cy=165
      opacity(c,1-smooth(t,.01,.29),()=>{
        path(c,[[x+6,y+4],[cx,cy]],C.ink,2)
        withState(c,()=>{
          c.beginPath();c.arc(cx,cy,r,0,2*Math.PI);c.clip()
          c.translate(cx,cy);c.scale(3.9,3.9);c.translate(-x,-y-5)
          still.draw(c)
        })
        c.beginPath();c.arc(cx,cy,r,0,2*Math.PI)
        c.strokeStyle=C.ink;c.lineWidth=3;c.stroke()
        dot(c,x+6,y+4,6,C.warm)
      })
    }
    label(c,'1.000 m span',1150,600,30,C.grey,'right','mono')
    label(c,'Sag ×1',493,600,30,C.grey,'left','mono')
    const p=smooth(t,1.92,2.85)
    const width=mix(350,W,p), height=width*H/W
    const x=mix(63,0,p), y=mix(395,0,p)
    viewport(c,x,y,width,height,()=>{
      c.scale(width/W,width/W)
      lens(c,draw,t,false,2.86,4.7,false)
    })
    return
  }
  lens(c,draw,t,false,2.86,4.7)
}

const signed=(stress:number)=>(Math.abs(stress)<.0005?'':stress>0?'+':'−')+Number(Math.abs(stress).toFixed(3))+' MPa'
function hatching(c:Pen,x:number,y:number,w:number,h:number){
  viewport(c,x,y,w,h,()=>{
    box(c,0,0,w,h,C.paper)
    for(let i=-h;i<w;i+=11)path(c,[[i,0],[i+h,h]],C.ink,1.6)
  })
  path(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]],C.ink,3)
}

/** One physical y scale for the cut and the adjoining stress diagram.
 * Compression is negative to the left, tension positive to the right. */
function cutStress(c:Pen,model:typeof flat,w:number,h:number,cx:number,sx:number,cy:number,mm:number,perMPa:number,r:number){
  const half=mm*h/2
  const d=perMPa*model.stress
  const x0=cx-w*mm/2
  hatching(c,x0,cy-half,w*mm,half*2)
  path(c,[[sx,cy-half-21],[sx,cy+half+21]],C.ink,2.8)
  for(const sign of [-1,1]){
    const tip=sx+sign*d,end=cy+sign*half
    const tri:Point[]=[[sx,cy],[tip,end],[sx,end]]
    shape(c,tri,sign<0?'#191a1820':'#191a180a',C.ink,2.4)
    for(let step=1;step<8;step++){
      const dy=half*sign*step/8
      path(c,[[sx,cy+dy],[sx+sign*d*step/8,cy+dy]],C.ink,1.3)
    }
  }
  path(c,[[x0-13,cy],[sx+d+16,cy]],C.ink,2,[10,7])
  const y=cy-half*r
  const sigma=bendingAt(model,.5,.5,h/2*r)
  const x=sx+sigma*perMPa
  path(c,[[x0-7,y],[x,y]],C.paper,6)
  path(c,[[x0-7,y],[x,y]],C.warm,3)
  dot(c,x,y,10,C.paper);dot(c,x,y,7,C.warm)
  return {sigma,y,x}
}

function inspection(c:Pen,t:number,still:StudioStill|undefined){
  field(c)
  still?.draw(c)
  label(c,'ANALYTICAL BENDING MODEL',55,65,23,C.grey,'left','mono')
  label(c,'On edge',55,128,55,C.ink,'left','display')
  label(c,'Sag ×10',55,590,26,C.grey,'left','mono')
  box(c,646,0,W-646,H,C.paper)
  path(c,[[646,62],[646,604]],C.rule,2)
  const r=probePosition(t)
  const {sigma,y}=cutStress(c,edge,10,40,759,1064,337,7,14,r)
  if(still){
    const [a,b]=still.anchors.cut
    const xx=a*W,yy=b*H,base=yy-9.35*r
    const q=smooth(t,45.35,46.37)
    opacity(c,q,()=>{
      path(c,[[xx,yy-16],[xx,yy+16]],C.ink,3)
      path(c,[[xx,base],[xx+54,base+115],[617,base+115],[699,y]],C.grey,1.9,[6,6])
      dot(c,xx,base,6,C.warm)
      opacity(c,1-smooth(t,51.56,52.4),()=>label(c,'Cut',xx+52,base+146,29,C.ink,'left','display'))
    })
  }
  label(c,'Midspan cut',692,68,47,C.ink,'left','display')
  label(c,'Compression (−)',883,151,32,C.ink)
  label(c,'Tension (+)',945,533,32,C.ink)
  opacity(c,smooth(t,51.96,52.83),()=>{
    label(c,'Neutral axis',227,573,36,C.ink,'left','display')
    path(c,[[458,569],[583,569],[705,337]],C.ink,2)
  })
  label(c,signed(sigma),698,597,43,C.warm,'left','mono')
}

function surfaceStress(c:Pen,t:number){
  field(c)
  const r=smooth(t,104.07,106.47)
  const atSurface=t>=106.47
  header(c,'Same 25 N·m moment   /   Common scales',atSurface?'Peak bending stress':'From the axis to the surface')
  for(const i of [0,1]){
    const m=i?edge:flat,h=i?40:10,w=400/h
    const x0=i*612
    label(c,i?'On edge':'Flat',317+x0,195,36,C.ink,'center','display')
    const {sigma}=cutStress(c,m,w,h,174+x0,471+x0,344,5.65,2.93,r)
    label(c,signed(sigma),317+x0,507,38,C.warm,'center','mono')
  }
  path(c,[[642,174],[642,536]],C.rule,2)
  label(c,atSurface?'|σ| = M c / I':'σ = −M y / I',58,591,43,C.ink,'left','display')
  opacity(c,smooth(t,106.47,107.29),()=>{
    label(c,'c   5 → 20 mm',466,591,33,C.ink,'left','mono')
  })
  opacity(c,smooth(t,108.63,109.85),()=>{
    label(c,'4 ÷ 16 = ¼',929,591,44,C.warm,'left','display')
  })
}

export function railFrame(c:Pen,t:number,draw:RailDrawing,still?:StudioStill) {
  field(c)
  if(t<6.92)opening(c,t,draw,still)
  else if(t<10){
    if(still)still.draw(c)
    else draw(c,W,H,{position:.5,magnification:10})
    badge(c,'Sag ×10',1038,68)
  }
  else if(t<17.56)gauge(c,t,draw,still)
  else if(t<21.29)hand(c,t)
  else if(t<31.9){
    if(still)still.draw(c)
    else if(t>=27.94&&t<29.39){rotate(c,t,true);return}
    else draw(c,W,H,{position:.5,edge:t>=29.39,magnification:10,unloaded:t>=26.1&&t<30.64})
    if(still&&t>26.1&&t<30.64){
      opacity(c,smooth(t,26.1,26.72)-smooth(t,30.07,30.64),()=>{
        for(const [a,b] of still.anchors.rollers){
          path(c,[[a[0]*W,a[1]*H],[b[0]*W,b[1]*H]],C.grey,2,[6,7])
        }
      })
    }
    const test=t<25?'CENTER MARK':t<26.1?'DEMONSTRATION':t<27.94?'LIFT THE CARRIAGE':t<29.39?'TURN THE UNLOADED RAIL':t<30.64?'RESEAT THE CARRIAGE':'RESET LENS HEIGHT'
    label(c,test,60,65,25,C.warm,'left','mono')
    if(t<26.1||t>30.64)label(c,'Sag ×10',1200,65,25,C.grey,'right','mono')
  }
  else if(t<35.69)lens(c,draw,t,true,31.9,33.56)
  else if(t<45)compare(c,t)
  else if(t<57)inspection(c,t,still)
  else if(t<71.95)patches(c,t)
  else if(t<77)integrate(c,t)
  else if(t<87)rotate(c,t)
  else if(t<95)predict(c,t)
  else if(t<101.17)lens(c,draw,t,true,95,96.54)
  else if(t<112.5)surfaceStress(c,t)
  else if(t<121.4)challenge(c,t)
  else {
    still?.draw(c)
    label(c,'Next shot',57,156,61,C.ink,'left','display')
    path(c,[[58,225],[373,225]],C.ink,2)
    for(const [i,[text,v]] of [['Height limit','24 mm'],['Solid area','400 mm²'],['Sag limit','0.50 mm']].entries()){
      label(c,text,59,271+i*120,26,C.grey)
      label(c,v,59,316+i*120,36,C.warm,'left','mono')
    }
    label(c,'Sag ×10',1170,603,25,C.grey,'right','mono')
  }
}
