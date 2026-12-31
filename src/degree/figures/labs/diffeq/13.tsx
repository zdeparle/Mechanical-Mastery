import {drawing,ink,paper,wash,inside,path,rect,circle,label,span,hatch} from '../../Ink'

export default drawing('Probes along the bar',
  'The two ends of a uniform bar are insulated in the model. One temperature probe samples each end of the 200 mm bar and a third samples the midpoint.',205,<>
    {rect(45,95,330,42,wash)}
    {hatch(29,95,16,42)}
    {hatch(375,95,16,42)}
    {[45,210,375].map((x,i)=><g key={x}>
      {path('M'+x+' 44 V116',1.7,inside)}
      {circle(x,116,5,paper,inside,2)}
      {label(x,31,['left','midpoint','right'][i],ink,'middle',17)}
    </g>)}
    {label(129,122,'bar',ink,'middle',17)}
    {label(284,74,'probes',inside,'middle',17)}
    {path('M250 69 H222 M318 69 H365',1.2,inside)}
    {span(45,375,180,145,'200 mm')}
  </>)
