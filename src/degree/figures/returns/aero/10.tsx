import {drawing,arrow,axis,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Two strips in the wake traverse",
    "The undisturbed stream moves at 14 m/s. Across the traverse the two adjacent 0.050 m strips carry uniform speeds of 8 and 12 m/s. The vertical order shown is arbitrary.",251,<>
    {rect(96,65,222,120,wash,wash)}
    {path('M52 65H315 M52 125H315 M52 185H315',1,gray,'none','5 4')}
    {axis(111,15,111,238)}
    {[35,95,155,215].map((y,i)=><g key={y}>
     {arrow(111,y,111+[14,8,12,14][i]*11,y,i===0||i===3?ink:red)}
     {label(125+[14,8,12,14][i]*11,y+5,['14 m/s','8 m/s','12 m/s','14 m/s'][i],i===0||i===3?ink:red,'start')}
    </g>)}
    {path('M327 65H319V185H327 M319 125H327',1.2,gray)}
    {label(367,104,'0.050 m')}{label(367,164,'0.050 m')}
  </>)
} satisfies PairDrawings
