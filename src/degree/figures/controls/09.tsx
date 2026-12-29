import {drawing,arrow,circle,coil,hatch,label,path,rect,gray,ink,inside,motion,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Physical suspension and commanded force",
    "A 1 kg translating mass is connected to a 9 N/m spring in parallel with a viscous damper of 2 N·s/m. Position increases rightward, as does a positive commanded force.",241,<>
    {hatch(30,31,19,151)}
    {coil(49,67,205,6)}
    {label(124,43,'9 N/m')}
    {path('M49 134H89V119H149 M89 134V149H149 M122 120V148 M122 134H205',1.9)}
    {label(129,175,'2 N·s/m')}
    {rect(205,45,96,117,wash,ink,5)}
    {label(253,110,'1 kg')}
    {rect(182,179,198,10)}
    {circle(225,170.5,8.5)}{circle(281,170.5,8.5)}
    {arrow(221,24,292,24,motion,true,1.6)}{label(311,29,'+x',motion)}
    {arrow(301,104,395,104)}
    {label(348,88,'u',red)}
    {label(210,223,'u = 7(r − x) − 4ẋ',red)}
  </>),
  'example-3':drawing("Handover from manual to automatic force",
    "A selector delivers a manual 7 N command before switching to a three-term controller. Its proportional and derivative inputs contribute plus 3 and minus 1 N. The integral input is unknown.",223,<>
    {label(38,36,'Manual',gray,'start')}
    {label(151,36,'+7 N',red)}
    {path('M220 31H286')}
    {circle(286,31,4)}{circle(286,147,4)}
    {path('M290 34L342 89',2.2,inside)}
    {circle(342,89,4,inside,inside)}
    {arrow(347,89,406,89,ink,true,1.5)}
    {label(378,75,'u',inside)}
    {label(44,152,'P',inside)}
    {label(99,152,'+3 N',ink)}
    {arrow(132,147,180,147,ink,true,1.5)}
    {label(156,92,'D',inside)}
    {label(204,92,'−1 N')}
    {arrow(194,102,194,133,ink,true,1.5)}
    {label(144,206,'I',inside)}
    {label(163,206,'?',inside)}
    {arrow(194,202,194,161,ink,true,1.5)}
    {circle(194,147,13)}{label(194,152,'+')}
    {path('M207 147H282')}
    {label(280,182,'Automatic',gray)}
  </>),
  'assignment':drawing("Seven errors presented to the controller",
    "At quarter-second steps the first four errors are 3 mm, the next two are −0.5 mm and the last is zero. The stems are individual samples. No requested or clipped effort has been calculated.",210,<>
    {path('M55 24V163 M55 130H399',1.3,gray)}
    {label(54,21,'e, mm',gray)}
    {label(42,45,'3',inside)}{label(42,132,'0')}{label(30,153,'−0.5',inside)}
    {[3,3,3,3,-.5,-.5,0].map((v,i)=><g key={i}>
      {path(`M${80+50*i} 130v${-30*v}`,1.7,inside)}
      {circle(80+50*i,130-v*30,4,inside,inside)}
      {label(80+50*i,170,String(i))}
    </g>)}
    {label(221,199,'Sample k · h = 0.25 s',gray,'middle',15)}
  </>),
} satisfies Figures
