import {arrow,axis,circle,drawing,gray,hatch,ink,inside,label,motion,paper,path,rect,red,span,wash,type Drawing} from '../../figures/Ink'
import {spec,type AssemblyResult,type Condition,type Observation,type Selection} from './model'

const number=(v:number,p=2)=>v.toFixed(p).replace(/^-/,'−')
const signed=(v:number,p=0)=>(v>0?'+':'')+number(v,p)
const sequence=(n:number,paint:(i:number)=>React.ReactNode)=>
  Array.from({length:n},(_,i)=><g key={i}>{paint(i)}</g>)
const round=(v:number)=>Math.round(v*1000)/1000

/** End view. The tooth marks are schematic, the pitch circle is to scale. */
function wheel(x:number,y:number,teeth:number,r:number,bore:number){
  function point(i:number,radius:number){
    const a=i*2*Math.PI/teeth
    return round(Math.sin(a)*radius)+' '+round(-Math.cos(a)*radius)
  }
  let outline='M'+point(-.5,r-4)
  for(let i=0;i<teeth;i++)outline+=' L'+point(i-.30,r-4)+' L'+point(i-.22,r-.75)+' L'+point(i+.22,r-.75)+' L'+point(i+.30,r-4)
  return <g transform={'translate('+x+' '+y+')'}>
    {path(outline+' Z',1.25,ink,wash)}
    {circle(0,0,r-6,paper,gray,1)}
    {sequence(5,i=><g transform={'rotate('+(36+72*i)+')'}>
      {circle(0,-r*.65,2.45,wash,gray,1)}
      {path('M-1.4 '+(-r*.65)+'h2.8',.9)}
    </g>)}
    {circle(0,0,bore+3.4,wash)}
    {circle(0,0,bore)}
    {axis(-r+6,0,r-6,0)}{axis(0,-r+6,0,r-6)}
    <circle cx="0" cy="0" r={r} stroke={gray} fill="none" strokeWidth=".85" strokeDasharray="8 3 2 3"/>
  </g>
}

function bearing(x:number,y:number,d:number,large:boolean){
  const w=large?34:26
  const b=large?6.1:4.8
  return <g transform={'translate('+x+' '+y+')'}>
    {sequence(2,i=><g transform={'scale(1 '+(i?-1:1)+')'}>
      {rect(-w/2,d,w,4,paper)}
      {rect(-w/2,d+4+2*b,w,4,paper)}
      {sequence(2,j=>circle((j-.5)*w/2,d+4+b,b,wash,ink,1.15))}
      {path('M-2 '+(d+4)+'v'+(2*b)+' M2 '+(d+4)+'v'+(2*b),.85,gray)}
      {hatch(-w/2-5,d+8+2*b,w+10,8,6)}
      {path('M'+(-w/2-9)+' '+(d+16+2*b)+'h'+(w+18),1.9)}
    </g>)}
    {axis(0,-d-30,0,d+30)}
  </g>
}

function pulleySection(x:number,y:number,d:number,r:number){
  return <g transform={'translate('+x+' '+y+')'}>
    {sequence(2,i=><g transform={'scale(1 '+(i?-1:1)+')'}>
      {path('M-16 '+d+' h32 v5 h-6 V'+(r-6)+'h2 v5 h-24 v-5 h2 V'+(d+5)+'h-6 Z',1.4,ink,wash)}
      {path('M-10 '+(r-6)+'h20 M-10 '+(d+5)+'h20',1,gray)}
      {rect(-13,r-1,26,4,paper,ink)}
    </g>)}
    {axis(0,-r-6,0,r+6)}
  </g>
}

