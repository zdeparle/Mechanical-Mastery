import {drawing,arrow,circle,label,path,rect,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-2':drawing("Cooling shared by both channels",
    "A common cooling block precedes the two parallel control channels. Cooling loss disables both. Given cooling, either channel can complete the mission. The labels show conditional channel failure probabilities.",206,<>
    {path('M13 103H42 M155 103H193 M193 53V153 M193 53H231 M193 153H231 M346 53H379V153H346 M379 103H408',1.8)}
    {circle(193,103,3,ink,ink)}{circle(379,103,3,ink,ink)}
    {rect(42,70,113,66,wash,ink,3)}
    {label(98,96,'Cooling')}{label(98,119,'0.01',red)}
    {[53,153].map((y,i)=><g key={y}>
     {rect(231,y-30,115,60,paper,ink,3)}
     {label(288,y-5,'Channel '+(i+1))}{label(288,y+18,'0.02',red)}
    </g>)}
    {label(114,174,'Failure probabilities',red,'middle',14)}
  </>),
  'example-3':drawing("Two recording paths and a shared link",
    "A connects to B on the upper route. C connects to D below it. A bidirectional link of reliability 0.80 joins the midpoints only. Inputs A and C each have reliability 0.95, and outputs B and D each have reliability 0.90.",238,<>
    {path('M13 107H39 M39 42V172 M39 42H381V172H39 M381 107H407 M210 42V172',1.8)}
    {[42,172].map((y,i)=><g key={y}>
     {rect(64,y-22,117,44)}{rect(239,y-22,117,44)}
     {label(122,y+5,i?'C  0.95':'A  0.95')}
     {label(297,y+5,i?'D  0.90':'B  0.90')}
     {circle(210,y,3,ink,ink)}
    </g>)}
    {circle(39,107,3,ink,ink)}{circle(381,107,3,ink,ink)}
    {rect(151,87,118,40,paper,inside)}
    {label(210,112,'Link 0.80',inside)}
    {arrow(210,87,210,52,inside,true,1.45)}{arrow(210,127,210,162,inside,true,1.45)}
    {label(210,224,'Mission success probabilities',gray,'middle',14)}
  </>),
  'assignment':drawing("Shared hardware before either branch",
    "In the original configuration, a controller and one common interface are both required. Two parallel branches follow the interface. Either can carry the mission. Values are success probabilities for the original configuration.",208,<>
    {path('M12 105H272 M272 53V157 M272 53H389V157H272 M389 105H407',1.8)}
    {rect(28,73,104,64,wash,ink,3)}{rect(150,73,104,64,wash,ink,3)}
    {label(80,98,'Controller',ink,'middle',15)}{label(80,122,'0.990',inside)}
    {label(202,98,'Interface',ink,'middle',15)}{label(202,122,'0.995',inside)}
    {circle(272,105,3,ink,ink)}{circle(389,105,3,ink,ink)}
    {[53,157].map((y,i)=><g key={y}>
     {rect(290,y-20,81,40,paper)}
     {label(330,y+5,(i?'B':'A')+' 0.96',inside)}
    </g>)}
    {label(140,38,'Original design',gray)}
    {label(190,196,'Values are success probabilities',gray,'middle',15)}
  </>),
} satisfies Figures
