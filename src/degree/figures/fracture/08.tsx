import {drawing,circle,hatch,label,path,rect,span,gray,ink,inside,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Two passes with the same inaccessible group",
    "One tenth of the flaws are inaccessible to both passes. The remaining group is subject to two inspections, each with 95% conditional detection. The common coverage limit is distinct from chance detection.",207,<>
    {label(218,29,'Flaw population',gray)}
    {path('M106 46V39H389V46',1.05,gray)}
    {[63,110].map((y,i)=><g key={y}>
      {label(85,y+25,'Pass '+(i+1),ink,'end')}
      {rect(106,y,283,37,wash)}
      {label(230,y+24,'Accessible · 0.95',inside,'middle',15)}
    </g>)}
    {hatch(360.7,63,28.3,84)}
    {path('M375 151V169H334',1,gray)}
    {label(326,174,'10% inaccessible to either pass',gray,'end',15)}
  </>),
  'assignment':drawing("Checks before a fixed terminal point",
    "Checks occur every 30 thousand cycles after the range is entered. The terminal point is at 105 thousand cycles. A separate 18 thousand cycle scale shows the time needed to intervene. No completion times are overlaid.",215,<>
    {label(26,31,'Range entered',ink,'start')}
    {label(383,31,'Terminal',red,'end')}
    {path('M39 91H375 M39 43V105',1.35,gray)}
    {path('M375 43V105',2.3,red)}
    {[0,30,60,90,105].map((n,i)=><g key={n}>
     {label(39+3.2*n,128,String(n),i===4?red:ink)}
     {i>0&&i<4&&<>
       {path(`M${39+3.2*n} 57V109`,1.6,inside)}
       {circle(39+3.2*n,91,4,inside,inside)}
     </>}
    </g>)}
    {label(228,51,'Checks',inside)}
    {span(40,97.6,177,148,'18')}
    {label(116,172,'Time to intervene',gray,'start',15)}
    {label(210,204,'Thousands of cycles',gray,'middle',15)}
  </>),
} satisfies Figures