/** Givens only. The two views share a 2 px/mm pulley and shaft scale. */
export function setupPlate(s:Selection,condition:Condition='scan'):Drawing{
  const r=s.drive*spec.pitchMm/Math.PI
  const x=333,y=74+r,bottom=y+r
  const belt='M20 74 H333 A'+r+' '+r+' 0 0 1 333 '+bottom+' H20'
  const d=s.shaft
  const F=spec.pullN[condition]
  return drawing('The two belt spans and the shaft',
    'End view. The head travels right in +X at 50 mm/s against '+F+' N of drag. The tight span runs over the top of a '+s.drive+'-tooth pulley of 5 mm pitch. Both spans pull the pulley left. The return tension is 50 N. In the side view +X points up. From pulley center O, the '+s.bearing+' bearings A and B are at 30 and 90 mm, with the torque-only coupling at 160 mm. The solid shaft diameter is '+d+' mm.',
    390,<>
      {path(belt,6.5,ink)}{path(belt,3.6,paper)}
      {wheel(x,y,s.drive,r,d)}
      {path('M19 67l-6 14 M24 67l-6 14 M19 '+(bottom-7)+'l-6 14 M24 '+(bottom-7)+'l-6 14',1.1,gray)}
      {rect(112,34,84,36,wash,ink,3)}
      {rect(104,68,100,12,paper,ink,1)}
      {circle(113,74,2.35,wash,gray,1)}{circle(195,74,2.35,wash,gray,1)}
      {label(154,57,'Head')}
      {arrow(177,16,250,16,motion)}
      {label(163,21,'50 mm/s',motion,'end')}{label(260,21,'+X',motion,'start')}
      {arrow(111,53,24,53)}{label(65,42,F+' N',red)}
      {arrow(309,74,230,74,red,false,2.4)}
      {label(260,60,'Tight T',red)}
      {arrow(309,bottom,230,bottom,red,false,2.4)}
      {label(244,bottom+20,'S = 50 N',red)}
      {label(349,22,s.drive+' teeth')}{label(349,43,'5 mm pitch',gray)}
      {path('M359 51L365 65L358 '+(y-r*.60),1,gray)}
      {path('M'+(x+r+9)+' '+(y-13)+'q7 16 0 31',1.6,motion)}
      {path('M'+(x+r+5)+' '+(y+7)+'l4 11 9-5',1.6,motion)}
      {label(75,110,'End view',gray)}
      {label(222,114,'Pulley O',gray)}
      {path('M267 109 H'+(x-r),1,gray)}
      {path('M16 186H404',1,gray,'none','2 4')}

      {label(42,210,'O')}{label(102,210,'A')}{label(222,210,'B')}
      {label(346,210,'Coupling')}
      {rect(22,264-d,349,2*d,paper)}
      {path('M23 '+(267-d)+'H355 M23 '+(261+d)+'H355',.85,gray)}
      {pulleySection(42,264,d,r)}
      {bearing(102,264,d,s.bearing==='heavy')}
      {bearing(222,264,d,s.bearing==='heavy')}
      {label(162,229,'Ø'+d+' mm')}
      {path('M162 235L176 '+(264-d),1,gray)}
      {rect(333,244,24,40,wash,ink,2)}
      {rect(367,244,24,40,wash,ink,2)}
      {hatch(357,242,10,44,5)}
      {rect(390,254,15,20,paper)}
      {path('M333 250h24 M333 278h24 M367 250h24 M367 278h24',1,gray)}
      {axis(8,264,412,264)}
      {arrow(281,252,281,217,motion,true,1.65)}{label(292,227,'+X',motion,'start')}
      {axis(362,293,362,315)}
      {span(42,102,342,315,'30 mm')}{span(102,222,342,315,'60 mm')}
      {span(42,362,378,347,'160 mm')}
      {path('M362 315V347',1,gray)}
    </>)
}

