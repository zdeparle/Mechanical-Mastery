import {drawing,arrow,circle,hatch,label,path,rect,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Common entry and tied events",
    "Eight specimens start together. One failure occurs at 10 h, two censoring events at 12 h and two simultaneous failures at 20 h. The last three remain under observation at 25 h. Each horizontal line represents one record.",243,<>
    {[0,10,12,20,25].map(h=><g key={h}>
      {path(`M${34+13*h} 37V192`,1,gray,'none','3 5')}
      {label(34+13*h,211,String(h))}
    </g>)}
    {[10,12,12,20,20,25,25,25].map((h,i)=>{
      const x=34+13*h,y=49+19*i
      return <g key={i}>
        {path(`M34 ${y}H${x}`,1.6,ink)}
        {h===12?circle(x,y,5,paper,inside):h===25?circle(x,y,3,ink):path(`M${x-5} ${y-5}l10 10m-10 0l10 -10`,2,red)}
      </g>
    })}
    {label(72,23,'× Failure',red,'middle',14)}
    {label(211,23,'○ Censored',inside,'middle',14)}
    {label(346,23,'• Observed',ink,'middle',14)}
    {label(202,235,'Age in hours',gray,'middle',14)}
  </>),
  7:drawing("Two strips in a parallel load path",
    "Two strips span the same end fixtures under 18 kN total tension. Strip A carries 65 percent. The area record for A lists 60 mm² before damage and 15 mm² removed. Damage location is schematic.",196,<>
    {rect(77,24,17,116)}{rect(326,24,17,116)}
    {rect(94,38,232,28,paper)}
    {rect(94,99,232,28,paper)}
    {path('M212 38H239L233 55L222 48Z',1.6,inside,wash)}
    {arrow(75,82,12,82)}{arrow(345,82,408,82)}
    {label(41,68,'18 kN',red)}{label(379,68,'18 kN',red)}
    {label(152,58,'A · 65%')}{label(116,119,'B')}
    {label(252,23,'Loss 15 mm²',inside)}
    {label(210,163,'Original A section 60 mm²')}
    {label(210,187,'Damage schematic',gray,'middle',14)}
  </>),
  11:drawing("Grip spacing held during a compliance change",
    "Two schematic specimen states have the same prescribed grip separation. The initial force is 4.0 kN at 0.25 mm/kN. Compliance then increases to 0.40 mm/kN. No final force is shown.",192,<>
    {[54,144].map((y,i)=><g key={y}>
      {hatch(86,y-24,16,48)}{hatch(318,y-24,16,48)}
      {rect(102,y-10,216,20,paper,ink)}
      {label(210,y+5,i?'0.40 mm/kN':'0.25 mm/kN',inside,'middle',15)}
    </g>)}
    {arrow(84,54,18,54)}{arrow(336,54,402,54)}
    {label(50,40,'4.0 kN',red)}{label(370,40,'4.0 kN',red)}
    {path('M102 84V114M318 84V114',1,gray,'none','3 3')}
    {label(210,103,'Same grip spacing',gray,'middle',15)}
  </>),
  14:drawing("Sliding path over a contact patch",
    "The slider applies 100 N normal to a 200 mm² footprint. A tangential travel arrow identifies 3000 m accumulated sliding distance. The unknown wear depth is not drawn.",163,<>
    {hatch(41,109,337,18)}
    {rect(144,70,132,39,wash,ink,5)}
    {path('M144 109H276',3,inside)}
    {arrow(210,19,210,68)}
    {label(193,42,'100 N',red,'end')}
    {arrow(277,89,392,89,motion,true)}
    {label(341,50,'3000 m',motion)}{label(341,73,'total',motion,'middle',14)}
    {label(210,152,'Footprint 200 mm²',inside)}
  </>),
  16:drawing("Specimen exposure to failure or censoring",
    "Every exposure begins at zero. Three events end in failures at 40, 70 and 90 h. Two further records end as separate right censorings at 100 h. The horizontal scale is elapsed time.",197,<>
    {[40,70,90,100,100].map((h,i)=>{
      const x=37+3.31*h,y=44+25*i
      return <g key={i}>
        {path(`M37 ${y}H${x}`,1.7)}
        {i>2?circle(x,y,5,paper,inside):path(`M${x-5} ${y-5}l10 10m-10 0l10 -10`,2,red)}
        {label(26,y+5,String(i+1),gray,'end',14)}
      </g>
    })}
    {path('M37 31V165H381',1,gray)}
    {[0,40,70,90,100].map(h=><g key={h}>
      {path(`M${37+h*3.31} 159V170`,1,gray)}
      {label(37+3.31*h,186,String(h),ink,'middle',14)}
    </g>)}
    {label(82,21,'× Failure',red,'middle',14)}
    {label(214,21,'○ Censored',inside,'middle',14)}
    {label(359,21,'Age in h',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
