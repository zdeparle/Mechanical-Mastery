import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two activities between a split and a join",
    "A lasts three days. After it, B takes five and C takes two. Both predecessors must finish before D can start. D takes four days. Node widths and spacing have no scheduling meaning.",192,<>
    {[42,128].map((y,i)=><g key={i}>
      {path(`M88 85H125V${y} M235 ${y}H293V85`,1.6)}
      {arrow(125,y,171,y,ink,true,1.55)}
      {rect(171,y-22,78,44,paper)}
      {label(210,y+5,i?'C · 2':'B · 5')}
    </g>)}
    {circle(125,85,3,ink,ink)}{circle(293,85,3,ink,ink)}
    {rect(13,63,75,44)}{label(51,90,'A · 3')}
    {arrow(293,85,330,85,ink,true,1.55)}
    {rect(330,63,76,44)}{label(368,90,'D · 4')}
    {label(210,180,'Activity durations in days',gray,'middle',15)}
  </>),
  'example-2':drawing("Ready dates and one inspection station",
    "Two parts become available at elapsed days 2 and 4. They require uninterrupted inspections lasting four days and one day on the same station. The duration bars are separate from the timeline. Neither order nor a start time is assigned.",243,<>
    {path('M48 76H384',1.35,gray)}
    {[0,1,2,3,4,5].map(i=><g key={i}>
      {path(`M${56+62*i} 70v12`,1.2,gray)}
      {label(56+62*i,101,String(i))}
    </g>)}
    {[2,4].map((t,i)=><g key={t}>
      {circle(56+62*t,76,4,inside,inside)}
      {label(56+62*t,56,i?'B ready':'A ready',inside)}
    </g>)}
    {label(211,23,'Elapsed days',gray)}
    {rect(34,130,248,23,wash)}{label(297,147,'A · 4 d',ink,'start')}
    {rect(34,168,62,23,wash)}{label(110,185,'B · 1 d',ink,'start')}
    {label(210,223,'Inspections before a 2-day review',gray,'middle',15)}
  </>),
  'assignment':drawing("Two tests using the same stand",
    "A precedes B and C. B leads to test D, C to test E. Both tests need one shared stand and must finish before F, followed by G. Baseline durations in days appear within the nodes. No resource order or task dates have been imposed.",231,<>
    {[55,161].map((y,i)=><g key={i}>
     {path(`M62 108H83V${y} M232 ${y}H258V108`,1.55)}
     {arrow(83,y,100,y,ink,true,1.4)}
     {rect(100,y-24,53,48)}
     {label(126.5,y-3,i?'C':'B')}{label(126.5,y+17,i?'3':'4',gray,'middle',14)}
     {arrow(153,y,179,y,ink,true,1.4)}
     {rect(179,y-24,53,48,paper,inside)}
     {label(205.5,y-3,i?'E':'D',inside)}{label(205.5,y+17,i?'2':'3',inside,'middle',14)}
    </g>)}
    {path('M172 19H239V197H172Z',1,inside,'none','5 4')}
    {label(205,103,'One',inside,'middle',14)}{label(205,122,'stand',inside,'middle',14)}
    {circle(83,108,3,ink,ink)}{circle(258,108,3,ink,ink)}
    {arrow(258,108,276,108,ink,true,1.4)}
    {arrow(329,108,355,108,ink,true,1.4)}
    {[9,276,355].map((x,i)=><g key={i}>
     {rect(x,84,53,48)}
     {label(x+26.5,105,['A','F','G'][i])}{label(x+26.5,125,i===2?'1':'2',gray,'middle',14)}
    </g>)}
    {label(210,218,'Baseline durations in days',gray,'middle',15)}
  </>),
} satisfies Figures
