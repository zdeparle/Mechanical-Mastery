import {drawing,axis,circle,label,path,gray,ink,paper,red,wash,type PairDrawings} from '../../Ink'

export default {
  a:drawing("Pin centers at opposite contacts",
    "Two end views show a pin touching opposite sides of a circular bore. The total travel between the two center marks is 0.072 mm. Clearance is enlarged.",198,<>
    {circle(107,84,63,wash)}{circle(313,84,63,wash)}
    {circle(96,84,52)}{circle(324,84,52)}
    {circle(96,84,4,ink)}{circle(324,84,4,ink)}
    {label(96,68,'pin')}{label(324,68,'pin')}
    {label(42,166,'contact',red,'start')}{label(378,166,'contact',red,'end')}
    {path('M44 84H20V143L37 155 M376 84H400V143L385 155',1.4,red)}
    {label(210,190,'center travel 0.072 mm')}
  </>),
  b:drawing("Centered shaft and guide hole",
    "In this enlarged-clearance section the shaft is centered in its hole. Both dimensions are diameter ranges in millimeters.",196,<>
    {circle(96,97,81,wash)}{circle(96,97,62,paper)}
    {axis(9,97,181,97)}{axis(96,7,96,188)}
    {path('M160.8 48.4L185 31H202 M145.6 134.2L184 115H202',1.2,gray)}
    {label(211,37,'hole diameter',ink,'start')}{label(211,62,'16.040 to 16.070 mm',ink,'start')}
    {label(211,121,'shaft diameter',ink,'start')}{label(211,146,'15.990 to 16.010 mm',ink,'start')}
  </>)
} satisfies PairDrawings
