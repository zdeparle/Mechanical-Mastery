import {drawing,arrow,circle,label,path,gray,ink,inside,paper,red,type Drawing} from '../../Ink'
function bed(reversed:boolean){
  const y=reversed?54:68
  return <>
    {label(22,22,'Plan',gray)}
    {arrow(78,133,303,133,ink,true,1.2)}
    {arrow(78,133,78,10,ink,true,1.2)}
    {label(320,139,'x')}
    {label(60,22,'y')}
    {circle(78,133,5,ink)}
    {circle(78,29,5,ink)}
    {circle(234,133,5,ink)}
    {label(56,139,'O')}
    {label(95,32,'B at 0.48 m',ink,'start')}
    {label(234,156,'A at 0.72 m')}
    {path(`M80 ${y} H250`,1,gray,'none','5 5')}
    {arrow(250,y,354,y,red)}
    {label(302,y-11,reversed?'P · y variable':'P · y = 0.30 m',red)}
    {path('M78 98.33 H208',2,inside)}
    {(reversed?[0,1,2,3]:[1,2,3,4]).map(i=><g key={i} transform={`translate(${78+i*32.5} 98.33)`}>
      {circle(0,0,3.5+(reversed?4-i:i)*.7,paper,inside)}
      {path('M-3 -3 L3 3 M-3 3 L3 -3',1.2,inside)}
    </g>)}
    {label(224,104,'Load at y = 0.16 m',inside,'start')}
    {path('M14 166 H406',.8,gray,'none','4 5')}
    {arrow(78,244,389,244,ink,true,1.3)}
    {arrow(37,244,37,198,ink,true,1.3)}
    {label(37,188,'z')}
    {label(402,249,'x')}
    <g transform={reversed?'translate(286 0) scale(-1 1)':undefined}>
      {path('M78 242 L208 194',1.6,inside)}
      {[1,2,3,4].map(i=><g key={i}>{arrow(78+32.5*i,242-i*12,78+32.5*i,242,inside,false,1.4)}</g>)}
    </g>
    {label(reversed?132:171,188,'1200 N/m',inside)}
    {label(144,262,'0.60 m')}
    {path('M208 242 V250',1.4,gray)}
    {arrow(250,192,354,192,red)}
    {label(371,197,'P',red)}
    {path('M250 194 V242 M245 194 H255 M245 242 H255',1,gray)}
    {label(260,224,'z = 0.24 m',ink,'start')}
  </>
}
export default {
  main:drawing("Test bed in two views",
    "In plan the three feet mark the origin and positive x and y stations. The pull is above the bed, along positive x at y = 0.30 m. Downward load at y = 0.16 m grows toward the right. The lower view shows the height of the pull and the intensity profile.",270,<>
    {bed(false)}
  </>),
  transfer:drawing("Reversed line load",
    "The three contacts and height of the pull are unchanged. The downward load is highest at x = 0 and vanishes at x = 0.60 m. In the plan view the pull is sketched at one illustrative lateral position. Its signed offset can be selected.",270,<>
    {bed(true)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
