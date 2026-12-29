import {drawing, ink, wash, red, gray, motion, path, circle, label, axis, arrow, span, hub, type Figures} from '../Ink'

export default {
  'example-1': drawing("Pitch circles and the line of action",
    "The 24-tooth pinion on the left drives the 72-tooth gear at standard centers. The pitch circles touch at P. The line of action makes 20° with the common tangent. Input speed is +900 rpm with input torque 45 N·m.", 260, <>
    {circle(106,122,33,wash,ink,1.65)}{hub(106,122,12.209999999999999)}{circle(238,122,99,wash,ink,1.65)}{hub(238,122,16)}
    {axis(39,122,366,122)}
    {path('M139 22V229',1,gray,'none','7 4')}
    {path('M105.16 214.99L173.2 28.03',1.9,red)}
    {path('M139 53A69 69 0 0 1 162.6 57.16',1.7,ink)}
    {circle(139,122,3.4,red,red)}
    {label(156,143,'P',red)}{label(117,52,'20°')}
    {label(76,79,'24 teeth')}{label(256,80,'72 teeth')}
    {label(62,177,'+900 rpm',motion)}{label(62,199,'45 N·m')}
    {label(229,245,'Pitch circles · NTS',gray)}
  </>),
  'example-2': drawing("Usable length along the contact path",
    "A straight scale shows a base pitch of 6.0 mm. The initial active length is 9.6 mm. A 1.2 mm loss of usable length is marked at one end for comparison.", 184, <>
    {span(49,367,36,65,'Initial 9.6 mm')}
    {path('M49 66H327.25',3.2)}
    {path('M327.25 66H367',3.2,red)}
    {path('M49 57V75 M327.25 57V75 M367 57V75',1.5)}
    {path('M347 66V95H322',1.1,red)}
    {label(313,101,'1.2 mm removed',red,'end')}
    {path('M49 135H247.75M49 125V145M247.75 125V145',1.8,gray)}
    {label(148,167,'Base pitch 6.0 mm')}
  </>),
  'example-3': drawing("Signed contact locations relative to P",
    "The line of action n is drawn horizontally to the right toward the end of contact. A counterclockwise quarter turn gives the upward t direction. Contact locations are 4 mm before P and 5 mm beyond P. They occur at different times.", 185, <>
    {arrow(28,98,389,98,ink,true,1.6)}{arrow(186,102,186,22,ink,true,1.6)}
    {circle(62,98,4,red,red)}{circle(341,98,4,red,red)}{circle(186,98,4,ink,ink)}
    {label(186,123,'P')}{label(204,29,'t')}{label(397,84,'n')}
    {label(62,80,'−4 mm',red)}{label(341,80,'+5 mm',red)}
    {label(210,158,'Increasing contact coordinate',gray)}
  </>),
} satisfies Figures
