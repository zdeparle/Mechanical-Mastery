import {drawing,axis,circle,label,path,rect,span,gray,ink,paper,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pivot and slotted locator",
    "In the centered plan view the slot runs outward along a radius of the cover. Its sides flank the second pin. There is transverse clearance and the pin is clear of both slot ends.",193,<>
    {rect(29,53,357,87,wash,ink,40)}
    {rect(236,74,123,45,paper,ink,22.5)}
    {circle(298,96.5,14,wash)}
    {circle(75,96.5,16,paper)}
    {axis(12,96.5,406,96.5)}
    {path('M75 68V124 M298 77V116',1,gray)}
    {path('M75 64V34 M246 74L221 34H208 M298 112V155',1,gray)}
    {label(75,26,'Pivot')}{label(202,39,'Radial slot',ink,'end')}{label(298,177,'Second pin')}
  </>),
  b:drawing("Probe on the slotted arm",
    "The pivot, centered pin and probe lie on one radius. The pin is 120 mm from the pivot and the probe is 450 mm from it. The total transverse clearance of 0.080 mm is enlarged.",227,<>
    {path('M45 60H182L242 83H372Q404 105 372 127H242L182 150H45Q13 150 13 105Q13 60 45 60Z',1.7,ink,wash)}
    {rect(84,80,98,50,paper,ink,25)}
    {circle(133,105,16,wash)}{circle(45,105,16)}{circle(375,105,6,ink)}
    {axis(6,105,404,105)}{path('M45 84V126 M133 84V126',1,gray)}
    {span(45,133,36,55,'120 mm')}{span(45,375,206,158,'450 mm')}
    {path('M45 127V155 M375 117V155 M145 83L192 43H205 M375 79V52',1,gray)}
    {label(210,47,'0.080 mm total',ink,'start')}{label(374,36,'Probe')}
  </>)
} satisfies PairDrawings
