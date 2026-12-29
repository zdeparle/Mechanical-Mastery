import {drawing, ink, wash, red, gray, rect, circle, label, type Figures} from '../Ink'

export default {
  'assignment': drawing("One hundred readings, two sample plans",
    "Plan A takes one reading on each of 100 parts. Plan B takes four readings on each of 25 parts. A box represents one independently sampled part. A dot represents a reading from that part. Only the first three parts of each plan are shown.", 213, <>
    {[66,150].map((y,i)=><g key={y}>
     {label(28,y+5,i?'B':'A')}
     {[75,145,215].map(x=><g key={x}>
      {rect(x-26,y-22,52,44,wash,ink,2)}
      {(i?[-15,-5,5,15]:[0]).map(d=><g key={d}>{circle(x+d,y,3.5,red,red)}</g>)}
     </g>)}
     {label(261,y+5,'…')}
     {label(349,y+5,i?'25 parts':'100 parts')}
    </g>)}
    {label(144,27,'Each box is a part',gray)}
    {label(190,201,'One dot per reading',red)}
  </>),
} satisfies Figures
