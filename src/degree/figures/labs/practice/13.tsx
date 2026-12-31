import {drawing,ink,gray,paper,wash,red,path,circle,label,axis} from '../../Ink'
import {section,tip} from '../../LabLines'

export default drawing("A closure sequence on one latch",
  "The latch approaches its seat on each closure. The small reference line marks the nominal seating position. Each numbered event on the strip belongs to this same specimen.",248,<>
    {section([[47,123],[371,123],[371,139],[47,139]],6)}
    {path('M74 123 L94 78 H128 L145 123 Z',1.7,ink,wash)}
    {path('M108 72 H328 Q339 72 339 81 V99 H320 V90 H108 A9 9 0 0 1 108 72Z',1.7,ink,paper)}
    {circle(108,81,6.5,wash,ink,1.75)}
    {axis(91,81,126,81)}{axis(108,66,108,96)}
    {section([[298,108],[360,108],[360,123],[298,123]],7)}
    {section([[298,97],[313,97],[313,108],[298,108]],6)}
    {section([[345,95],[360,95],[360,108],[345,108]],6)}
    {path('M285 108 H397',1.35,red,'none','6 4')}
    {path('M359 108 L383 108 V52 H354',1.2,red)}
    {label(348,55,'seat',red,'end',17)}
    {path('M115 25 L148 25 L194 72',1.25,gray)}
    {label(106,31,'latch',ink,'end',17)}
    {path('M229 41 Q237 49 237 64',1.6)}
    {tip(237,64,90,ink)}
    {path('M39 185 H381',1.4,gray)}
    {Array.from({length:8},(_,i)=><g key={i}>
      {circle(42+48*i,185,13,paper,ink,1.4)}
      {label(42+48*i,191,String(i+1),ink,'middle',16)}
    </g>)}
    {label(210,232,'one latch',ink,'middle',17)}
  </>)
