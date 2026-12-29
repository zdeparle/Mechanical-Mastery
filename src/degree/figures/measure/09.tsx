import {drawing, ink, paper, wash, red, gray, green, path, rect, circle, label, arrow, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Two leads in the resistance reading",
    "The meter connects to a sensing element through two leads of 0.20 Ω each. The same current traverses both leads and the element. The complete measurement reads 115.80 Ω. The sensing resistance is unknown.", 197, <>
    {rect(15,48,106,100,wash,ink,6)}
    {label(68,84,'Meter')}{label(68,114,'115.80 Ω',red)}
    {path('M121 69H313V127H121',1.6,ink)}
    {circle(121,69,4,paper,ink)}{circle(121,127,4,paper,ink)}
    {rect(179,60,50,18)}
    {label(204,51,"0.20 Ω",ink,'middle')}{rect(179,118,50,18)}
    {label(204,158,"0.20 Ω",ink,'middle')}
    {rect(304,78,18,40,paper,red)}
    {path('M279 110L310 100M310 100L329 94',1.5,red)}
    {label(365,104,'Sensor')}
    {label(205,184,'Lead resistance',gray)}
  </>),
  'problem-2': drawing("Separate excitation and sense wires",
    "Two outer leads supply current to the RTD element. A separate pair of wires joins the same element terminals to an ideal high-impedance voltmeter. The bath is held at constant temperature.", 225, <>
    {path('M42 55H309V171H42ZM155 86H309M155 140H309M155 86V140',1.6,ink)}
    {circle(42,113,22)}
    {arrow(42,125,42,101,red)}
    {label(74,118,"I",ink,'start')}
    {circle(155,113,20,paper,ink)}
    {label(155,119,'V')}
    {circle(309,86,3.1,ink,ink)}{circle(309,140,3.1,ink,ink)}
    {rect(300,92,18,42,paper,red)}
    {path('M299 127L322 99',1.4,red)}
    {path('M268 38V192H385V38',1.3,gray)}
    {path('M268 70H385',1.5,green)}
    {arrow(85,55,133,55,red)}
    {arrow(133,171,85,171,red)}
    {label(342,119,'RTD')}
    {label(136,33,'Four-wire')}
    {label(328,214,'Bath',green)}
  </>),
  'problem-5': drawing("A sensor between surface and ambient",
    "One path connects the surface of unknown temperature to the sensor at 70 °C. Its conductance is 0.080 W/K. The other connects the sensor to ambient at 22 °C and has conductance 0.020 W/K. There are no other paths.", 169, <>
    {hatch(25,27,20,102)}
    {path('M45 27V129',2.6,red)}
    {coil(45,79,197,5,9)}
    {coil(223,79,384,5,9)}
    {circle(210,79,13,paper,ink,2)}
    {circle(384,79,4.2,green,green)}
    {label(118,49,'0.080 W/K')}
    {label(305,49,'0.020 W/K')}
    {label(210,115,'70 °C')}
    {label(62,152,'Surface',red)}
    {label(210,152,'Sensor')}
    {label(363,113,'22 °C',green)}
    {label(363,152,'Ambient',green)}
  </>),
} satisfies Figures
