import {drawing,ink,gray,paper,wash,red,path,rect,circle,label} from '../../Ink'
import {tip} from '../../LabLines'

export default drawing("Two independent bore inspections",
  "Two separate trays hold independent samples of nine parts from one bore grinding process. Sample A is the planned inspection. Sample B is diagnostic. Positions in the trays do not identify pairs.",261,<>
    {label(210,24,'bore grinding',ink,'middle',17)}
    {path('M210 34 V48 H103 V69 M210 48 H317 V69',1.6,ink)}
    {tip(103,69,90,ink)}{tip(317,69,90,ink)}
    {[103,317].map((x,i)=><g key={i}>
      {rect(x-75,78,150,141,wash,ink,5)}
      {rect(x-70,83,140,131,paper,gray,3)}
      {Array.from({length:9},(_,n)=>{
        const v=Math.floor(n/3),u=n%3
        const a=x+(u-1)*42+(i?(v===1?-7:7):0),b=148+(v-1)*42
        return <g key={n}>
          {circle(a,b,16,wash,ink,1.6)}
          {circle(a,b,8,paper,ink,1.4)}
          {path('M'+(a-11)+' '+(b+6)+'q4 9 14 6',.95,gray)}
          {path('M'+(a-4)+' '+(b-9)+'q9 -4 13 6',.8,gray)}
        </g>
      })}
      {label(x,246,i?'B · diagnostic':'A · planned',i?ink:red,'middle',17)}
    </g>)}
  </>)
