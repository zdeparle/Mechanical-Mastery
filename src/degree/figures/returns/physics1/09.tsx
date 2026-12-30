import {drawing,circle,label,path,rect,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Radial slots at the two settings",
    "Two point sliders are shown on opposite spokes for clarity. Each moves from radius 0.40 m to radius 0.20 m on the same fixture.",206,<>
    {[109,311].map((x,i)=><g key={x}>
      {circle(x,96,77,wash)}{rect(x-72,90,144,12,paper,ink,6)}
      {circle(x,96,5,ink)}
      {[-1,1].map(n=><g key={n}>{circle(x+n*(i?31:62),96,9,red,red)}</g>)}
    </g>)}
    {path('M109 86V53 M171 86V53 M109 61H171 M311 86V53 M342 86V53 M311 61H342',1,gray)}
    {label(118,50,'0.40 m')}{label(326,50,'0.20 m')}
    {label(210,198,'0.50 kg each')}
  </>)
} satisfies PairDrawings
