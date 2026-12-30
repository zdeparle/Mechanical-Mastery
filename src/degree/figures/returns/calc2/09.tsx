import {drawing,circle,label,path,gray,ink,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Two concentric groove footprints",
    "In plan the grooves occupy radius ranges 1 to 3 cm and 4 to 6 cm. The common angle is illustrative. Only the radial bounds are dimensioned.",236,<>
    {path('M109 196H288 M109 196V17',1,gray)}
    {path('M136 196H190A81 81 0 0 0 109 115V169A27 27 0 0 1 136 196Z',1.8,ink,wash)}
    {path('M217 196H271A162 162 0 0 0 109 34V88A108 108 0 0 1 217 196Z',1.8,ink,wash)}
    {path('M149 155H197L292 171 M235 129H292',1.2,gray)}
    {label(297,176,'1 to 3 cm',ink,'start')}{label(297,134,'4 to 6 cm',ink,'start')}
    {circle(109,196,3,ink)}{label(204,224,'same angle')}
  </>),
  b:drawing("Vane in plan",
    "A fixed inner radius of 2 cm and a varying outer radius of (3 + cos θ) cm bound a vane. Its angle runs from 0 to π/2.",238,<>
    {path(Array.from({length:91},(_,i)=>{
      const a=i*Math.PI/180,r=50*(3+Math.cos(a))
      return (i?'L':'M')+Number((85+r*Math.cos(a)).toFixed(3))+' '+Number((200-r*Math.sin(a)).toFixed(3))
    }).join('')+'V100A100 100 0 0 1 185 200Z',1.7,ink,wash)}
    {path('M85 32V200H315',1,gray)}{circle(85,200,3,ink)}
    {label(85,24,'π/2')}{label(335,205,'0')}
    {label(280,37,'(3 + cos θ) cm')}{path('M224 44L172.5 48.446',1.2,gray)}
    {label(119,152,'2 cm')}{path('M136 156L165 140',1.1,gray)}
  </>)
} satisfies PairDrawings
