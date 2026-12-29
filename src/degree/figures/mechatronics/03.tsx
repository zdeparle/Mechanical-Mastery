import {drawing,arrow,circle,label,path,rect,gray,ink,inside,motion,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Six snapshots of channels A and B",
    "In sample order the two-bit words are 00, 01, 11, 01, 00 and 11. Each column contains the simultaneous A and B readings. No transitions are drawn between observations.",226,<>
    {[0,1].map(i=><g key={i}>
     {path(`M69 ${55+82*i}h325 M69 ${90+82*i}h325`,1,gray,'none','3 5')}
     {label(22,78+82*i,i?'B':'A')}
     {label(51,60+82*i,'1',gray)}{label(51,95+82*i,'0',gray)}
    </g>)}
    {['00','01','11','01','00','11'].map((word,i)=><g key={i}>
     {path(`M${91+56*i} 39V188`,.9,gray,'none','3 5')}
     {label(91+56*i,25,word)}
     {circle(91+56*i,90-35*Number(word[0]),4.5,ink,ink)}
     {circle(91+56*i,172-35*Number(word[1]),4.5,inside,inside)}
    </g>)}
    {label(215,213,'Reading order',gray)}
  </>),
  'example-3':drawing("Forward code order and actual polls",
    "One forward cycle follows 00, 01, 11, 10 and 00. The separate polling timeline records 00, 10, 11, 01 and 00 at intervals of 100 microseconds. Hidden edges between observations remain unknown.",243,<>
    {label(213,22,'Forward edge order',gray)}
    {['00','01','11','10','00'].map((word,i)=><g key={i}>
      {rect(34+77*i,41,44,29,wash)}
      {label(56+77*i,61,word)}
      {i<4&&arrow(78+77*i,55,110+77*i,55,motion,true,1.6)}
    </g>)}
    {path('M22 93H398',1,gray,'none','4 4')}
    {label(211,119,'Polled values',inside)}
    {path('M23 164H397',1.4,gray)}
    {['00','10','11','01','00'].map((word,i)=><g key={i}>
     {label(56+77*i,149,word,inside)}
     {circle(56+77*i,164,4,inside,inside)}
     {label(56+77*i,194,String(100*i))}
    </g>)}
    {label(211,225,'Time from first poll, μs',gray)}
  </>),
  'assignment':drawing("Position polls and captured edges",
    "Six position observations through ten milliseconds are plotted as dots. Two independent edge time stamps occur at 3.1 and 7.1 milliseconds. The capture record continues to 15.1 milliseconds with no later edge.",267,<>
    {path('M66 35V126 M66 126H390 M66 185H383.1V206',1.4,gray)}
    {label(104,22,'Unwrapped counts',gray)}
    {[100,101,102].map((v,i)=><g key={v}>
     {label(53,110-29*i,String(v),gray,'end')}
     {path(`M66 ${105-29*i}H276`,.9,gray,'none','3 5')}
    </g>)}
    {[100,100,101,101,102,102].map((v,i)=><g key={i}>
     {circle(66+42*i,105-29*(v-100),4.5,ink,ink)}
     {label(66+42*i,146,String(2*i))}
    </g>)}
    {[3.1,7.1].map(t=><g key={t}>
     {path(`M${66+21*t} 186V163`,1.7,inside)}
     {circle(66+21*t,163,3.5,inside,inside)}
     {label(66+21*t,213,String(t),inside)}
    </g>)}
    {label(383.1,226,'15.1',gray)}
    {label(65,173,'Edges',inside)}
    {label(208,251,'Time on both records, ms',gray)}
  </>),
} satisfies Figures
