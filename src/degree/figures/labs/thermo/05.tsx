import {drawing,ink,paper,wash,gray,path,rect,circle,label} from '../../Ink'

export default drawing('Pressure channel on a piston',
  'A line from the fixed mass of gas in the simulated cylinder connects to one side of a pressure channel. Its other port uses an unknown constant reference b. The channel logs p.',220,<>
    {path('M32 62 H24 V187 H253 M32 62 H88 M100 62 H253 M88 62 V38 H283 M100 62 V50 H283',2)}
    {rect(188,64,25,121,wash)}
    {rect(213,116,90,17,paper,ink)}
    {path('M194 64 V185 M207 64 V185',1.1,gray)}
    {circle(312,44,29,wash,ink,1.7)}
    {path('M341 44 H382 V98',1.8)}
    {circle(382,98,3)}
    {label(312,51,'p',ink,'middle',20)}
    {label(193,27,'pressure p',ink,'middle',17)}
    {label(344,178,'reference b',gray,'middle',16)}
    {label(344,151,'unknown',gray,'middle',16)}
    {path('M382 108 V126 H344 V132',1.2,gray)}
    {label(108,131,'gas',ink,'middle',19)}
    {label(201,210,'piston',ink,'middle',17)}
  </>)
