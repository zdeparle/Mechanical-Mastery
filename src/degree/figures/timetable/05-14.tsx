import {drawing,ink,paper,wash,green,inside,path,rect,circle,label,arrow} from '../Ink'

export default drawing('Flowmeter before the bearing lines',
  'The meter sees 1.30 L/s before the flow splits. The upper and lower housings require 0.75 L/s and 0.50 L/s respectively. Neither line has a separate meter in this diagram.',208,<>
    {path('M17 104 H153 V60 H276 M153 104 V148 H276',2,ink)}
    {circle(153,104,4,ink)}
    {circle(83,104,22,paper)}
    {path('M69 100 A14 14 0 0 1 97 100 M83 111 L91 93',1.7)}
    {circle(83,111,2.5,ink)}
    {label(82,66,'Meter')}
    {label(78,152,'1.30 L/s',green)}
    {arrow(178,60,247,60,green)}
    {arrow(178,148,247,148,green)}
    {[60,148].map(y=><g key={y}>
    {rect(276,y-34,111,68,wash,ink,5)}
    {circle(332,y,24,paper)}
    {circle(332,y,12,wash)}
    </g>)}
    {label(200,30,'Needs 0.75 L/s',inside)}
    {label(200,187,'Needs 0.50 L/s',inside)}
  </>)
