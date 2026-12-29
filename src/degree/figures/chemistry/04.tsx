import {drawing,label,path,rect,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'example-2':drawing('Which material stays on the balance?',
    'Cross-section of the coupon after exposure. The oxide is attached to the aluminum. The dashed weighing boundary surrounds both layers. The net addition of oxygen is 0.480 g. Thicknesses have no assigned scale.',248,<>
    <rect x="50" y="83" width="320" height="125" rx="13" fill="none" stroke={gray} strokeWidth="1.35" strokeDasharray="6 4"/>
    {rect(76,109,268,25,wash)}
    {rect(76,134,268,53,paper)}
    {label(209,126,'Retained oxide',inside)}
    {label(210,166,'Aluminum')}
    {arrow(210,42,210,100,red)}
    {label(210,26,'Oxygen gain 0.480 g',red)}
    {label(210,234,'Weighed together · NTS',gray)}
  </>),
  'example-3':drawing('Conversion and recovery',
    'Reactant enters a conversion stage. Its two outlets are unreacted feed and the product stream entering the separator. The separator has captured and uncaptured product outlets. The percentages refer to different incoming streams.',239,<>
    {arrow(14,94,80,94,ink,true,1.6)}
    {label(43,79,'Feed')}
    {rect(80,64,106,60,wash,ink,5)}
    {rect(242,64,110,60,wash,ink,5)}
    {label(133,90,'Reaction')}{label(133,113,'80%',inside)}
    {label(297,90,'Separator')}{label(297,113,'90%',inside)}
    {arrow(186,94,242,94,inside,true)}
    {arrow(352,94,402,94,inside,true)}
    {arrow(133,124,133,171,gray,true,1.6)}
    {arrow(297,124,297,171,gray,true,1.6)}
    {label(133,197,'Unreacted')}{label(133,218,'feed')}
    {label(297,197,'Uncaptured')}{label(297,218,'product')}
    {path('M379 85V39H353',1,inside)}
    {label(329,28,'Recovered',inside)}
  </>),
  'problem-3':drawing('After flakes separate',
    'A section through the remaining coupon and part of its oxide is inside the dashed weighing boundary. Loose pieces lie outside. The drawing gives no mass scale or net oxygen uptake.',240,<>
    <rect x="22" y="69" width="248" height="122" rx="10" fill="none" stroke={gray} strokeWidth="1.35" strokeDasharray="5 4"/>
    {rect(45,117,202,53,wash)}
    {path('M45 117V95H90L101 117ZM139 117L147 95H205L215 117Z',1.6,ink,paper)}
    {path('M314 111L361 94L366 111L333 127ZM335 153L388 163L375 180L332 173Z',1.6,ink,wash)}
    {label(144,150,'Coupon')}
    {label(149,51,'Weighed',inside)}
    {label(352,62,'Flakes')}
    {label(210,219,'Thicknesses enlarged',gray)}
  </>)
} satisfies Figures
