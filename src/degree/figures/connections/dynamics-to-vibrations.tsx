import {drawing,ink,paper,wash,red,gray,inside,path,rect,circle,label,axis,arrow,hatch,hub,type PairDrawings} from '../Ink'

export default {
  a:drawing('Press crank at the holding angle',
    'One equivalent slot layout for the stated travel law. The crank of radius 25 mm is turned 30° from the leftward horizontal. The 360 N force opposes positive slider travel.',238,<>
      {hatch(221,86,99,10)}
      {hatch(221,129,99,10)}
      {rect(91.646,102,232,21,wash)}
      {rect(75.646,22,32,180,wash,ink,8)}
      {rect(83.646,32,16,160,paper,ink,8)}
      {path('M154 112 L91.646 148',15,ink)}
      {path('M154 112 L91.646 148',11,paper)}
      {hub(154,112,13)}
      {circle(91.646,148,8,wash)}
      {circle(91.646,148,3,paper)}
      {arrow(243,27,305,27,ink,true,1.6)}
      {label(321,33,'+x')}
      {label(269,68,'Slider')}

      {axis(19,112,152,112)}
      {path('M48 112 A106 106 0 0 0 62.2 165 M48 173.2 L83 153',1.4,inside)}
      {path('M54 160 L62.2 165 L62.2 155',1.7,inside)}
      {label(28,146,'30°',inside)}
      {path('M124 139 L161 172 H176',1.2,gray)}
      {label(185,178,'a = 25 mm',ink,'start')}
      {arrow(403,112,325,112,red)}
      {label(367,94,'360 N',red)}
      {label(95,225,'Slot layout')}
    </>),
  b:drawing('Unpowered press at the reference pose',
    'The same travel law is illustrated by a crank and slot at θ = 0. The crank inertia is 0.080 kg·m². The force on the slider points toward decreasing x. The force label uses x in meters.',238,<>
      {hatch(221,86,99,10)}
      {hatch(221,129,99,10)}
      {rect(82,102,232,21,wash)}
      {rect(66,22,32,180,wash,ink,8)}
      {rect(74,32,16,160,paper,ink,8)}
      {path('M154 112 L82 112',15,ink)}
      {path('M154 112 L82 112',11,paper)}
      {hub(154,112,13)}
      {circle(82,112,8,wash)}
      {circle(82,112,3,paper)}
      {arrow(243,27,305,27,ink,true,1.6)}
      {label(321,33,'+x')}
      {label(269,68,'Slider')}

      {path('M111 76 L119 101',1.2,gray)}
      {label(139,68,'θ = 0',inside)}
      {path('M154 126 V162 H176',1.2,gray)}
      {label(185,168,'0.080 kg·m²',ink,'start')}
      {arrow(402,112,315,112,red)}
      {label(257,204,'−(200 + 3000x) N',red)}
      {label(257,227,'x in meters')}
    </>),
} satisfies PairDrawings
