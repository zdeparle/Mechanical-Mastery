import {drawing,ink,paper,wash,gray,inside,path,circle,label,arrow,hatch,type PairDrawings} from '../Ink'

export default {
  a:drawing('Nominal stations on the guide plate',
    'The pads sit at x = 0 and 200 mm, with the guide at 300 mm. Positive y points up. At the first pad the offset is +10 μm. The extended reference at the guide has offset +25 μm. The sketch uses nominal positions.',193,<>
      {path('M15 96 H404',1.2,gray,'none','12 4 2 4')}
      {[57,257].map(x=><g key={x}>
      {path('M'+(x-13)+' 123v-14a13 13 0 0 1 26 0v14Z',1.6,ink,wash)}
      {hatch(x-18,123,36,9)}
      {circle(x,96,2.5,ink)}
      </g>)}
      {circle(357,96,14,paper)}
      {path('M337 96 H377 M357 76 V116',1,gray)}
      {label(57,46,'Pad')}
      {label(257,46,'Pad')}
      {label(357,46,'Guide')}
      {arrow(150,96,150,51,ink,true,1.7)}
      {label(150,41,'+y')}
      {label(147,119,'Nominal')}
      {path('M57 143 V155 M257 143 V155 M357 143 V155 M57 149 H386',1,ink)}
      {path('M378 146 L386 149 L378 152',1.6,ink)}
      {label(400,155,'x')}
      {label(57,178,'0')}
      {label(257,178,'200 mm')}
      {label(357,178,'300 mm')}

      {label(57,22,'+10 μm',inside)}
      {label(257,22,'?',inside)}
      {label(357,22,'+25 μm',inside)}
    </>),
  b:drawing('New fixture and probe allowances',
    'In the new fixture each pad can shift up or down by 10 μm. The probe at the guide has a separate ±6 μm error. The sketch uses nominal positions with the guide at 300 mm.',193,<>
      {path('M15 96 H404',1.2,gray,'none','12 4 2 4')}
      {[57,257].map(x=><g key={x}>
      {path('M'+(x-13)+' 123v-14a13 13 0 0 1 26 0v14Z',1.6,ink,wash)}
      {hatch(x-18,123,36,9)}
      {circle(x,96,2.5,ink)}
      </g>)}
      {circle(357,96,14,paper)}
      {path('M337 96 H377 M357 76 V116',1,gray)}
      {label(57,46,'Pad')}
      {label(257,46,'Pad')}
      {label(357,46,'Guide')}
      {arrow(150,96,150,51,ink,true,1.7)}
      {label(150,41,'+y')}
      {label(147,119,'Nominal')}
      {path('M57 143 V155 M257 143 V155 M357 143 V155 M57 149 H386',1,ink)}
      {path('M378 146 L386 149 L378 152',1.6,ink)}
      {label(400,155,'x')}
      {label(57,178,'0')}
      {label(257,178,'200 mm')}
      {label(357,178,'300 mm')}

      {label(57,22,'±10 μm',inside)}
      {label(257,22,'±10 μm',inside)}
      {label(357,22,'±6 μm probe',inside)}
    </>),
} satisfies PairDrawings
