import {drawing,label,path,rect,circle,span,axis,hatch,paper,ink,gray,wash,inside,type Figures} from '../Ink'

export default {
  'example-1':drawing('The entry space and the loose pin',
    'Section along a horizontal bore axis. An opposing wall leaves 29 mm before the entrance. A loose 32 mm pin is shown below at the same longitudinal scale, separate from the housing. It must align with the bore before insertion.',282,<>
    {hatch(48,57,18,99)}
    {hatch(240,47,134,42)}{hatch(240,124,134,42)}
    {axis(70,106.5,391,106.5)}
    {span(66,240,31,50,'29 mm')}
    {label(152,91,'Entry space')}{label(306,112,'Bore')}
    {rect(66,201,192,32,wash,ink)}
    {axis(46,217,275,217)}
    {label(290,222,'Pin',ink,'start')}
    {span(66,258,265,239,'32 mm')}
  </>),
  'example-2':drawing('Tip pad at the two ends of travel',
    'The arm pivots at O with center distance 80 mm. The two positions shown are +30 and −30 degrees from the horizontal. Each circle shows a pad of radius 5 mm. A vertical wall lies 82 mm right of O. Only the endpoint poses are shown.',408,<>
    <g transform="translate(0 42)">
    {hatch(358.8,-1,15,320,10)}
    {axis(28,157,357,157)}
    {[-30,30].map(a=><g key={a} transform={'translate(80 157) rotate('+a+')'}>
      {rect(0,-6,272,12,paper,ink,2)}
      {circle(272,0,17,wash)}
      {circle(272,0,2.4,ink)}
    </g>)}
    {circle(80,157,10,wash)}{circle(80,157,4)}
    {label(46,143,'O')}
    {path('M157.94 112A90 90 0 0 1 157.94 202',1.2,gray)}
    {label(214,134,'+30°')}{label(214,190,'−30°')}
    <g transform="translate(80 157) rotate(-30)">{span(0,272,-37,-21,'80 mm')}</g>
    {label(283,85,'R5 mm',inside)}
    {path('M289 66L309 39',1,inside)}
    {path('M80 178V301',1,gray)}
    {span(80,358.8,341,323,'82 mm')}
    </g>
  </>),
  'problem-2':drawing('A pad on an arm offset from zero',
    'In plan the pivot lies at x = 12 mm. A 60 mm arm rises 60 degrees to the right. Its tip pad has radius 4 mm. The x reference starts to the left of the pivot.',321,<>
    {axis(50,247,394,247)}{axis(79,28,79,263)}
    {circle(79,247,3,ink)}
    <g transform="translate(127 247) rotate(-60)">
      {rect(0,-6,240,12,wash,ink,2)}
      {circle(240,0,16,wash)}
      {circle(240,0,2,ink)}
      {span(0,240,-43,-20,'60 mm')}
    </g>
    {circle(127,247,9,wash)}
    {circle(127,247,3,ink)}
    {path('M195 247A68 68 0 0 0 161 188.1',1.3,gray)}
    {label(209,209,'60°')}
    {label(56,270,'0')}{label(394,268,'x')}
    {path('M259 49L295 78H320',1.15,gray)}
    {label(329,83,'R4 mm',ink,'start')}
    {span(79,127,301,266,'12 mm')}
  </>)
} satisfies Figures
