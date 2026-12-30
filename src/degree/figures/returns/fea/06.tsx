import {drawing,arrow,circle,hatch,label,path,rect,span,gray,ink,motion,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Tip on a vertical guide",
    "The left end is clamped. The right end is held in a sliding carriage so that it can move vertically while its rotation is restrained. The applied force is vertical. Its sense here is illustrative.",196,<>
    {hatch(44,63,20,90)}{rect(64,100,223,16)}
    {hatch(330,16,19,162)}{rect(302,69,22,78)}
    {path('M287 82H302V134H287Z',1.6,ink,wash)}
    {[81,135].map(y=><g key={y}>{circle(327,y,3)}</g>)}
    {arrow(287,30,287,80)}
    {label(271,42,'Vertical force',red,'end')}
    {label(56,46,'Clamp')}
    <g transform="translate(378 99)rotate(-90)">{label(0,0,'Guide')}</g>
  </>),
  b:drawing("Constrained end displacement",
    "A 1.50 m horizontal beam element is fixed at left. The right-end block moves 2.0 mm downward without rotation. Upward is positive. The element is drawn straight before the displacement.",220,<>
    {hatch(43,47,20,104)}{rect(63,91,227,16)}
    {rect(290,69,23,60,wash,ink)}
    {hatch(320,41,14,115)}
    {[78,120].map(y=><g key={y}>{circle(316.5,y,3.5)}</g>)}
    {path('M302 62V32H264',1,gray)}
    {label(257,37,'Zero rotation',ink,'end')}
    {arrow(365,71,365,146,motion)}
    {label(366,172,'2.0 mm',motion)}
    {arrow(105,81,105,26,ink,false,1.5)}
    {label(91,38,'Positive',ink,'end')}
    {span(63,290,190,139,'1.50 m')}
  </>)
} satisfies PairDrawings
