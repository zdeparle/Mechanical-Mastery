import {drawing,label,path,circle,rect,ink,gray,red,wash,paper} from '../Ink'

// The detail has the same ratio of wall thickness to radius as the end view.
export default drawing(
  'Cylinder and enlarged wall',
  'End view with an inner radius of 100 mm. A separate enlarged detail at the right shows the 2 mm wall between the inside and the outside of the cylinder.',
  218,<>
    {circle(113,109,85.68,wash,ink,1)}
    {circle(113,109,84,paper,ink,1)}
    {path('M106 109H120 M113 102V116 M113 109L71 36.254',1.3)}
    {path('M72 46L71 36.254L79 42Z',1,ink,ink)}
    {label(109,149,'100 mm',ink,'middle',22)}
    {rect(184,97,27,24,'none',red)}
    {path('M211 97L283 69 M211 121L283 151',1,gray)}
    {path('M299.18 50A2200 2200 0 0 1 299.18 170H343.20A2244 2244 0 0 0 343.20 50Z',1.6,ink,wash)}
    {[69,89,109,129,149,169].map(y=><g key={y}>
      {path('M300 '+y+'l42 -18',1,gray)}
    </g>)}
    {path('M300 40V23 M344 40V23 M300 33H344',1,gray)}
    {path('M308 30l-8 3 8 3Z M336 30l8 3 -8 3Z',1,gray,gray)}
    {label(355,40,'2 mm',red,'start',22)}
    {label(322,202,'wall detail',ink,'middle',22)}
  </>
)
