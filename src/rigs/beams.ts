import { beam } from '../rail/model'
import { drawRail } from '../rail/draw'
import { choiceIndex, euler, ix, nonnegative, positive, range, reactions, transitionGap } from './physics'
import {
  cap,control,eq,fmt,lerp,metric,plot,level,eventGrid,pointSeries,preset,rig,select,series,source
} from './factory'
import { accent,copper,dark,gold,ink,iris,light,mint,muted,paper,slate } from './plate'
import type { Point, Values } from './types'

const beamTables=source('Illinois TAM 251, simply supported beams','https://courses.grainger.illinois.edu/tam251/fa2017/BeamDeflectionTables.pdf')
const secondMoment=source('Engineering Statics, parallel axis theorem','https://engineeringstatics.org/parallel-axis-theorem-section.html')

/** Cut immediately to the right of a possible point load. Distances in m. */
export function beamCut(load:number,a:number,x:number) {
  range(a);range(x)
  const {left,right}=reactions(nonnegative(load),1,a)
  // During a scrub 0.70 × 0.40 and a typed 0.28 differ by one
  // binary unit. Resolve the jump before computing or displaying it.
  const side=transitionGap(x,a)
  const at=side===0?a:x
  return {left,right,x:at,V:side<0?left:-right,M:side<=0?left*at:right*(1-at),peak:left*a}
}
const cutting=rig({
  id:'06-01',title:'A cut through the track',
  question:'As a cut passes the carriage load, does shear jump, bending moment jump or both?',
  instruction:'Set the cut just left of the carriage center, then just right of it. Compare cut shear and moment. At the center the reading uses the right side.',
  controls:[control('cut','Cut from left','m',.01,.99,.01),control('position','Carriage from left','m',.05,.95,.01),control('load','Carriage weight','N',0,200,5)],
  defaults:{cut:.75,position:.5,load:100},
  presets:[preset('Before the carriage',{cut:.49}),preset('At the carriage',{cut:.5}),preset('Near the right foot',{position:.85,cut:.8})],
  assumptions:'A weightless, 1 m straight rail has a pin at A and roller at B. Represent the carriage contacts by a single static vertical force at the carriage center. A coincident cut reads just to the right.',
  limit:'The single resultant predicts overall support loads. A cut between real wheels needs their individual forces. An applied couple would add a separate moment term.',
  sign:'x runs right. On the exposed right face of the left piece, positive shear points down and positive bending moment is counterclockwise.',
  sources:[source('Engineering Statics, shear and bending diagrams','https://engineeringstatics.org/graphical_method.html')],
  formula:eq`V=R_A-P\,\mathbf{1}_{x\ge a},\quad M=R_A x-P\max(0,x-a)`,
  symbols:'P is the downward load in N. a and cut x are in m. Rₐ is the upward left reaction in N. The indicator turns on at a. V is in N and M is in N·m.',
  derive:'Isolate the left part. The load enters the vertical balance as the cut crosses a, but its lever arm starts at zero. The two straight moment segments meet under the load. Their slopes equal shear.',
  counterexample:'Apply a pure couple there instead. Its finite torque makes the moment diagram jump without changing shear locally.',
  solve:({load,position:a,cut},t)=>{
    const {x,left,right,V,M,peak}=beamCut(load,a,cut*t)
    return {
      metrics:[metric('V','Cut shear','N',V),metric('M','Cut moment','N·m',M,3),metric('peak','Peak moment','N·m',peak),metric('x','Cut position','m',x,x!==a&&fmt(x,3)===fmt(a,3)?5:3),metric('left','A reaction','N',left),metric('right','B reaction','N',right)],
      plots:[
        plot('Shear across the load','Cut x','m','V','N',[pointSeries('Shear',[[0,left],[a,left],[a,-right],[1,-right]],['Inside A','Just left of the load','Just right of the load','Inside B'])],x),
        plot('Moment changes slope','Cut x','m','M','N·m',[pointSeries('Moment',[[0,0],[a,peak],[1,0]])],x)
      ],
      description:`The carriage load acts at ${fmt(a,5)} m. At ${fmt(x,5)} m on the rail, shear is ${fmt(V)} N and sagging moment is ${fmt(M,3)} N·m.`,
      feedback:load===0?'The load is off. No self-weight is included, so all reactions and cut actions vanish.':x<a?'Only support A sits on your piece. Each step right adds the same amount of moment per meter.':x===a?'Here the shear has dropped by the full load. The load has zero lever arm about this cut, so moment stays continuous at its peak.':'Both A and the carriage load act on this piece. Their resultant points down and the moment falls toward zero at B.'
    }
  },
  paint:(p,{load,position:a,cut},t,{baseline})=>{
    const {x,left,right,V,M,peak}=beamCut(load,a,cut*t)
    const X=(u:number)=>100+760*u
    const wheel=X(a),cursor=X(x)
    if(baseline) p.ghost([[X(baseline.position),67],[X(baseline.position),208]])
    if(!p.diagram) {
      p.track(76,172,808,34)
      p.foot(100,208,false,.7);p.foot(860,208,true,.7)
      p.box(wheel-52,117,104,28,p.brass(0,117,28),dark,5)
      for(const i of [-31,31]) {
        p.circle(wheel+i,154,18,p.steel(0,136,36),dark)
        p.bolt(wheel+i,154,9)
      }
      p.box(wheel-24,104,48,13,slate,dark,3)
    } else {
      p.line(100,178,860,178,light,8)
    }
    if(load) p.arrow(wheel,51,wheel,p.diagram?167:100)
    p.value(fmt(load)+' N',wheel,28,copper,29)
    const V0=339,M0=510
    for (const [pos,f,label] of [[100,left,'A'],[860,right,'B']] as const) {
      const end=p.diagram?188:270
      if(f) p.arrow(pos,end+24+f*.16,pos,end,'reaction',4)
      p.text(label+'  '+fmt(f)+' N',pos===100?116:844,p.diagram?254:280,mint,26,pos===100?'left':'right',220)
    }
    if(p.diagram) {
      p.line(100,178,cursor,178,iris,7)
      if(V) p.arrow(cursor,178,cursor,V>0?240:116,'internal',4)
      if(M) p.spin(cursor,178,41,.7,-2.4,'internal',3)
    }
    const v=(v:number)=>V0-v*.29,m=(m:number)=>M0-m*1.87
    for(const y of [V0,M0]) p.line(100,y,860,y,slate,2)
    p.text('V',51,V0,iris); p.text('M',51,M0-21,gold)
    p.path([[100,V0],[100,v(left)],[wheel,v(left)],[wheel,V0]],iris,0,'#b7b3fc29')
    p.path([[wheel,V0],[wheel,v(-right)],[860,v(-right)],[860,V0]],iris,0,'#b7b3fc29')
    p.path([[100,v(left)],[wheel,v(left)],[wheel,v(-right)],[860,v(-right)]],iris,4)
    p.path([[100,M0],[wheel,m(peak)],[860,M0]],gold,0,'#edca7520')
    p.path([[100,M0],[wheel,m(peak)],[860,M0]],gold,4)
    p.line(cursor,155,cursor,522,accent,2.5,[7,8])
    p.circle(cursor,v(V),7,accent,ink);p.circle(cursor,m(M),7,accent,ink)
    p.tag('V   '+fmt(V)+' N',290,401,iris,28)
    p.tag('M   '+fmt(M)+' N·m',681,401,gold,28)
    p.value('x   '+fmt(x,5)+' m',wheel>480?235:725,61,accent,28)
  }
})

