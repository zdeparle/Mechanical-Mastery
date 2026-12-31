import {drawing,ink,gray,inside,path,label} from '../../Ink'

export default drawing('Shaft axes in plan',
  'Two nonparallel shaft centerlines cross in a plan projection. The axes are at different heights at the crossing. This schematic has no coordinate scale.',188,<>
    {path('M60 154 L250 18',1.65,gray,'none','14 4 3 4')}
    {path('M113 18 L197 154',1.65,gray,'none','14 4 3 4')}
    {path('M166 86 H252',1.2)}
    {label(319,82,'crossing',inside,'middle',18)}
    {label(319,108,'in plan',inside,'middle',18)}
    {label(56,62,'axes',ink,'middle',17)}
  </>)
