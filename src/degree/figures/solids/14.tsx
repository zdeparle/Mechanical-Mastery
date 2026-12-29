import {drawing,label,path,rect,circle,span,axis,hatch,support,ink,gray,wash,inside,type Figures} from '../Ink'

const unloaded=Array.from({length:161},(_,i)=>{
  const x=56+308*i/160,u=Math.PI*i/160
  const y=136-62*(.60*Math.sin(u)+Math.sin(2*u))
  return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)
}).join('')

export default {
  'example-3':drawing('The bow before the load is applied',
    'Sideways bow is drawn upward, enlarged. The unloaded centerline follows the sum of a 0.60 mm first sine and 1.00 mm second sine between two pins. A single gauge samples the middle. The later compression acts on the straight pin line.',281,<>
    {path(unloaded,7,ink)}{path(unloaded,3,wash)}
    {axis(25,136,392,136)}
    {circle(56,136,6)}{circle(364,136,6)}
    {axis(210,69,210,214)}
    {circle(210,98.8,4,inside,inside)}
    {label(246,47,'Midspan gauge',inside)}
    {path('M210 58V91',1,inside)}
    {label(113,161,'Pin line',gray)}
    {path('M56 147V210M364 147V210',1,gray)}
    {span(56,364,228,207,'L')}
    {label(206,263,'Lateral scale enlarged',gray)}
  </>),
  'problem-4':drawing('Same length, different end restraints',
    'Two straight columns have the same physical length L. On the left each end can rotate on a pin. On the right neither end can rotate. The ends remain aligned in each case. No buckled shapes or effective lengths appear.',322,<>
    {rect(106,58,12,193,wash,ink)}
    {support(112,251)}
    <g transform="rotate(180 112 58)">{support(112,58)}</g>
    {rect(298,58,12,193,wash,ink)}
    {hatch(264,46,80,12)}
    {hatch(264,251,80,12)}
    {path('M133 58H256M133 251H256M210 58V251M206 68L210 58L214 68M206 241L210 251L214 241',1,gray)}
    {label(210,157,'L')}
    {label(112,306,'Pinned')}{label(304,306,'Fixed')}
  </>)
} satisfies Figures
