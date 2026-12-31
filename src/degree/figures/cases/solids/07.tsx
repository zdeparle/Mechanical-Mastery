import {drawing,axis,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  main:drawing("Core, tube and end plates",
    "At left a circular section shows a solid core of diameter 24 mm inside a separate tube with diameters 26 and 32 mm. The lengthwise sketch shows the two rigid plates 600 mm apart. The left plate is fixed and a positive torque acts on the right plate. The lengthwise view is shortened and the clearances are enlarged.",262,<>
    {label(83,23,'Cross section')}
    {circle(83,105,66,wash,ink,1.9)}
    {circle(83,105,53.625,paper,ink,1.8)}
    {circle(83,105,49.5,wash,inside,2)}
    {label(83,97,'Core',inside)}
    {label(83,121,'Ø24 mm',inside)}
    {path('M43 155 L35 181 H50',1,gray)}
    {label(60,187,'Tube',ink,'start')}
    {label(89,214,'ID 26 · OD 32 mm')}
    {label(289,23,'Along the shaft')}
    {hatch(172,58,15,98)}
    {rect(187,55,12,104,paper,ink)}
    {rect(199,68,158,12,wash,ink)}
    {rect(199,134,158,12,wash,ink)}
    {rect(199,86,158,42,wash,inside)}
    {axis(174,107,385,107)}
    {rect(357,55,13,104,paper,ink)}
    {path('M373 73 C419 58 419 156 373 141',1.9,red)}
    {path('M385 140 L373 141 L382 148 Z',1.6,red,red)}
    {label(331,47,'+148 N·m',red)}
    {span(199,357,186,164,'600 mm')}
    {label(287,214,'Fixed at left',gray)}
    {label(210,248,'Core 26 GPa  ·  Tube 78 GPa')}
  </>),
  transfer:drawing("Angular play at the right plate",
    "In this schematic end view the core engages the plate immediately. The advance of the plate relative to the tube before contact is 0.250°. The angle between contact faces is greatly enlarged.",250,<>
    {circle(129,130,103,wash,ink,1.8)}
    {circle(129,130,89,paper,ink,1.6)}
    {path('M192 67 L175 84 L197 112 L215 106 A89 89 0 0 0 192 67 Z',1.8,ink,wash)}
    {path('M129 130 V48 H101 V130 Z',1.8,inside,wash)}
    {circle(129,130,39,paper,inside,2)}
    {circle(129,130,8,wash,inside)}
    {path('M129 130 L192 67 M129 130 V42',1,gray,'none','5 4')}
    {path('M129 75 A55 55 0 0 1 167.89 91.11',2,motion,'none','4 3')}
    {path('M157 88 L167.89 91.11 L163 81',1.7,motion)}
    {path('M148 78 L225 24 H251',1.2,motion)}
    {label(259,30,'0.250° play',motion,'start')}
    {label(128,199,'Core',inside)}
    {path('M129 172 V181',1.2,inside)}
    {path('M104 62 H65 L44 50',1.3,inside)}
    {label(39,34,'Plate',inside)}
    {path('M206 85 H246',1,gray)}
    {label(255,90,'Tube stop',ink,'start')}
    {label(254,152,'Contact detail',gray,'start')}
    {label(254,178,'Play enlarged',gray,'start')}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
