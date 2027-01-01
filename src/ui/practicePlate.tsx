import {assessmentPlate} from './assessmentPlates'
import type {Figure} from '../bank'
import {drawing,rect,circle,arrow,axis,label,path,span,hub,hatch,coil,ink,paper,wash,gray,green,red,inside,motion,type Drawing} from '../degree/figures/Ink'

type Table=Extract<Figure,{kind:'table'}>

/** A reader may bring an older copy of the statement from another device.
 * Label and dimension the apparatus from that copy of the data. Always keep
 * a readable table if the measurements cannot define a drawing. */
export function practicePlate(f:Table):Drawing|undefined{
  if(!f.apparatus||f.rows.some(r=>r.length!==2||!r[1].trim()||r[1].length>12))return
  const numerical=f.apparatus==='elbow'?f.rows.slice(0,-1):f.rows
  const values=numerical.map(r=>Number(r[1]))
  if(values.some(n=>!Number.isFinite(n)||Math.abs(n)>10000))return
  const n=values.length,desc=f.alt
  const [a,b,c,d,e,g,h]=values
  switch(f.apparatus){
    case 'drop':case 'datum':case 'drum':case 'ripple':case 'radiator':
      return assessmentPlate(f,values)
    case 'platform':{
      if(n!==4)return
      const table=<>
        {rect(-54,-39,108,78,wash,ink,12)}
        {rect(-49,-34,98,68,paper,gray,9)}
        {axis(-65,0,65,0)}{axis(0,-47,0,48)}
        {hub(0,0,12)}
        {[-38,38].map(x=>[-23,23].map(y=><g key={x+'-'+y}>{circle(x,y,6)}{circle(x,y,2,ink)}</g>))}
      </>
      return drawing('Two runs on the air bearing',desc,245,<>
        {label(99,22,'Coast test')}{label(306,22,'With thrust')}
        {path('M198 13V221',1,gray,'none','3 6')}
        <g transform="translate(99 113)">{table}</g>
        {label(99,67,a+' kg',gray)}
        {arrow(99,129,99,197,motion,true)}
        {label(99,218,b+' m/s² south',motion)}
        <g transform="translate(290 113)">{table}</g>
        {arrow(290,97,290,41)}
        {label(306,57,'Northward?',red,'start',15)}
        {arrow(306,113,402,113)}
        {label(373,101,c+' N',red)}
        {label(380,134,'E',gray)}
        {label(306,189,'Target |a|',gray)}
        {label(306,213,d+' m/s²')}
        {label(210,238,'Plan view · arrows indicate direction',gray,'middle',14)}
      </>)
    }
    case 'hanger':{
      if(n!==4||!(a>0&&c/a>.25&&c/a<.75))return
      const x=50+320*c/a
      return drawing('The offset load',desc,282,<>
        {hatch(18,12,385,10)}
        {[50,370].map(u=><g key={u}>
          {rect(u-15,22,30,10)}
          {rect(u-5,32,10,76,paper)}
          {path('M'+(u-2)+' 37v57',1,gray)}
          {axis(u,26,u,128)}
          {rect(u-11,94,22,25,wash,ink,7)}
        </g>)}
        {rect(27,99,366,23,paper,ink,4)}
        {path('M29 117H391 M29 104H391',1,gray)}
        {[50,370].map(u=><g key={u}>{circle(u,110,7)}{circle(u,110,3,wash)}</g>)}
        {label(74,61,'Left pin',gray,'start')}
        {path('M73 72L55 94',1,gray)}
        {path('M275 49H345L365 65',1,gray)}
        {circle(251,50,19,wash)}
        {path('M234 56L254 32M238 63L262 35M245 68L268 41M255 69L270 51',1,gray)}
        {label(264,89,'Ø '+d+' mm')}
        {rect(x-12,95,24,32,ink)}
        {path('M'+(x-5)+' 99v23m10 0V99',1,paper)}
        {arrow(x,128,x,183)}
        {label(x+14,166,b+' kN',red,'start')}
        {span(50,x,219,190,c+' mm')}
        {span(50,370,260,234,a+' mm')}
        {path('M50 128V191M50 223V235M370 128V235',1,gray)}
      </>)
    }
    case 'trigger':{
      if(n!==5||!(c>0&&c<100&&e>0&&e<100))return
      const y=175-.97*c
      const curve=Array.from({length:65},(_,i)=>[51+165*i/64,175-97*(c/100)**(i/64)])
      return drawing('A measured decay and a new threshold',desc,246,<>
        {label(132,19,'Bench sensor')}{label(132,45,'ζ = '+a,gray)}
        {path('M51 61V175H228',1.35)}
        {label(43,82,'1',ink,'end')}
        {path('M51 78H216 M51 '+y+'H216V175',1,gray,'none','4 4')}
        {path('M'+curve.map(pair=>pair.join(' ')).join(' L'),2.3,inside)}
        {circle(51,78,3,inside,inside)}
        {circle(216,y,4,inside,inside)}
        {label(44,y+5,c+'%',inside,'end',15)}
        {span(51,216,209,183,b+' s')}
        {path('M243 11V220',1,gray,'none','3 5')}
        {label(331,19,'Field sensor')}{label(331,45,'ζ = '+d,gray)}
        {rect(257,69,149,108,paper,gray,3)}
        {label(331,94,'Target',gray)}
        {label(331,127,e+'%',red,'middle',23)}
        {label(331,157,'of initial value',ink,'middle',15)}
        {label(331,209,'Elapsed time?',inside)}
        {label(210,238,'Envelope amplitude relative to release',gray,'middle',14)}
      </>)
    }
    case 'bellows':{
      if(n!==5)return
      let corrugations=''
      for(let i=0;i<8;i++)corrugations+='l10 -13l10 13'
      return drawing('A plate working against two loads',desc,256,<>
        {hatch(27,71,13,131)}{hatch(384,71,12,131)}
        {path('M40 94'+corrugations+'V179'+'l-10 13l-10 -13'.repeat(8)+'Z',1.7,ink,wash)}
        {rect(200,74,9,125,ink)}
        {path('M248 74V199H257V74Z',1.4,gray,'none','6 5')}
        {coil(209,136,384,7,14)}
        {axis(211,136,382,136)}
        {label(119,127,'Gas')}
        {label(119,154,'ΔU = +'+a+' kJ')}
        {arrow(179,51,266,51,motion,true)}
        {label(224,36,c+' mm',motion)}
        {path('M205 56V71M253 56V71',1,gray)}
        {label(322,78,'Atmosphere',gray)}
        {label(322,106,d+' kPa')}
        {label(317,183,'0 to '+e+' kN',inside)}
        {path('M205 201V218H155',1,gray)}
        {label(150,224,b+' m²',ink,'end')}
        {label(210,249,'Initial plate solid · final position dashed',gray,'middle',14)}
      </>)
    }
    case 'probe':{
      if(n!==5)return
      return drawing('The powered probe at immersion',desc,254,<>
        {path('M27 77V225H255V77',3)}
        {path('M31 109H251V222H31Z',.8,gray,wash)}
        {path('M34 113h47m-39 6h30m125-6h37m-41 5h20',.95,gray)}
        {path('M113 68H167V164a27 27 0 0 1-54 0Z',2,ink,paper)}
        {path('M121 80V164a19 19 0 0 0 38 0V80',1,gray)}
        {path('M131 16V107l-5 5l17 11l-17 11l17 11l-17 11l15 10H153V16',1.9,red)}
        {label(117,27,'Heater',red,'end')}
        {label(117,53,'leads',red,'end')}
        {label(69,156,'Bath',gray)}
        {label(69,184,b+' °C')}
        {path('M168 91L199 57H271M167 155L208 145H271',1,gray)}
        {label(280,47,'Probe',gray,'start')}
        {label(280,70,a+' °C',ink,'start')}
        {label(280,93,c+' J/K',ink,'start')}
        {label(280,135,'Conductance',gray,'start')}
        {label(280,158,d+' W/K',ink,'start')}
        {label(280,201,'Initial slope',gray,'start')}
        {label(280,224,String(e).replace('-','−')+' K/s',motion,'start')}
        {path('M55 209q16 -13 32 0t32 0M161 209q16 -13 32 0t32 0',1.2,motion)}
      </>)
    }
    case 'mixer':{
      if(n!==3&&n!==4)return
      return drawing('Connections through the tank wall',desc,259,<>
        {rect(181,55,207,172,wash,ink,10)}
        {rect(189,63,191,156,paper,gray,5)}
        {path('M173 46H396V236H173Z',1.65,inside,'none','7 4')}
        {label(282,32,'System boundary',inside)}
        {rect(32,99,80,69,wash,ink,12)}
        {rect(109,114,14,38)}
        {[0,1,2,3].map(i=><g key={i}>{path('M43 '+(107+6*i)+'H99',1.4,gray)}</g>)}
        {label(72,151,'Motor')}
        {rect(123,129,181,8,paper)}
        {path('M180 123H196V143H180Z M255 101H269V165H255Z',1.4,ink,wash)}
        {path('M262 100Q218 93 217 72Q250 67 262 100M262 165Q306 172 307 193Q274 198 262 165',1.6,ink,wash)}
        {label(221,116,'Shaft',gray)}
        {arrow(72,58,72,96,red)}
        {label(72,21,'Electrical',gray)}
        {label(72,49,a+' J',red)}
        {arrow(72,173,72,205)}
        {label(72,229,b+' J to room',red)}
        {path('M418 94H335V108L347 116L323 126L347 136L323 146L335 154V164H418',2,red)}
        {label(338,86,c+' J',red)}
        {label(341,202,'Heater',gray)}
        {n===4&&<>
          {rect(200,147,33,16,wash,ink,2)}{rect(233,152,4,6,ink)}
          {path('M206 155H211 M221 155H227 M224 152V158',1.5,ink)}
          {label(219,183,'Cell',gray,'middle',14)}
          {label(219,208,d+' J',inside,'middle',15)}
        </>}
      </>)
    }
    case 'tank':{
      if(n!==5||c<110||c>240||d<110||d>240)return
      const last=228-.54*d,first=228-.54*c
      return drawing('Two level readings',desc,258,<>
        {path('M45 61V228H260V61',3)}
        {path('M48 '+last+'H257V225H48Z',.75,green,wash)}
        {path('M45 '+first+'H260',1.5,ink,'none','6 4')}
        {path('M48 29H112V78H96V45H48Z',1.65,ink,paper)}
        {arrow(104,81,104,95,motion,true)}
        {label(130,42,a+' L/min',motion,'start')}
        {label(314,42,'Area '+b+' m²')}
        {path('M149 205H313V221H149',1.5,ink,paper)}
        {rect(257,207,7,12,paper,paper)}
        {arrow(310,213,357,213)}
        {label(367,217,'Q?',red,'start')}
        {path('M266 '+Math.min(last,first)+'L290 80H307M266 '+Math.max(last,first)+'L290 146H307',1.15,gray)}
        {[0,1].map(i=>{
          const initial=!!i===(c<d),y=i?146:80
          return <g key={i}>
            {label(314,y-7,initial?'Start':'At '+e+' s',gray,'start',15)}
            {label(314,y+17,(initial?c:d)+' mm',initial?ink:green,'start')}
          </g>
        })}
        {axis(25,229,272,229)}
        {label(153,181,'Water',green)}
        {label(176,250,'Levels measured from the base',gray,'middle',14)}
      </>)
    }
    case 'plates':{
      if(n!==7)return
      return drawing('Two faces in the same air',desc,242,<>
        {rect(147,73,126,124,wash,ink,2)}
        {rect(135,61,12,148,paper,ink)}
        {rect(273,61,12,148,paper,ink)}
        {hatch(147,76,7,118,6)}{hatch(266,76,7,118,6)}
        {label(210,28,'Air at '+b+' °C',motion)}
        {label(210,121,'Heat load',gray)}
        {label(210,149,a+' W',ink,'middle',20)}
        {label(141,48,'A')}{label(279,48,'B')}
        {[0,1].map(i=><g key={i}>
          {arrow(i?329:91,51,i?329:91,80,motion,true)}
          {label(i?350:70,109,(i?g:d)+' °C')}
          {label(i?350:70,137,'h = '+(i?h:e),inside)}
          {label(i?350:70,159,'W/(m²·K)',inside,'middle',15)}
          {label(i?350:70,194,i?'Area?':c.toFixed(2)+' m²')}
        </g>)}
        {label(210,233,'Exposed face areas shown schematically',gray,'middle',14)}
      </>)
    }
    case 'elbow':{
      const seal=f.rows[3]?.[1]
      if(n!==3||!['upper','rear'].includes(seal))return
      return drawing('Section through the printed elbow',desc,285,<>
        {path('M65 63H340V232H299V123Q299 109 285 109H65Z',1.8,ink,wash)}
        {path('M65 121H256Q265 121 265 131V232H218V167H65Z',1.8,ink,wash)}
        {path('M31 115H264Q282 115 282 136V249',1,gray,'none','9 5 2 5')}
        {path('M299 123V232 M265 131V232',1.8,ink)}
        {path('M65 110V120M265 230H299',2.5,paper)}
        {label(118,152,'Inlet '+a+' mm')}
        {label(282,270,'Wide outlet')}
        {label(348,43,'Rear',gray)}
        {path('M354 50L341 83',1,gray)}
        {label(140,43,'Upper',gray)}
        {path('M140 48V62',1,gray)}
        {seal==='upper'?hatch(65,54,275,9):hatch(340,63,9,169)}
        {label(210,18,'Hatched face must seal',inside)}
        {label(118,198,'Minimum '+b+' mm')}
        {label(118,222,'Proposed Ø '+c+' mm')}
      </>)
    }
  }
}
