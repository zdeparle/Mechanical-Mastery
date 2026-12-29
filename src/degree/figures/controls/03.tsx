import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,type Figures} from '../Ink'

export default {
  'example-2':drawing("Three signals entering one loop",
    "The command enters the positive side of a comparator. The disturbance d adds after the controller and before the plant. Sensor noise n adds after gain H on the return path and before subtraction.",237,<>
    {label(19,70,'r',inside)}
    {arrow(10,82,47,82,ink,true,1.5)}
    {circle(59,82,12)}{label(41,68,'+')}{label(75,111,'−')}
    {arrow(71,82,112,82,ink,true,1.5)}
    {rect(112,60,68,44)}{label(146,87,'C = 4')}
    {arrow(180,82,211,82,ink,true,1.5)}
    {circle(223,82,12)}{label(223,87,'+')}
    {arrow(223,34,223,69)}{label(223,24,'d',red)}
    {arrow(235,82,267,82,ink,true,1.5)}
    {rect(267,60,93,44)}{label(313.5,87,'2/(s + 3)',ink,'middle',15)}
    {arrow(360,82,408,82,ink,true,1.5)}
    {circle(383,82,2.7,ink,ink)}
    {label(396,69,'y',inside)}
    {path('M383 82V165H341')}{arrow(342,165,298,165,ink,true,1.5)}
    {rect(207,144,91,42)}{label(252.5,170,'H = 0.5')}
    {arrow(207,165,150,165,ink,true,1.5)}
    {circle(138,165,12)}{label(138,170,'+')}
    {arrow(138,211,138,178)}{label(138,229,'n',red)}
    {path('M126 165H59V126')}{arrow(59,126,59,95,ink,true,1.5)}
  </>),
  'problem-5':drawing("A disturbance at the measured output",
    "Negative feedback returns the physical output directly to the comparator. The static forward path has gain 3. The disturbance adds after this path and before the measurement branch.",186,<>
    {arrow(16,79,64,79,ink,true,1.5)}
    {label(25,65,'r',inside)}
    {circle(76,79,12)}{label(58,65,'+')}{label(91,106,'−')}
    {arrow(88,79,136,79,ink,true,1.5)}
    {rect(136,55,101,48)}{label(186,84,'DC gain 3')}
    {arrow(237,79,283,79,ink,true,1.5)}
    {circle(295,79,12)}{label(295,84,'+')}
    {arrow(295,32,295,66)}{label(295,23,'d',red)}
    {arrow(307,79,405,79,ink,true,1.5)}
    {circle(353,79,2.7,ink,ink)}{label(382,65,'y',inside)}
    {path('M353 79V144H76V129')}{arrow(76,129,76,92,ink,true,1.5)}
    {label(208,167,'Unity return',gray)}
  </>),
} satisfies Figures
