import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  6:drawing("Rectangular ligament at separation",
    "A 5.0 mm thickness and unknown intact width bound the rectangular load-bearing part of a section. The tensile load is 9.0 kN. The stated average stress interval is 300 to 360 MPa. No widths are to scale.",180,<>
    {rect(65,67,284,44,paper,ink)}
    {hatch(65,67,105,44)}
    {span(170,349,44,64,'Width ?')}
    {path('M355 67H395 M355 111H395 M389 67V111 M386 75L389 67L392 75 M386 103L389 111L392 103',1,gray)}
    {label(385,95,'5 mm')}
    {label(260,95,'Ligament',inside)}{label(113,139,'Separated',gray,'middle',14)}
    {label(271,157,'Section · NTS',gray,'middle',14)}
  </>),
  7:drawing("Two records on one supply",
    "One power source supplies two loggers. Under continuous power their record-loss probabilities are 0.10 and 0.20 respectively. The record survives if at least one logger preserves it. No failure probabilities are assigned to the supply here.",157,<>
    {rect(15,56,109,44,wash,ink,4)}{label(69,83,'Power')}
    {path('M124 78H160 M160 35V121',1.6)}
    {circle(160,78,3,ink)}
    {[35,121].map((y,i)=><g key={y}>
      {arrow(160,y,203,y,ink,false,1.6)}
      {rect(204,y-19,98,38,wash,ink,3)}
      {label(253,y+5,i?'Logger B':'Logger A')}
      {label(353,y+5,i?'0.20':'0.10',inside)}
    </g>)}
    {label(304,84,'Loss if powered',inside,'middle',14)}
  </>),
  14:drawing("Observed lives of six seals",
    "All six seal records start at time zero. Failure marks lie at 3, 7 and 9 h. Independent censoring marks lie at 4, 5 and 12 h. No survival estimate or count at risk is plotted.",204,<>
    {[3,7,9,4,5,12].map((h,i)=>{
      const x=39+26*h,y=46+i*22
      return <g key={h}>
        {path(`M39 ${y}H${x}`,1.6)}
        {i<3?path(`M${x-5} ${y-5}l10 10m-10 0l10 -10`,2,red):circle(x,y,5,paper,inside)}
        {label(x+12,y+5,h+' h',ink,'start',14)}
      </g>
    })}
    {path('M39 32V174H400',1.35,gray)}
    {label(39,194,'0')}
    {label(134,21,'× Failure',red,'middle',15)}{label(293,21,'○ Censored',inside,'middle',15)}
  </>),
  15:drawing("Stress reversals in one repeated record",
    "Stress visits 0, 180, 60, 120 and 0 MPa in that order. Horizontal spacing denotes record order only. The original trace is shown without closing or reordering any excursions.",193,<>
    {arrow(65,148,399,148,ink,true,1.45)}
    {arrow(65,148,65,9,ink,true,1.45)}
    {[0,60,120,180].map(s=><g key={s}>
      {path(`M65 ${148-.65*s}H377`,1,gray,'none','4 4')}
      {label(54,153-.65*s,String(s),ink,'end')}
    </g>)}
    {path('M65 148L143 31L221 109L299 70L377 148',2.1,inside)}
    {[0,180,60,120,0].map((s,i)=><g key={i}>{circle(65+78*i,148-.65*s,4,paper,inside)}</g>)}
    {label(328,23,'MPa',gray)}
    {label(224,180,'Turning-point order',gray,'middle',15)}
  </>),
} satisfies Record<number,Drawing>
