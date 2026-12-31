import {drawing,label,path,circle,axis,ink,red,gray,wash,paper,type PairDrawings} from '../Ink'

// Hatch the 2 mm outer layer. Slice both circles along each parallel line.
const point=(d:number,u:number)=>(158+(d+u)/Math.SQRT2)+' '+(112+(d-u)/Math.SQRT2)
const layer=Array.from({length:31},(_,i)=>{
  const d=(i-15)*6,b=Math.sqrt(95**2-d**2)
  if(Math.abs(d)>=76)return 'M'+point(d,-b)+'L'+point(d,b)
  const a=Math.sqrt(76**2-d**2)
  return 'M'+point(d,-b)+'L'+point(d,-a)+' M'+point(d,a)+'L'+point(d,b)
}).join(' ')

export default {
  a:drawing('Layer at the spindle rim','The end view shows the concentric bore and wall. The outermost 2 mm are marked on the 10 mm radius. The bore radius is 6 mm.',225,<>
    {circle(158,112,95,wash)}
    {path(layer,1,red)}
    {circle(158,112,76,'none',red,1.3)}
    {circle(158,112,57,paper)}
    {path('M151 112H165 M158 105V119',1.2)}
    {path('M158 112L203.6 77.8 M158 112L234 169',1.2)}
    {path('M194 81L203.6 77.8L198 87Z M224 166L234 169L228 160Z',1,ink,ink)}
    {path('M203.6 77.8L274 25H302 M234 169L273 198H302',1,gray)}
    {label(309,31,'6 mm',ink,'start')}
    {label(309,204,'10 mm',ink,'start')}
    {path('M245 112H276',1.2,red)}
    {circle(245,112,2,red,red)}
    {label(283,118,'outer 2 mm',red,'start')}
  </>),
  b:drawing('Hollow spindle in the foil winder','The end view locates the concentric bore. The side view is shortened between breaks. The torque is transmitted over a length of 400 mm.',211,<>
    {circle(86,103,63,wash)}
    {circle(86,103,37.8,paper)}
    {path('M81 103H91 M86 98V108',1.2)}
    {path('M86 103L63.32 72.76L34 33 M86 103L123.8 153.4L143 179',1.2)}
    {path('M72 78L63.32 72.76L65 83Z M115 148L123.8 153.4L122 143Z',1,ink,ink)}
    {label(34,21,'6 mm')}
    {label(132,199,'10 mm')}
    {path('M182 71H265L255 88L265 101L255 115L265 135H182Z M395 71H316L306 88L316 101L306 115L316 135H395Z',1.5,ink,wash)}
    {path('M182 83.8H257 M182 122.2H258 M309 83.8H395 M310 122.2H395',1.2,gray,'none','6 4')}
    {axis(174,103,402,103)}
    {label(288,42,'60 N·m',red)}
    {path('M182 144V185 M395 144V185 M182 179H395 M190 176l-8 3 8 3Z M387 176l8 3 -8 3Z',1,gray)}
    {label(288,171,'400 mm')}
  </>)
} satisfies PairDrawings
