import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, type Figures} from '../Ink'

export default {
  'example-1': drawing("Delays in a seven-cycle sample",
    "The seven delays in milliseconds are 4, 4, 5, 6, 6, 7 and 24. One dot represents one reading. Repeated values stack vertically. The time scale is continuous through the gap between 7 and 24.", 149, <>
    {path('M34 86H388',1.4)}
    {Array.from({length:23},(_,i)=><g key={i}>
     {path('M'+(34+16*i)+' 86v6',1.15,gray)}
    </g>)}
    {[[4,0],[4,1],[5,0],[6,0],[6,1],[7,0],[24,0]].map(([v,l],i)=><g key={i}>
     {circle(34+16*(v-3),68-17*l,5,ink,ink)}
    </g>)}
    {[4,6,10,15,20,24].map(d=><g key={d}>
     {label(34+16*(d-3),112,String(d))}
    </g>)}
    {label(210,138,'Cycle delay in ms',gray)}
  </>),
  'example-2': drawing("Output versus sample count",
    "The day shift makes 800 housings and the night shift 200. Equal samples of 20 give mean masses 102 g by day and 112 g by night. The horizontal production bar is proportional to output. The sample boxes show counts.", 203, <>
    {rect(25,49,296,35,wash,ink)}
    {rect(321,49,74,35,paper,ink)}
    {label(173,72,'800')}{label(358,72,'200')}
    {label(161,33,'Day')}{label(358,33,'Night')}
    {path('M103 84V112 M359 84V100H311V112',1.2,gray)}
    {[103,311].map((x,i)=><g key={x}>
     {rect(x-72,112,144,64,paper,gray,4)}
     {label(x,138,'20 sampled')}
     {label(x,161,i?'112 g':'102 g',red)}
    </g>)}
  </>),
} satisfies Figures
