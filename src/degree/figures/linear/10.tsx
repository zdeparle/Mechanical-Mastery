import {drawing,label,path,rect,circle,arrow,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('Which sample feeds each probe?',
    'The two current errors are on the left, the next sample on the right. Each horizontal arrow carries a weight of 0.7. Each diagonal arrow between different probes has weight 0.2. A gap at a crossing denotes separate signals.',242,<>
    {label(74,29,'Current')}{label(344,29,'Next')}
    {arrow(93,72,327,72,ink,true,1.6)}
    {arrow(93,200,327,200,ink,true,1.6)}
    {arrow(91,83,329,189,inside,true,1.8)}
    {path('M91 189L329 83',8,paper)}
    {arrow(91,189,329,83,inside,true,1.8)}
    {[70,350].map(x=><g key={x}>
      {circle(x,72,22,wash)}{circle(x,200,22,wash)}
      {label(x,78,'1')}{label(x,206,'2')}
    </g>)}
    {label(210,58,'0.7')}{label(210,225,'0.7')}
    {label(138,144,'0.2',inside)}{label(284,144,'0.2',inside)}
  </>),
  assignment:drawing('Simultaneous transfer of tracer',
    'At the start vessel 1 holds 80 g of tracer and vessel 2 holds 20 g. The upper arrow sends 30% of the initial amount in vessel 1 to vessel 2. The lower arrow sends 10% of the initial amount in vessel 2 to vessel 1. These are simultaneous transfers.',221,<>
    {[35,277].map((x,i)=><g key={x}>
      {rect(x,54,108,103,wash,ink,10)}
      {label(x+54,93,'Vessel '+(i+1))}
      {label(x+54,128,i?'20 g':'80 g')}
    </g>)}
    {arrow(143,79,277,79,motion)}
    {arrow(277,136,143,136,motion)}
    {label(210,64,'30%',motion)}{label(210,165,'10%',motion)}
    {label(210,201,'Beginning-of-cycle masses',gray)}
  </>)
} satisfies Figures