/** Force diagram, bending-moment magnitude and history of one shaft fiber. */
export function stressPlate(r:AssemblyResult):Drawing{
  const peak=250-r.momentNmm/60
  let wave='M108 300'
  for(let i=1;i<=96;i++)wave+=' L'+round(108+i*282/96)+' '+round(333-33*Math.cos(2*Math.PI*i/96))
  return drawing('Reactions and one revolution at A',
    'For '+r.trial+', the load on O is '+signed(-r.radialN)+' N in X. The reactions on the shaft are '+signed(r.reactionAN)+' N at A and '+signed(r.reactionBN)+' N at B. The bending moment magnitude rises linearly from zero at O to '+number(r.momentNmm/1000)+' N metres at A and falls to zero at B. At A the bending stress at a marked fiber swings from plus to minus '+number(r.bendingMPa)+' MPa. The torsional shear stays at '+number(r.shearMPa)+' MPa.',
    428,<>
      {rect(42,70,320,10,wash)}{axis(18,75,386,75)}
      {arrow(42,80,42,127)}{label(42,148,signed(-r.radialN)+' N',red)}
      {arrow(102,70,102,27)}{label(102,18,signed(r.reactionAN)+' N',red)}
      {arrow(222,80,222,127)}{label(222,148,signed(r.reactionBN)+' N',red)}
      {label(42,58,'O')}{label(102,101,'A')}{label(222,58,'B')}
      {label(306,27,'Shaft torque',gray)}
      {label(306,49,number(r.shaftTorqueNm,3)+' N·m')}
      {arrow(379,132,379,93,motion,true,1.6)}{label(367,113,'+X',motion,'end')}
      {path('M42 154V250 M102 109V250 M222 154V250 M362 146V250',.9,gray,'none','3 4')}
      {path('M42 250 L102 '+peak+' L222 250 Z',1.7,inside,wash)}
      {sequence(14,i=>{
        const x=54+12*i
        const factor=x<=102?(x-42)/60:(222-x)/120
        return path('M'+x+' 249 V'+round(250-(250-peak)*factor),.95,inside)
      })}
      {path('M23 250H397',1.25,ink)}
      {circle(102,peak,3.5,inside,inside)}
      {label(104,peak-12,number(r.momentNmm/1000)+' N·m',inside)}
      {label(302,192,'Moment',gray)}{label(302,212,'magnitude',gray)}
      {label(42,270,'O')}{label(102,270,'A')}{label(222,270,'B')}{label(362,270,'Input')}
      {label(210,298,'Bending stress at A',gray)}
      <g transform="translate(0 25)">
      {path('M107 300H390 M107 366H390 M249 300V366',.9,gray,'none','4 5')}
      {path('M108 287V373 M108 333H397',1.2)}
      {path(wave,2.1,red)}
      {circle(108,300,3.4,red,red)}{circle(249,366,3.4,red,red)}{circle(390,300,3.4,red,red)}
      {label(94,305,signed(r.bendingMPa,2),red,'end')}
      {label(94,371,signed(-r.bendingMPa,2),red,'end')}
      {label(94,338,'MPa',gray,'end')}
      {label(108,391,'0°')}{label(249,391,'180°')}{label(390,391,'360°')}\n      </g>
    </>)
}

