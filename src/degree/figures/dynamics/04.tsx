import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, arrow, span, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("Spring compressed before motion",
    "A 6 kg cart receives a 90 N push toward a 400 N/m spring. The spring starts compressed by 0.05 m. A dashed outline marks the cart after 0.30 m of travel. The positions are schematic.", 211, <>
    {hatch(386,44,12,104)}{path('M17 145H386',2)}
    {hatch(60,146,42,8)}{hatch(298,146,42,8)}
    {rect(96,86,79,43,wash,ink,3)}{label(136,113,'6 kg')}
    {circle(112,137,8)}{circle(159,137,8)}{circle(112,137,2.5,wash)}{circle(159,137,2.5,wash)}
    {arrow(16,107,93,107)}{label(52,94,'90 N',red)}
    {path('M216 90V81H295V90M216 123V132H295V123',1.3,gray,'none','5 4')}
    {coil(175,107,386,10,9)}{path('M175 88V126M386 88V126',2,red)}
    {label(282,70,'400 N/m')}
    {label(283,20,'Initial compression',gray)}{label(283,44,'0.05 m',red)}
    {span(135.5,255.5,190,156,'0.30 m')}
    {label(378,194,'NTS',gray,'end',15)}
  </>),
  'problem-2': drawing("Two horizontal forces on one cart",
    "A drive pulls a cart right with 120 N against a 75 N resistance to the left. Its speed is 4 m/s to the right. Arrows represent horizontal actions only.", 167, <>
    {path('M30 140H389',1.8)}{path('M30 147H389',1,gray)}
    {rect(150,73,120,43,wash,ink,4)}{rect(162,62,96,11,paper)}
    {circle(171,128,12)}{circle(249,128,12)}{circle(171,128,4,wash)}{circle(249,128,4,wash)}
    {path('M162 85H258M162 104H258',1,gray)}
    {arrow(149,94,74,94)}{arrow(271,94,391,94)}
    {label(104,80,'75 N',red)}{label(332,80,'120 N',red)}
    {label(90,122,'Resistance',gray,'middle',15)}{label(331,121,'Drive',gray)}
    {arrow(155,39,265,39,motion)}{label(210,27,'4 m/s',motion)}
  </>),
} satisfies Figures
