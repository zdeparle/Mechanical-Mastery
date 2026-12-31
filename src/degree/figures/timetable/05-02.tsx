import {drawing,ink,paper,wash,gray,green,inside,path,circle,label,axis,hatch} from '../Ink'

export default drawing('Gauge below the original port',
  'A water-filled line connects a port to a gauge. The gauge center is 0.50 m lower than the port. At its new position the gauge reads 4.9 kPa higher.',223,<>
    {path('M28 26 H128 V46 H28',1.8,ink,wash)}
    {hatch(124,25,8,22,5)}
    {path('M128 30 H193 V149 H204 V161 H181 V42 H128 Z',1.6,ink,wash)}
    {axis(76,36,204,36)}
    {axis(166,155,268,155)}
    {circle(128,36,4,paper,ink)}
    {label(78,74,'Original port')}
    {path('M204 36 H313 M279 155 H313 M305 36 V155',1,gray)}
    {path('M302 44 L305 36 L308 44 Z M302 147 L305 155 L308 147 Z',1,gray,gray)}
    {label(316,101,'0.50 m',inside,'start')}
    {label(159,120,'Water',green,'end')}
    {path('M162 114 H187',1,green)}
    {circle(235,155,38,paper)}
    {circle(235,155,31,paper,gray,1)}
    {path('M214 151 A21 21 0 0 1 256 151',1.5)}
    {path('M235 161 L245 139',2.5,inside)}
    {circle(235,161,3,ink)}
    {label(235,210,'+4.9 kPa',inside)}
  </>)
