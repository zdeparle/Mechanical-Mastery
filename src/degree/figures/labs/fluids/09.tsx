import {drawing,ink,wash,gray,green,motion,path,label,arrow,span} from '../../Ink'

export default drawing('Tow length and immersion',
  'The nose and stern mark the length L of one generic float. A dashed arrow gives tow speed U. Its immersed depth is measured below the waterline. Only one outline is shown so different test sizes can be compared independently.',231,<>
    {path('M60 83 H361 L320 163 Q305 178 291 178 H80 L60 124 Z',1.9,ink,wash)}
    {path('M18 124 H392 M23 132 H42 M376 132 H395',1.6,green)}
    {arrow(160,60,271,60,motion)}
    {label(289,65,'U',motion,'middle',19)}
    {label(164,110,'float',ink,'middle',17)}
    {span(60,361,35,79,'L')}
    {path('M299 178 H365 M350 124 V178',1.05,gray)}
    {path('M347 134 L350 124 L353 134 Z M347 168 L350 178 L353 168 Z',1,gray,gray)}
    {path('M350 185 V205 H297',1.15,gray)}
    {label(245,211,'immersion',ink,'middle',17)}
  </>)
