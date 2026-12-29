import {drawing,arrow,circle,hatch,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Seven input samples before qualification",
    "At integer millisecond instants from zero through six the raw readings are low, high, low, high, high, high and high. Isolated dots give observations. The qualifier output and the states between samples are unspecified.",205,<>
    {path('M45 28V140H402 M47 44H395 M47 109H395',1.1,gray,'none','4 4')}
    {[0,1,0,1,1,1,1].map((v,i)=><g key={i}>
      {path(`M${64+52*i} ${109-65*v}V142`,1.3,inside)}
      {circle(64+52*i,109-65*v,4.5,inside,inside)}
      {label(64+52*i,162,String(i))}
    </g>)}
    {label(28,49,'1')}{label(28,114,'0')}
    {label(103,21,'Raw input',inside)}
    {label(218,192,'Scheduled time, ms',gray)}
  </>),
  'example-3':drawing("Interrupt releases and a masked interval",
    "Masking runs from zero through the first 19 microseconds. Higher-priority work arrives at 0, 50 and 100 microseconds before a 115 microsecond deadline. The separate bars measure processor time needed for one handler and one latch job. No execution order is plotted.",238,<>
    {hatch(33,48,57,40)}
    {label(65,34,'Masked',gray)}
    {path('M33 88H401 M378 33V97',1.4,gray)}
    {label(364,23,'Deadline',red)}
    {[0,50,100].map(v=><g key={v}>
     {arrow(33+3*v,43,33+3*v,87,inside,false,1.7)}
    </g>)}
    {[0,19,50,100,115].map(v=><g key={v}>{label(33+3*v,110,String(v),v===115?red:ink)}</g>)}
    {label(215,25,'Releases',inside)}
    {label(208,137,'Time, μs',gray)}
    {rect(33,155,36,18,paper,inside)}
    {rect(33,193,195,18,wash)}
    {label(82,169,'Handler 12 μs',inside,'start')}
    {label(241,207,'Latch 65 μs',ink,'start')}
  </>),
  'problem-2':drawing("Timer readings across a counter boundary",
    "One tick lasts one microsecond. Event A is recorded at 65,500 and later B at 50. Regular divisions cover ten counts each. The scale puts the last 16-bit count immediately before zero. The time between the reads remains open.",194,<>
    {path('M25 98H397',1.6)}
    {Array.from({length:12},(_,i)=><g key={i}>{path(`M${26.5+33*i} 96v10`,1,gray)}</g>)}
    {path('M189.85 32V146 M188.2 92V108 M191.5 92V108',1.3,gray,'none','4 4')}
    {label(189.85,24,'Wrap',gray)}
    {[[-36,65500],[50,50]].map(([n,tick],i)=><g key={i}>
     {circle(191.5+3.3*n,98,4.5,inside,inside)}
     {label(191.5+3.3*n,76,i?'B':'A',inside)}
     {label(191.5+3.3*n,129,String(tick))}
    </g>)}
    {label(177,76,'65535',gray,'end',15)}{label(201,76,'0',gray,'start',15)}
    {label(213,175,'10 counts per division · 1 μs per count',gray,'middle',15)}
  </>),
} satisfies Figures
