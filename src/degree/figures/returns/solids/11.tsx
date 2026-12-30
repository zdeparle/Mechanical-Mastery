import {drawing,label,path,rect,gray,ink,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Gauge grid orientations",
    "All three grid directions are referred to the x axis. The readings are signed microstrain. The drawn lengths indicate orientation only.",234,<>
    {path('M90 185H365 M90 185V17',1,gray)}
    {label(380,191,'x')}{label(72,29,'y')}
    {[0,-30,-90].map(a=><g key={a} transform={`translate(90 185) rotate(${a})`}>
      {rect(36,-7,97,14,wash,ink,3)}
      {path('M43 -3H126V0H43V3H126',1.3,red)}
    </g>)}
    {label(109,49,'+90°  −80',ink,'start')}{label(225,106,'+30°  +100',ink,'start')}{label(240,171,'0°  +40',ink,'start')}
    {label(207,222,'readings in microstrain')}
  </>),
  b:drawing("Axial and inclined grids",
    "Two axial grids lie along x and y. The third grid is at +45° from x toward y. No transformed strain is shown.",197,<>
    {path('M89 158H374 M89 158V11',1,gray)}{label(384,163,'x')}{label(71,26,'y')}
    {[0,-45,-90].map(a=><g key={a} transform={`translate(89 158) rotate(${a})`}>
      {rect(35,-8,95,16,wash,ink,4)}{path('M42 -4H123V0H42V4H123',1.3,red)}
    </g>)}
    {label(209,65,'+45°')}{label(303,139,'axial grids')}{path('M242 144L223 151 M248 127V34H104',1,gray)}
  </>)
} satisfies PairDrawings
