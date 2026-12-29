import {drawing,label,path,rect,circle,span,axis,arrow,hatch,gray,wash,red,green,type Figures} from '../Ink'

function loadCells(left:number,right:number,load:number,P:string,a:string,b:string,x:string){
  return <>
    {rect(40,103,351,17,wash)}
    {arrow(load,40,load,103)}
    {label(load,26,P+' N',red)}
    {[left,right].map((v,i)=><g key={v}>
      {arrow(v,179,v,120,green,true)}
      {label(v+(i?20:-20),164,i?'B':'A',green)}
      {path('M'+v+' 184V211',1,gray)}
    </g>)}
    {path('M40 124V211M34 204H395',1,gray)}
    {path('M'+load+' 124V211',1,gray,'none','3 5')}
    {label(40,234,'0')}{label(left,234,a)}{label(right,234,b)}{label(load,234,x)}
    {label(206,265,'Position (m)',gray)}
  </>
}
function trial(d:number,P:number,A:number,B:number){
  const x=62+144*d,scale=88/P
  return <>
    {rect(44,128,324,14,wash)}
    {arrow(x,40,x,128)}
    {label(x,26,P+' N',red)}
    {span(62,x,101,121,d+' m')}
    {arrow(62,142+scale*A,62,142,green,true)}
    {arrow(350,142+scale*B,350,142,green,true)}
    {label(82,171,A+' N',green,'start')}
    {label(330,171,B+' N',green,'end')}
    {span(62,350,240,208,'2 m')}
    {label(206,272,'Proposed reactions',green)}
  </>
}
export default {
  'example-1':drawing('Positions from one survey mark',
    'The tared platform has upward cell reactions A at 0.2 m and B at 1.0 m. A downward 400 N point load acts at 0.5 m. All three coordinates use the same origin. The reaction arrows show directions only.',281,loadCells(104,360,200,'400','0.2','1.0','0.5')),
  'example-2':drawing('A proposed pair of forces',
    'On a span of two meters the trial reactions are 100 N up at the left and 200 N up at the right. The 300 N load acts downward 1.5 m from the left. Force arrows share one scale.',290,trial(1.5,300,100,200)),
  'problem-1':drawing('Three stations on the platform',
    'A 360 N load at 0.55 m acts down. Cell A is at 0.10 m and B is at 0.70 m. The two open arrows show possible upward reaction directions only. The scale starts at the survey origin.',281,loadCells(86,362,293,'360','0.10','0.70','0.55')),
  'problem-2':drawing('Check the proposed reactions',
    'Proposed reactions of 100 N each point up at the ends of a two meter span. A downward 200 N force acts 1.2 m from the left. The unknown is the signed moment residual, not another applied couple.',290,trial(1.2,200,100,100)),
  'problem-3':drawing('Two cells on the same vertical',
    'Both hypothetical reactions lie along a common vertical at the left. The downward force acts along another vertical 20 mm to the right. The arrows on the common line have unknown magnitudes. No couple is available.',254,<>
    {rect(47,122,332,14,wash)}
    {axis(120,33,120,232)}
    {span(120,292,44,117,'20 mm')}
    {arrow(292,63,292,122)}
    {label(315,86,'Load',red,'start')}
    {arrow(120,176,120,136,green,true)}
    {arrow(120,223,120,184,green,true)}
    {label(144,153,'A',green,'start')}{label(144,201,'B',green,'start')}
    {label(207,235,'Common line',gray,'start')}
    {path('M193 230H130',1,gray)}
  </>),
  'problem-4':drawing('Two readings, one unknown position',
    'Two upward cell reactions 0.50 m apart measure 75 N at the left and 225 N at the right. Their arrows are drawn to one force scale. The point load and its line of action are omitted so the location stays unknown.',217,<>
    {rect(43,64,334,17,wash)}
    {span(75,345,45,62,'0.50 m')}
    {arrow(75,115,75,81,green,true)}
    {arrow(345,183,345,81,green,true)}
    {label(97,110,'75 N',green,'start')}{label(321,110,'225 N',green,'end')}
    {label(209,205,'Cell forces only',gray)}
  </>),
  assignment:drawing('Where can the package be placed?',
    'The horizontal range above the platform marks possible positions for a single 500 N load, from 0.10 to 0.90 m. Two compression-only contacts beneath it are at 0.15 and 0.85 m. There is no connection to resist uplift.',264,<>
    {label(210,24,'500 N · one position at a time',red)}
    {path('M74 66H346',2,red)}
    {[74,346].map(x=><g key={x}>
      {circle(x,66,3.8,red,red)}
      {path('M'+x+' 71V112',1,red,'none','3 5')}
    </g>)}
    {label(74,52,'0.10',red)}{label(346,52,'0.90',red)}
    {rect(40,112,340,17,wash)}
    {[91,329].map((x,i)=><g key={x}>
      {rect(x-17,145,34,33,wash)}
      {circle(x,137,8)}
      {hatch(x-26,178,52,11)}
      {label(x,213,i?'0.85':'0.15')}
    </g>)}
    {label(208,168,'Contacts')}
    {label(208,250,'Positions in m',gray)}
  </>)
} satisfies Figures
