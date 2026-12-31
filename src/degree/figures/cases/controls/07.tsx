import {arrow,circle,drawing,gray,ink,label,paper,path,rect,red,type Drawing} from '../../Ink'

// Directional signal lines carry the signs printed at the junctions.
function sum(x:number,y:number){
  return <>
    {circle(x,y,13,paper)}
    {path(`M${x-9} ${y-9}l18 18 M${x+9} ${y-9}l-18 18`,1,gray)}
  </>
}

export default {
  main:drawing('Position feedback around the pen drive',
    'Position request r enters a summing point with the measured position x subtracted. The error passes through gain K. A force request u drives the actuator, which applies force F to the carriage. The position signal returns without an additional gain.',183,<>
    {sum(54,70)}
    {label(17,52,'r')}{arrow(9,70,40,70,ink)}
    {label(39,52,'+')}{label(36,104,'−')}
    {arrow(67,70,104,70,ink)}{label(84,54,'e')}
    {rect(105,47,41,46)}{label(125,76,'K')}
    {arrow(146,70,184,70,ink)}{label(165,54,'u')}
    {rect(185,38,75,64)}{label(222,63,'Lag')}{label(222,86,'18 s⁻¹',gray)}
    {arrow(260,70,299,70,ink)}{label(278,54,'F',red)}
    {rect(300,38,70,64)}{label(335,64,'Pen')}{label(335,86,'stage')}
    {arrow(370,70,409,70,ink)}{label(394,54,'x')}
    {circle(385,70,2.3,ink)}{path('M385 70V144H54V108',1.5)}
    {arrow(54,108,54,84,ink,false,1.5)}
    {label(220,168,'Measured position',gray)}
  </>),
  transfer:drawing('Two places for an added force signal',
    'The fixed positive force bias enters the command after the position gain and before the actuator. The opposing pen load d acts at the carriage, downstream of the actuator. The position feedback path is unchanged and lies outside this detail.',194,<>
    {label(12,94,'Ke',ink,'start')}{arrow(10,109,52,109,ink)}
    {sum(66,109)}{label(46,94,'+')}
    {label(66,23,'0.060 N',red)}
    {arrow(66,34,66,95,red)}{label(84,84,'+',red)}
    {arrow(79,109,124,109,ink)}{label(100,94,'u')}
    {rect(125,87,96,44)}{label(173,115,'Actuator')}
    {arrow(221,109,264,109,ink)}{label(237,94,'F')}
    {sum(278,109)}{label(258,94,'+')}
    {label(278,23,'Pen load d',red)}
    {arrow(278,34,278,95,red)}{label(297,84,'−',red)}
    {arrow(291,109,318,109,ink)}
    {rect(319,87,91,44)}{label(364,115,'Carriage')}
    {label(210,170,'Detail of the forward path',gray)}
  </>),
} satisfies {main?:Drawing,transfer?:Drawing}