/** Waterfall of positive lag magnitudes. The darker outline is a reserve. */
export function budgetPlate(r:AssemblyResult):Drawing{
  const x=(v:number)=>154+v*1.9
  const labels=['Belt','Twist','Bend','Other','Bound']
  const values=[r.beltUm,r.twistUm,r.bendUm,spec.otherUm,spec.boundUm]
  const offsets=values.map((_,i)=>values.slice(0,i).reduce((s,v)=>s+v,0))
  return drawing('The position budget at the head',
    'All values in micrometers. Belt extension '+number(r.beltUm)+', rim lag '+number(r.twistUm)+' and pulley center displacement '+number(r.bendUm)+' sum to '+number(r.lagUm)+'. Add separate bounds of 14 for the datum and 12 for the trigger. One comparison reserve of 6 brings the guarded magnitude to '+number(r.guardUm)+'. The limit is 80. The signed reserve is '+signed(r.marginUm,2)+'.',
    324,<>
      {label(14,23,'Term',gray,'start')}{label(136,23,'µm',gray,'end')}
      {[0,40,80,120].map(v=><g key={v}>
        {label(x(v),23,v===80?'80 µm':String(v),v===80?red:gray)}
        {path('M'+x(v)+' 31V264',v===80?1.7:1,v===80?red:gray,'none',v===80?'6 3':'1 6')}
      </g>)}
      {values.map((v,i)=>{
        const y=53+i*37
        const start=x(offsets[i]),end=x(offsets[i]+v)
        return <g key={labels[i]}>
          {label(14,y+5,labels[i],ink,'start')}
          {label(136,y+5,number(v),ink,'end')}
          {rect(start,y-8,end-start,16,i===4?paper:wash,i<3?inside:ink)}
          {i===4?path('M'+(start+3)+' '+(y+7)+' l'+(end-start-6)+' -14',1.3,gray):
            path('M'+start+' '+y+'H'+end,2.3,i<3?inside:gray)}
          {path('M'+end+' '+(y+9)+'v'+(i===4?28:18),1,gray,'none','2 2')}
        </g>
      })}
      {path('M12 226H407',1,gray)}
      {label(14,255,'Total',ink,'start')}{label(136,255,number(r.guardUm),ink,'end')}
      {hatch(x(0),241,x(r.guardUm)-x(0),17,7)}
      {path('M'+x(spec.limitUm)+' 231V269',1.9,red)}
      {path('M12 277H407',1,gray)}
      {label(14,305,'Guarded margin',ink,'start')}
      {label(403,305,signed(r.marginUm,2)+' µm',r.checks.position?inside:red,'end',18)}
    </>)
}

/** One signed coordinate system for prediction, measurement and the lag limit. */
export function trialPlate(r:AssemblyResult,o:Observation):Drawing{
  if(r.trial!==o.trial)throw new RangeError('Match the AX trial and prediction before plotting.')
  const x=(v:number)=>390+v*3
  const observedLow=o.readingUm-o.boundUm,observedHigh=o.readingUm+o.boundUm
  return drawing('Predicted and observed registration',
    'Actual minus intended position at the independent mark in '+o.trial+', in micrometers. Negative readings are lag. The predicted signed range before measurement is '+number(r.predictedLowUm)+' to '+number(r.predictedHighUm)+'. The reading is '+number(o.readingUm,0)+' with a symmetric bound of 6. Its signed interval is '+number(observedLow,0)+' to '+number(observedHigh,0)+'. The negative limit is −80. The positive limit of +80 lies off the plot.',
    265,<>
      {label(15,23,'Signed X error',ink,'start')}{label(402,23,'µm',gray,'end')}
      {path('M30 45H390',1.1,ink)}
      {[-120,-80,-40,0].map(v=><g key={v}>
        {path('M'+x(v)+' 39V51',1.2)}
        {label(x(v),70,number(v,0),v===-80?red:ink)}
        {path('M'+x(v)+' 77V218',v===-80?1.7:.9,v===-80?red:gray,'none',v===-80?'6 3':'1 6')}
      </g>)}
      {label(15,98,'Model',inside,'start')}
      {label(402,98,number(r.predictedLowUm)+' to '+number(r.predictedHighUm),inside,'end')}
      {hatch(x(r.predictedLowUm),112,x(r.predictedHighUm)-x(r.predictedLowUm),16,6)}
      {path('M'+x(r.predictedLowUm)+' 120 H'+x(r.predictedHighUm),1.8,inside)}
      {path('M'+x(-80)+' 108V132',1.6,red,'none','4 3')}
      {label(15,164,'Trial',ink,'start')}
      {label(402,164,number(o.readingUm,0)+' ± '+o.boundUm,ink,'end')}
      {path('M'+x(observedLow)+' 192 H'+x(observedHigh),2.5,ink)}
      {[observedLow,observedHigh].map(v=><g key={v}>{path('M'+x(v)+' 182 V202',2.1,ink)}</g>)}
      {circle(x(o.readingUm),192,4.1,ink,ink)}
      {label(x(-80),241,'−80 µm limit',red)}
      {label(391,241,'Target',gray,'end')}
    </>)
}