/** Composite tee. Inputs in mm, internal area and moment in m² and m⁴. */
export function tee({flange,thickness,depth,web}:Values) {
  const b=flange/1000,h=thickness/1000,d=depth/1000,w=web/1000
  const Af=b*h,Aw=w*d,yf=d+h/2,yw=d/2
  const y=(Af*yf+Aw*yw)/(Af+Aw)
  const If=ix(b,h)+Af*(yf-y)**2,Iw=ix(w,d)+Aw*(yw-y)**2
  return {Af,Aw,yf,yw,y,If,Iw,I:If+Iw}
}
const centroid=rig({
  id:'06-02',title:'The balance line',
  question:'The top flange and stem have equal area. Is the neutral axis halfway up the whole T?',
  instruction:'Increase the top flange width from 40 to 60 mm. Compare the part areas and follow the centroid measured up from the foot.',
  controls:[control('flange','Top flange width','mm',10,75,1),control('thickness','Flange thickness','mm',2,12,1),control('depth','Stem height','mm',20,60,1),control('web','Stem width','mm',2,10,1)],
  defaults:{flange:40,thickness:5,depth:50,web:4},
  presets:[preset('Equal area',{}),preset('Broad flange',{flange:70}),preset('Plain rectangle',{flange:10,web:10})],
  assumptions:'Straight homogeneous member, fully bonded rectangular parts, constant modulus and symmetric elastic bending about a horizontal centroidal axis. Stem height excludes the flange.',
  limit:'A softer flange changes the stiffness weighting. A loose flange cannot carry the required interface shear.',
  sign:'Measure all part heights upward from the stem foot. I is the second moment of area about the horizontal centroidal axis.',
  sources:[secondMoment,source('Engineering Statics, integral properties','https://engineeringstatics.org/Chapter_10-integral-properties-of-shapes.html')],
  formula:eq`\bar y=\frac{\sum A_i y_i}{\sum A_i},\quad I=\sum (I_{i,c}+A_i d_i^2)`,
  symbols:'Each part has area Aᵢ in m², centroid yᵢ in m and local second moment Iᵢ,꜀ in m⁴. dᵢ = yᵢ − ȳ. Display units are mm, mm² and mm⁴.',
  derive:'Balance the signed area moments about the unknown line. To count bending contributions, expand the square of local height plus offset. The cross term sums to zero at each part center.',
  counterexample:'Two equal areas centered at 25 and 52.5 mm balance at 38.75 mm. The outer envelope midpoint is only 27.5 mm.',
  solve:(v,t)=>{
    const {I,y,If,Iw,Af,Aw}=tee(v)
    const offset=(v.depth+v.thickness)*t
    return {
      metrics:[metric('y','Centroid from foot','mm',y*1e3),metric('I','Centroidal I','mm⁴',I*1e12,1),metric('Af','Flange area','mm²',Af*1e6),metric('Aw','Stem area','mm²',Aw*1e6),metric('If','Flange part of I','mm⁴',If*1e12,1),metric('Iw','Stem part of I','mm⁴',Iw*1e12,1)],
      plots:[plot('Sweep a parallel reference axis','Height from foot','mm','I about line','mm⁴',[series('Whole T',0,v.depth+v.thickness,s=>(I+(Af+Aw)*(s/1e3-y)**2)*1e12)],offset)],
      description:`The axis is ${fmt(y*1e3)} mm above the base of the ${fmt(v.depth+v.thickness)} mm T. The moving reference line is at ${fmt(offset)} mm.`,
      feedback:v.flange===v.web?'The sides now line up. The pieces form one rectangle, with the balance line halfway up.':Math.abs(Af-Aw)<1e-12?'Equal areas put the axis midway between the two part centers. Look at their heights before averaging.':`The ${Af>Aw?'flange':'stem'} has more area and pulls the balance line toward its own center. The centroidal axis minimizes I among parallel axes.`
    }
  },
  paint:(p,v,t,{baseline})=>{
    const {I,y,yf,yw,Af,Aw,If}=tee(v),s=5.3,x=286,b=469,top=b-(v.depth+v.thickness)*s,j=b-v.depth*s
    const Y=(m:number)=>b-m*1000*s
    const d=p.diagram?0:62
    p.prism(x-v.web*s/2,j,v.web*s,v.depth*s,d,p.steel(x-v.web*s/2,0,v.web*s,true),light,slate)
    p.prism(x-v.flange*s/2,top,v.flange*s,v.thickness*s,d,p.brass(0,top,v.thickness*s),
      '#ffd7ae','#a86648')
    p.line(60,b,528,b,slate,2)
    p.text('0',42,b,muted,23)
    if (baseline) p.ghost([[61,Y(tee(baseline).y)],[529,Y(tee(baseline).y)]])
    const swept=lerp(b,top,t)
    p.line(62,swept,527,swept,accent,2,[7,8])
    for(const [z,color] of [[yf,copper],[yw,mint]] as const) {
      p.line(x,Y(z),550,Y(z),color,2,[6,6])
      p.circle(x,Y(z),8,color,dark,2)
    }
    p.line(65,Y(y),550,Y(y),iris,4)
    p.circle(x,Y(y),9,ink,iris,4)
    p.label('Parallel axis sweep',68,32,accent,25,'left')
    p.value('y = '+fmt((v.depth+v.thickness)*t)+' mm',68,510,accent,27,'left')
    p.label('Flange center',593,66,copper,25,'left')
    p.value(fmt(yf*1000)+' mm',593,111,ink,34,'left')
    p.label('Stem center',593,178,mint,25,'left')
    p.value(fmt(yw*1000)+' mm',593,223,ink,34,'left')
    p.label('Neutral axis',593,290,iris,25,'left')
    p.value(fmt(y*1000)+' mm',593,335,ink,34,'left')
    p.label('Flange share',593,408,light,25,'left')
    for(const [a,n,name] of [[448,Af/(Af+Aw),'A'],[493,If/I,'I']] as const) {
      p.text(name,607,a,muted,26)
      p.box(635,a-8,221,16,mint,undefined,4)
      p.box(635,a-8,n*221,16,copper,undefined,4)
      p.value(fmt(n*100,0)+'%',936,a,ink,24,'right',75)
    }
  }
})

