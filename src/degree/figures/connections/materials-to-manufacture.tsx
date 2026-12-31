import {drawing,ink,wash,red,gray,inside,path,rect,label,axis,arrow,hatch,type PairDrawings} from '../Ink'

export default {
  a:drawing('Rivet between the press platens',
    'The simulated press is partway through compression. A 16.5 kN load acts down on the upper platen. The current separation of the flat platen faces is 16.0 mm. The starting height was 20.0 mm.',238,<>
      {hatch(123,56,155,18)}
      {hatch(123,186,155,18)}
      {rect(162.26,74,76.48,112,wash)}
      {axis(200.5,75,200.5,186)}
      {arrow(200.5,12,200.5,55,red)}
      {label(221,34,'16.5 kN',red,'start')}
      {path('M119 74 H51 M119 186 H51 M58 74 V186',1,gray)}
      {path('M55 82 L58 74 L61 82 Z M55 178 L58 186 L61 178 Z',1,gray,gray)}
      {label(69,135,'16.0 mm',inside,'start')}
      {path('M238.74 121 L284 102 H303',1.1,gray)}
      {label(313,107,'Blank',ink,'start')}
      {label(201,227,'Initial height 20.0 mm')}
    </>),
} satisfies PairDrawings
