import {drawing,arrow,label,path,rect,gray,ink,motion,wash,type PairDrawings} from '../../Ink'

export default {
  b:drawing("Motor, reducer and screw axis",
    "The count signal comes from the motor at 2500 counts per positive turn. Five motor turns drive one screw turn. Lead is 12 mm. A positive motor turn moves the tray to the left, toward decreasing x.",237,<>
    {rect(22,91,88,56,wash,ink,9)}{label(66,125,'Motor')}
    {rect(134,78,61,82,wash,ink,4)}
    {path('M110 116H134V122H110 M195 116H384V122H195',1.5,ink,wash)}
    {path('M21 92V60H46 M164 78V70',1.2,gray)}
    {label(71,22,'2500 counts')}{label(71,45,'per turn')}
    {label(186,19,'Five motor')}{label(186,43,'turns per')}{label(186,67,'screw turn')}
    {label(164,126,'Drive')}
    {rect(259,84,66,50,wash,ink,2)}
    {rect(245,72,96,12)}{path('M216 143H379',2)}
    {label(292,110,'Tray')}
    {label(303,170,'12 mm lead')}
    {arrow(340,54,266,54,motion)}
    {label(343,33,'Positive turn',motion)}
    {arrow(235,200,381,200,ink,false,1.45)}{label(395,206,'x')}
  </>)
} satisfies PairDrawings