const rail=rig({
  id:'06-03',title:'Why does the shot drift?',
  question:'The carriage reaches midspan. Which change could keep camera sag within 0.50 mm using the same rail?',
  instruction:'Compare the flat and on-edge orientations at the 0.50 m mark. Track sag at the camera, peak stress and both support reactions.',
  controls:[select('edge','Orientation','Flat','On edge'),control('position','Final camera position','m',0,1,.01),control('magnification','Sag magnification','×',1,12,1),select('flip','End order','Original','Reversed')],
  defaults:{edge:0,position:.5,magnification:10,flip:0},duration:4,
  presets:[preset('First take',{}),preset('Quarter-turn',{edge:1}),preset('True scale',{magnification:1}),preset('Near a support',{position:.13}),preset('Over the roller',{position:1})],
  assumptions:'A 1 m pin-and-roller rail, 40 × 10 mm solid steel section, E = 200 GPa, one slowly moving 100 N force at the carriage center. Ignore self-weight, shear deformation, torsion and transients. Rotate only when unloaded.',
  limit:'A channel loaded away from its shear center can twist. A short, deep beam may also deflect significantly in shear.',
  sign:'Downward sag under the carriage load is positive. Reactions are positive upward. Stress reports the extreme-fiber magnitude. Height h is vertical.',
  sources:[beamTables,source('Purdue ME 323, Craig superposition tables','https://www.purdue.edu/freeform/me323/wp-content/uploads/sites/2/2024/02/ME-323-Craig-Superposition-Tables.pdf'),secondMoment],
  formula:eq`I=\frac{bh^3}{12},\quad \delta_{a}=\frac{Pa^2(L-a)^2}{3EIL},\quad |\sigma|=\frac{M_{\max}h}{2I}`,
  symbols:'P in N at distance a from the pin. L is span, b width, h height, all in m. E in Pa. I in m⁴. M in N·m. The bending stress magnitude σ is in Pa and displayed in MPa. δ is local sag, equal to PL³/(48EI) at center.',
  derive:'Integrate bending moment over EI twice on each side and match slope and height at the force. With a = L/2 the distance product gives L⁴/16. Rotating multiplies h³ by 64 while b falls to a quarter.',
  counterexample:'A concentric square tube with identical walls maps onto itself after a 90° turn. Its bending stiffness stays the same.',
  solve:({edge,position},t)=>{
    const a=position*t,b=edge?10:40,h=edge?40:10
    const r=beam(b,h,a),lens=eventGrid(0,1,40,a,'Camera position')
    return {
      metrics:[metric('sag','Sag at camera','mm',r.sag,3),metric('stress','Peak bending stress','MPa',r.stress,3),metric('I','Section I','mm⁴',r.I,2),metric('M','Peak moment','N·m',r.M),metric('left','Pin reaction','N',r.left),metric('right','Roller reaction','N',r.right)],
      plots:[{...plot('Sag under a moving load','Camera position','m','Sag','mm',[
        lens.trace('Flat',x=>beam(40,10,x).sag),lens.trace('On edge',x=>beam(10,40,x).sag),level('Limit',.5)
      ],a),landmark:lens.landmark},
        {...plot('Deflection along the rail','Station','m','Sag','mm',[lens.trace('Current shape',r.deflection)],a),
          landmark:lens.landmark&&{...lens.landmark,label:'Load on this span'}}],
      description:`The ${b} by ${h} mm section sags ${fmt(r.sag,4)} mm at the camera, ${fmt(a,3)} m from the pin. The pin and roller carry ${fmt(r.left)} and ${fmt(r.right)} N.`,
      feedback:a===0||a===1?'At the support the ideal point load has zero lever arm. The support carries all 100 N. The shot still needs the camera at 0.50 m.':t<1?'Track camera sag as the carriage approaches its mark.':Math.abs(a-.5)>1e-9?'The camera is off its mark. Repeat the measurement at 0.50 m.':r.sag>.5?'Still outside 0.50 mm. Reversing the two ends preserves the vertical depth.':'The shot passes. Relative to flat, sag is one sixteenth and peak stress one quarter. The reactions are unchanged.'
    }
  },
  paint:(p,v,t,o)=>{
    // drawRail owns its own scale, so give it the standard illustration bounds.
    drawRail(p.c,960,540,{edge:!!v.edge,position:v.position*t,magnification:v.magnification,flip:!!v.flip,ghost:!!o.baseline,time:4*t,view:p.diagram?'diagram':'wide'})
  }
})

