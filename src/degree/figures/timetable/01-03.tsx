import {drawing,label,path,rect,circle,arrow,axis,red,ink,gray,wash} from '../Ink'

export default drawing(
  'Axial tie and end view',
  'Opposed axial pulls act along the center of the tie. The enlarged end view shows the full 8 mm diameter through the circular section.',
  199,<>
    {rect(75,91,127,38,wash)}
    {axis(69,110,207,110)}
    {arrow(75,110,16,110)}
    {arrow(202,110,261,110)}
    {label(44,81,'1.2 kN',red,'middle',22)}
    {label(234,81,'1.2 kN',red,'middle',22)}
    {circle(341,110,61,wash)}
    {axis(272,110,410,110)}
    {axis(341,41,341,179)}
    {path('M280 103V29 M402 103V29 M280 36H402',1,gray)}
    {path('M289 33l-9 3 9 3Z M393 33l9 3 -9 3Z',1,ink,ink)}
    {label(341,28,'8 mm',ink,'middle',22)}
    {label(139,163,'tie',ink,'middle',22)}
  </>
)
