import {drawing,label,path,hatch,coil,rect,ink,red,gray,wash} from '../Ink'

export default drawing(
  'Magnet on a spring',
  'The spring links a fixed support to the magnet. Part of the magnet sits inside a coil whose ends form a closed resistive loop. The sketch leaves motion and current unspecified.',
  204,<>
    {hatch(21,95,14,92)}
    {coil(35,141,145,6,13)}
    {rect(145,118,148,46,wash,ink,3)}
    {label(151,148,'magnet',ink,'start',22)}
    {path('M240 94V49H267L273 39L285 59L297 39L309 59L321 39L333 59L339 49H373V94',1.7,red)}
    {Array.from({length:7},(_,i)=><g key={i}>
      {path('M'+(248+i*19)+' 187q14 1 11 -93',1.15,red,'none','5 4')}
    </g>)}
    {Array.from({length:7},(_,i)=><g key={i}>
      {path('M'+(240+i*19)+' 94q-7 89 8 93',2.3,red)}
    </g>)}
    {path('M87 116V85',1,gray)}
    {label(87,75,'spring',ink,'middle',22)}
    {label(303,26,'resistive coil',red,'middle',22)}
  </>
)
