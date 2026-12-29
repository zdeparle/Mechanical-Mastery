import {drawing,label,path,rect,circle,span,axis,arrow,hatch,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('A notch at the upper corner',
    'The original rectangle extends 300 mm right and 200 mm up from O. A dashed outline completes the removed upper-right corner, 100 mm wide by 80 mm high. All dimensions are in millimeters.',307,<>
    {path('M74 241V41H274V121H374V241Z',2,ink,wash)}
    {path('M274 41H374V121',1,gray,'none','5 5')}
    {span(274,374,29,36,'100')}
    {path('M74 41H27M74 241H27M35 41V241M30 51L35 41L40 51M30 231L35 241L40 231',1,gray)}
    {label(35,146,'200')}
    {path('M374 41H399M380 121H399M391 41V121M387 49L391 41L395 49M387 113L391 121L395 113',1,gray)}
    {label(391,87,'80')}
    {span(74,374,285,249,'300')}
    {circle(74,241,3,ink)}{label(57,260,'O')}{label(384,289,'mm',gray,'start',15)}
    {label(323,89,'Cutout',gray)}
  </>),
  'example-2':drawing('A linearly increasing load',
    'Downward line load across a span of 3.00 m. Its intensity varies along one straight line from 1.00 kN/m at the left end to 7.00 kN/m at the right.',236,<>
    {rect(43,159,334,14,wash,ink,2)}
    {path('M50 141L370 45',1.8,red)}
    {Array.from({length:11},(_,i)=><g key={i}>{arrow(50+32*i,141-9.6*i,50+32*i,157,red,false,1.55)}</g>)}
    {label(86,107,'1.00 kN/m',red)}{label(351,29,'7.00 kN/m',red)}
    {span(50,370,215,180,'3.00 m')}
  </>),
  'example-3':drawing('Shared wall, different liquid levels',
    'A vertical panel one meter wide extends from elevation 0 to 1.00 m in the common divider. On the left, 10.0 kN/m³ liquid stands at 1.18 m. On the right, 13.0 kN/m³ liquid reaches 1.00 m. Both tanks are open to the same pressure.',265,<>
    {rect(65,43,138,177,wash,'none')}{rect(215,70,134,150,wash,'none')}
    {hatch(202,20,14,50)}{rect(202,70,14,150,paper,ink,1)}
    {path('M63 21V220H350V42',2)}
    {path('M64 43H201M216 70H350M102 50H133M112 56H123M260 77H291M270 83H281',1.5,gray)}
    {axis(41,220,377,220)}
    {label(131,144,'10.0 kN/m³')}{label(283,144,'13.0 kN/m³')}
    {path('M57 43H26M36 43V220H57M31 51L36 43L41 51M31 212L36 220L41 212M358 70H394M384 70V220H358M379 78L384 70L389 78M379 212L384 220L389 212',1,gray)}
    <g transform="translate(36 132) rotate(-90)">{label(0,5,'1.18 m')}</g>
    <g transform="translate(384 145) rotate(-90)">{label(0,5,'1.00 m')}</g>
    {path('M209 192V232L227 243H242',1,gray)}{label(252,248,'Panel',ink,'start')}
    {label(70,247,'z = 0',gray,'start')}
  </>)
} satisfies Figures