/** Ideal prismatic column. Inertia about the weak principal axis governs. */
export function mast({height,length,load,ends}:Values) {
  choiceIndex(ends,1);nonnegative(load)
  const h=positive(height)/1000,b=.0004/h
  const I=Math.min(ix(b,h),ix(h,b)),K=ends?2:1
  const critical=euler(200e9,I,length,K)
  return {h,b,K,I,critical,ratio:load*1000/critical}
}
const column=rig({
  id:'06-04',title:'Stand the rail on end',
  question:'The rail is stiff on edge. Will that orientation also keep an unbraced mast straight?',
  instruction:'Test 10, 20 and 40 mm section heights at fixed area. Compare the weak-axis second moment with the Euler threshold. The bow shows only a mode shape.',
  controls:[control('height','Section height','mm',10,40,.5),control('length','Mast length','m',1.5,3.5,.1),control('load','Axial load','kN',.5,8,.1),select('ends','End restraint','Pin and pin','Fixed and free')],
  defaults:{height:10,length:2,load:3,ends:0},
  presets:[preset('Original rail',{}),preset('Quarter-turn',{height:40}),preset('Square',{height:20}),preset('Free tip',{height:20,ends:1})],
  assumptions:'Perfectly straight, centrally compressed 400 mm² solid rectangle. E = 200 GPa. Both transverse directions are unbraced between ideal ends. Euler elastic onset only. Playback increases load to the setting.',
  limit:'Imperfections, eccentric loads, material yielding, unequal bracing and semi-rigid joints require more information. Euler’s threshold cannot predict a collapse shape or certify a mast.',
  sign:'Compression is positive. Critical force is the smaller of the two principal-axis predictions. K = 1 pinned at both ends and 2 fixed at the base with a free tip.',
  sources:[source('MIT 2.002, elastic buckling of slender columns, §5','https://ocw.mit.edu/courses/2-002-mechanics-and-materials-ii-spring-2004/9aebe9fc6669d928aa716a5033cc9c9f_lab_1_s04.pdf#page=5'),secondMoment],
  formula:eq`P_{\mathrm{cr}}=\frac{\pi^2 E\min(I_x,I_y)}{(KL)^2}`,
  symbols:'Critical compression P in N, modulus E in Pa, principal centroidal I in m⁴, length L in m, dimensionless effective length factor K.',
  derive:'A pinned member can bow as one half sine wave. Its curvature scales as π²/L². The destabilizing moment P times offset balances EI times curvature. A free cantilever is one half of the corresponding pinned mode of length 2L.',
  counterexample:'Rotating a 10 by 40 mm mast swaps its weak and strong directions. Without lateral guidance the weak direction is still available.',
  solve:(v,t)=>{
    const {critical,ratio,b,I,K}=mast(v),f=v.load*t,onset=transitionGap(f*1000,critical)>=0
    return {
      metrics:[metric('critical','Euler threshold','kN',critical/1000,3),metric('force','Current load','kN',f),metric('ratio','Threshold used','%',100*t*ratio,1),metric('I','Weak-axis I','mm⁴',I*1e12,1),metric('width','Implied width','mm',1000*b),metric('effective','Effective length','m',K*v.length)],
      plots:[plot('Weak-axis limit at fixed area','Section height','mm','Load','kN',[series('Euler onset',10,40,h=>mast({...v,height:h}).critical/1000,60),level('Applied',f)],v.height)],
      description:`A ${fmt(v.length)} m mast with ${v.ends?'free top':'two pins'} carries ${fmt(f)} kN. Its ${fmt(1000*b)} by ${fmt(v.height)} mm section first admits a buckling mode at ${fmt(critical/1000,3)} kN.`,
      feedback:onset?'The ideal straight state has reached its stability limit. A larger second moment in only one direction cannot suppress buckling in the other.':v.ends?'Freeing one end and fixing the other doubles effective length here. The threshold falls to a quarter of the two-pin value.':'The lower of two bending stiffnesses governs. At fixed area, equal side lengths balance those two limits.',
      warning:onset?'At or past Euler onset. The drawn mode has no computed displacement amplitude.':undefined
    }
  },
  paint:(p,v,t,{baseline})=>{
    const {b,h,critical,ratio}=mast(v)
    const bottom=450,H=230+(v.length-1.5)*66,y=bottom-H,x=243
    const shape=(z:number)=>v.ends?1-Math.cos(Math.PI*z/2):Math.sin(Math.PI*z)
    const mode=(factor:number):Point[]=>Array.from({length:51},(_,i)=>[x+factor*shape(i/50),bottom-H*i/50])
    if (baseline) p.ghost([[x-73,bottom],[x-73,bottom-230-(baseline.length-1.5)*66]])
    p.path(mode(100),iris,3,undefined,[8,8])
    const onset=transitionGap(v.load*t*1000,critical)>=0
    p.path(mode(0),slate,3,undefined,[8,6])
    const body=mode(onset?100:0)
    p.path(body,dark,27)
    p.path(body,p.diagram?light:p.steel(x-14,0,28,true),21)
    p.path(body.map(([u,r])=>[u-6,r]),light,2)
    if(v.ends) {
      p.box(x-67,bottom-7,134,31,p.steel(0,bottom-7,31),dark,5)
      for(const i of [-43,43])p.bolt(x+i,bottom+8,9)
    } else {
      p.foot(x,bottom,false,.63)
      p.at(x,y,Math.PI/2,()=>p.foot(0,0,true,.65))
    }
    const tip=body[body.length-1][0]
    if(t) p.arrow(tip,y-28-43*t,tip,y-9)
    p.value(fmt(v.load*t)+' kN',tip+36,y-34,copper,29,'left',169)
    p.dim(92,bottom,92,y,fmt(v.length)+' m')
    p.text('Mode only · arbitrary scale',235,512,iris,26,'center',420)
    const side=5,xs=679,ys=165,w=b*1000*side,d=h*1000*side
    p.prism(xs-w/2,ys-d/2,w,d,p.diagram?0:28,p.steel(xs-w/2,0,w,true),light,slate)
    p.line(xs-133,ys,xs+133,ys,h<=b?iris:slate,h<=b?4:2,[8,7])
    p.line(xs,ys-128,xs,ys+128,b<=h?iris:slate,b<=h?4:2,[8,7])
    p.value(fmt(b*1000)+' × '+fmt(h*1000)+' mm',xs,322,light,31,'center',455)
    p.label(onset?'Onset reached':'Euler threshold',xs,396,onset?copper:accent,25)
    p.value(fmt(critical/1000,3)+' kN',xs,445,ink,39)
    p.box(512,490,334,11,slate,undefined,5)
    p.box(512,490,334*cap(t*ratio),11,onset?copper:accent,undefined,5)
  },
  challenge:{
    title:'A rail becomes a mast',
    brief:'Keep the 400 mm² cross section. Fit a 2.0 m, pin-ended mast under 3.0 kN. The ideal buckling threshold must reach at least 1.5 times the applied force.',
    twist:'Remove the top guide and replace the base pin with a clamp. Use the fixed-free model at 2.0 m and reduce the service load to 1.0 kN. Keep the same 1.5 ratio.',
    answer:{height:18,length:2,load:3,ends:0},
    alternate:{height:20,length:2,load:1,ends:1},
    review:'At 18 mm height and 22.22 mm width the weak-axis threshold is 5.33 kN, above 4.50 kN. With a clamped base and free tip, a 20 mm square gives 1.645 kN against the new 1.50 kN requirement. Leaving a pin at the base would let the whole mast rotate without bending. I would measure end restraint and initial bow before trusting an elastic prediction.',
    tradeoff:'For a shallower envelope, 17.5 mm height still gives a 5.038 kN threshold. The width grows to 22.86 mm because area is fixed. With the new clamp and free tip, 19.5 mm height gives 1.564 kN. Losing half a millimeter from the square costs about 5% of its critical load.',
    check:(v,twist)=>{
      const {critical}=mast(v)
      if(v.length!==2||v.load!==(twist?1:3)||v.ends!==Number(twist))
        return {pass:false,reason:twist?'Set 2 m, 1 kN and a fixed base with a free tip.':'Start with both pins, 2 m and 3 kN. Change the section only.'}
      const pass=transitionGap(critical,v.load*1500)>=0
      return {pass,reason:pass?`The weaker direction gives ${fmt(critical/1000,3)} kN. That clears the ${fmt(v.load*1.5)} kN exercise target.`:'Compare both section dimensions. Can you raise the smaller one while holding area fixed?'}
    }
  }
})
export default [cutting,centroid,rail,column]
