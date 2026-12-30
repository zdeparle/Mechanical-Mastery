import {drawing, ink, paper, wash, red, gray, green, motion, inside, path, rect, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

export default {
  2:drawing("Mass accounting in one pour",
    "The casting receives 9.90 kg of the 13.2 kg pour. Machining removes 1.10 kg and half of that removal goes to later recycling. The diagram carries no proportional mass scale.", 215, <>
    {rect(16,38,104,58,paper)}{rect(159,38,105,58,wash)}{rect(303,38,100,58,paper)}
    {label(68,60,'Poured')}{label(68,84,'13.2 kg')}{label(211,60,'Casting')}{label(211,84,'9.90 kg')}
    {label(353,60,'Part')}{label(353,84,'Mass ?')}
    {arrow(120,67,159,67,ink,true)}{arrow(264,67,303,67,ink,true)}
    {path('M68 96V134 M211 96V135',1.4,gray)}
    {label(68,154,'Feed metal')}{label(68,176,'and runner')}
    {label(211,154,'1.10 kg')}{label(211,176,'removed')}
    {arrow(264,163,300,163,green,true)}
    {label(349,155,'Half',green)}{label(334,188,'Later recycling',green)}
  </>),
  4:drawing("Racetrack punch outline",
    "The punch has two parallel 24 mm straight runs and semicircular ends of radius 5 mm. The full outline cuts a sheet of thickness 1.8 mm in one stroke.", 200, <>
    {path('M104 69H296A40 40 0 0 1 296 149H104A40 40 0 0 1 104 69Z',2,ink,wash)}
    {axis(42,109,368,109)}{axis(104,56,104,162)}{axis(296,56,296,162)}
    {span(104,296,39,54,'24 mm')}{path('M296 109L324.284 80.716L342 63',1,inside)}
    {circle(296,109,3,inside)}{label(353,50,'R 5 mm',inside)}
    {label(206,185,'Sheet thickness 1.8 mm',gray)}
  </>),
  6:drawing("Facing an annular workpiece",
    "The tool feeds inward from the 100 mm diameter to the 20 mm opening. The broken-line arrow depicts only engaged radial travel. The 3 mm allowance is additional.", 225, <>
    {circle(140,105,88,wash)}{circle(140,105,17.6,paper)}
    {axis(27,105,248,105)}{axis(140,9,140,202)}
    {arrow(77.775,42.775,127.555,92.555,motion)}{label(47,35,'Feed',motion)}
    {path('M216.21 61L252 40H288 M152.445 117.445L206 147H284',1,gray)}
    {label(298,45,'Ø100 mm',ink,'start')}{label(294,152,'Ø20 mm',ink,'start')}
    {label(304,187,'Extra travel')}{label(304,211,'3 mm',gray)}
  </>),
  11:drawing("Rake face and force directions",
    "The cutting component points right and the thrust component points up. The rake face is tilted 10° toward the right from vertical. The force arrows use one scale. The rake line is a geometric reference.", 227, <>
    {axis(91,15,91,199)}{path('M91 182L119.479 20.492',2,inside)}
    {path('M91 66A116 116 0 0 1 111.143 67.762',1,gray)}{label(61,60,'10°',inside)}
    {arrow(91,182,331,182)}{arrow(91,182,91,102)}
    {label(47,123,'200 N',red)}{label(309,162,'600 N',red)}
    {path('M115 46H173',1,inside)}{label(186,51,'Rake face',inside,'start')}
  </>),
} satisfies Record<number,Drawing>
