import {drawing,arrow,label,path,rect,gray,green,ink,inside,paper,red,wash,type Drawing} from '../../Ink'
// Schematic vessels. Piston height indicates no numerical volume.
const vessel=<>
  {label(102,23,'Constant pressure')}
  {arrow(86,34,86,66,ink,true,1.5)}
  {rect(22,85,132,95,wash,gray)}
  {rect(22,70,132,15,paper,ink)}
  {path('M21 50 V181 H155 V50',2)}
  {label(88,119,'A + inert',inside)}
  {label(88,144,'at start',inside)}
  {label(88,208,'Gas')}
</>
export default {
  main:drawing("Piston and melt indicator",
    "Gas A and an inert component are confined under a constant-pressure piston. Heat rejected by the gas melts part of a 65.0 g indicator at its melting point. The volume and melt readings are separate observations.",224,<>
    {vessel}
    {arrow(165,127,249,127,red)}
    {label(207,112,'Heat',red)}
    {rect(253,84,149,96,paper,ink,3)}
    {rect(257,88,141,88,wash,green)}
    {label(327,69,'65.0 g')}
    {label(327,125,'90.0%')}
    {label(327,149,'liquid by mass')}
    {label(328,208,'Indicator',green)}
  </>),
  transfer:drawing("The second heat sink",
    "The constant-pressure gas now heats a smaller indicator of 55.0 g. It melts completely. Any further heat passes to an unmetered reservoir at the same temperature.",241,<>
    {vessel}
    {path('M162 127 H204 V85 H218 M204 127 V181 H218',1.7,red)}
    {arrow(218,85,248,85,red)}
    {arrow(218,181,248,181,red)}
    {label(215,62,'First',red)}
    {label(208,213,'Excess',red)}
    {rect(253,49,149,70,wash,green,3)}
    {label(327,76,'55.0 g')}
    {label(327,101,'Fully liquid')}
    {rect(253,146,149,70,paper,ink,3)}
    {label(327,174,'Reservoir')}
    {label(327,198,'Unmetered',gray)}
  </>)
} satisfies {main?:Drawing,transfer?:Drawing}
