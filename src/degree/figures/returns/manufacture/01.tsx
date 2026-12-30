import {drawing,type PairDrawings,ink,paper,gray,inside,path,circle,label,axis} from '../../Ink'

export default {
  b:drawing('Rough hole and fixed datum',
    'A solid circle marks a rough bore of diameter up to 48.80 mm. A dashed circle marks the 50.00 mm finished bore on the fixed axis. The axis offset can reach 0.35 mm. Differences in radius and position are exaggerated for visibility.',252,<>
      {path('M222 109 A96 96 0 1 0 30 109 A96 96 0 1 0 222 109',1.9,inside,'none','8 4')}
      {circle(141.75,109,69,paper,ink,1.9)}
      {axis(126,32,126,177)}{axis(141.75,39,141.75,177)}{axis(95,109,176,109)}
      {circle(126,109,2.5,inside,inside)}{circle(141.75,109,2.5,ink)}
      {path('M174 25.86 H224 M208.4 91.14 H234 M126 155 H42 M141.75 155 H230',1.2,gray)}
      {path('M116 152 L126 155 L116 158 Z M151.75 152 L141.75 155 L151.75 158 Z',1,ink,ink)}
      {label(236,31,'final diameter',inside,'start',16)}
      {label(236,56,'50.00 mm',inside,'start',17)}
      {label(246,96,'rough diameter',ink,'start',16)}
      {label(246,120,'max 48.80 mm',ink,'start',17)}
      {label(241,164,'axis offset',ink,'start',16)}
      {label(241,188,'up to 0.35 mm',ink,'start',17)}
      {label(210,235,'differences exaggerated',gray,'middle',16)}
    </>)
} satisfies PairDrawings
