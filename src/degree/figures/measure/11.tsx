import {drawing, ink, paper, wash, red, gray, motion, path, rect, circle, label, axis, arrow, span, hatch, coil, type Figures} from '../Ink'

export default {
  'example-1': drawing("A direct screw drive and a count reversal",
    "One encoder turn is one screw turn. The screw has lead 8 mm per turn. Channel A produces 500 cycles per turn, decoded at four transitions per cycle. The first interval gains 750 counts and the next loses 250. Axial travel is unspecified.", 228, <>
    {rect(41,65,70,77,wash,ink,5)}
    {circle(76,103.5,22,paper,ink)}
    {circle(76,103.5,9,wash,ink)}
    {Array.from({length:12},(_,i)=><g key={i} transform={'translate(76 103.5) rotate('+30*i+')'}>
     {path('M0 15V22',1.4)}
    </g>)}
    {rect(111,93,265,21,paper,ink)}
    {Array.from({length:17},(_,i)=><g key={i} transform={'translate('+(121+15*i)+' 0)'}>
     {path('M0 93l-8 21',1.2,gray)}
    </g>)}
    {rect(233,77,67,53,wash,ink,2)}
    {axis(115,103.5,398,103.5)}
    {label(76,48,'Encoder')}{label(263,48,'Lead 8 mm per turn')}
    {arrow(114,163,288,163,motion)}
    {arrow(288,193,230,193,motion)}
    {label(311,168,'+750',motion,'start')}
    {label(216,198,'−250',motion,'end')}
    {label(76,184,'Counts',gray)}
    {label(359,209,'NTS',gray)}
  </>),
  'example-2': drawing("Eleven consecutive time marks",
    "The first and last of eleven consecutive decoder edges span 0.2500 s. Steady forward rotation is represented by equal spacing. The record is the edge times only, with no assumed pulse width or duty cycle.", 165, <>
    {span(50,370,37,57,'0.2500 s')}
    {arrow(27,105,398,105,gray,true,1.4)}
    {Array.from({length:11},(_,i)=><g key={i} transform={'translate('+(50+32*i)+' 0)'}>
     {path('M0 63V105',i===0||i===10?2.8:1.7,i===0||i===10?red:ink)}
     {circle(0,63,3,i===0||i===10?red:ink,i===0||i===10?red:ink)}
    </g>)}
    {label(51,133,'First',red)}{label(370,133,'Last',red)}
    {label(210,152,'Edge times',gray)}
  </>),
  'problem-4': drawing("Mass added at the reference coordinate",
    "Two one-mode representations of the same fixture. The original mass m and the loaded fixture use the same spring stiffness k. The accelerometer contributes 10% of the original modal mass at that coordinate. Symbol dimensions are schematic.", 200, <>
    {[76,160].map((y,i)=><g key={y}>
     {hatch(48,y-31,18,62)}
     {coil(66,y,233,6,9)}
     {rect(233,y-23,95,46,wash,ink)}
     {label(281,y+5,'m')}
     {label(149,y-18,'k')}
     {i===1&&<>
      {rect(256,114,49,23,paper,red)}
      {path('M305 125.5H331',1.1,gray)}
      {label(367,131,'+10%',red)}
     </>}
    </g>)}
    {label(278,35,'Fixture')}
  </>),
} satisfies Figures
