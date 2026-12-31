import {drawing,ink,wash,green,inside,path,rect,circle,label,arrow} from '../Ink'

export default drawing('One drive and two shaft loads',
  'A 3 kW drive supplies both a cutter and a hydraulic pump. The pump efficiency is 75%. The liquid flows at 0.002 m³/s with a total pressure rise of 300 kPa.',232,<>
    {rect(17,84,100,61,wash,ink,3)}
    {label(67,109,'Drive')}
    {label(67,133,'3 kW',inside)}
    {path('M117 115 H172 V54 H229 M172 115 V161 H226',2)}
    {circle(172,115,3.5,ink)}
    {rect(229,28,107,52,wash,ink,3)}
    {label(282,60,'Cutter')}
    {circle(266,161,40,wash)}
    {label(266,153,'Pump')}
    {label(266,177,'75%',inside)}
    {arrow(304,161,397,161,green)}
    {label(342,110,'Rise 300 kPa',green)}
    {label(321,220,'0.002 m³/s',green)}
    {label(155,220,'Hydraulic flow',green)}
  </>)
