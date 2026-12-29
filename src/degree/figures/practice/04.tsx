import {drawing,circle,label,path,rect,span,gray,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-3':drawing("A five-year service window and a three-year life",
    "A five-year contract begins now. A band below it shows the length of one machine life. On an independent age scale the year-two market value is USD 1800 and the year-three value is USD 600. No replacement cash flows are combined.",243,<>
    {label(213,24,'Years of service',gray)}
    {rect(45,36,330,27,wash)}
    {[0,1,2,3,4,5].map(n=><g key={n}>
      {path(`M${45+66*n} 36V69`,1,gray)}
      {label(45+66*n,89,String(n))}
    </g>)}
    {span(45,243,127,147,'One life · 3 years')}
    {path('M45 158H243',1.6,inside)}
    {circle(177,158,4,inside,inside)}{circle(243,158,4,inside,inside)}
    {path('M177 158V185H136 M243 158V185H270',1,gray)}
    {label(107,206,'Age 2 · 1800',inside)}
    {label(313,206,'Age 3 · 600',inside)}
    {label(210,232,'Net sale values in USD',gray,'middle',14)}
  </>),
  'assignment':drawing("Two service lives against one contract",
    "The A compressor can serve for three years per life. B can serve for six. A separate vertical marker locates the end of the four-year contract on their shared time scale. Only the first lives are drawn.",247,<>
    {path('M271 36V178',1.55,inside,'none','5 4')}
    {label(263,23,'Four-year contract ends',inside)}
    {rect(63,54,156,39,wash)}
    {label(32,79,'A')}{label(141,79,'3 years')}
    {rect(63,116,312,39,paper)}
    {label(32,141,'B')}{label(141,141,'6 years')}
    {path('M271 115V154',1.55,inside,'none','5 4')}
    {path('M54 178H390',1.4,gray)}
    {[0,1,2,3,4,5,6].map(n=><g key={n}>
     {path(`M${63+52*n} 173v10`,1,gray)}
     {label(63+52*n,204,String(n))}
    </g>)}
    {label(210,233,'Elapsed years',gray)}
  </>),
} satisfies Figures
