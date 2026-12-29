import {drawing,arrow,circle,label,path,rect,gray,ink,inside,red,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two different disturbance channels",
    "Feedback returns the physical position. In one experiment a 2 N force adds before the plant. In the other a 1 mm disturbance adds after it but before the position measurement. The inputs are separate trials.",199,<>
    {arrow(12,91,46,91,ink,true,1.5)}{label(21,75,'r',inside)}
    {circle(58,91,12)}{label(41,76,'+')}{label(74,118,'−')}
    {arrow(70,91,92,91,ink,true,1.5)}
    {rect(92,70,48,42)}{label(116,96,'C')}
    {arrow(140,91,169,91,ink,true,1.5)}
    {circle(181,91,12)}{label(181,96,'+')}
    {arrow(181,40,181,78)}{label(181,27,'2 N',red)}
    {arrow(193,91,222,91,ink,true,1.5)}
    {rect(222,70,48,42)}{label(246,96,'P')}
    {arrow(270,91,299,91,ink,true,1.5)}
    {circle(311,91,12)}{label(311,96,'+')}
    {arrow(311,40,311,78)}{label(311,27,'1 mm',red)}
    {arrow(323,91,408,91,ink,true,1.5)}{label(394,76,'x',inside)}
    {circle(362,91,2.7,ink,ink)}
    {path('M362 91V153H58V137')}{arrow(58,138,58,104,ink,true,1.5)}
    {label(210,183,'Apply one disturbance at a time',gray,'middle',14)}
  </>),
  'problem-2':drawing("Noise added on the return path",
    "The output y is taken from plant P before sensor noise is added. Noise n enters with a positive sign at a summer on the return path. This measurement subtracts from the command at the controller input.",229,<>
    {arrow(14,59,65,59,ink,true,1.5)}{label(25,44,'r',inside)}
    {circle(77,59,12)}{label(57,45,'+')}{label(93,86,'−')}
    {arrow(89,59,145,59,ink,true,1.5)}
    {rect(145,38,63,42)}{label(176,64,'C')}
    {arrow(208,59,262,59,ink,true,1.5)}{label(236,42,'u',inside)}
    {rect(262,38,63,42)}{label(293,64,'P')}
    {arrow(325,59,407,59,ink,true,1.5)}
    {circle(359,59,2.7,ink,ink)}{label(385,44,'y',inside)}
    {path('M359 59V146H273 M213 146H77V111')}
    {arrow(274,146,238,146,ink,true,1.5)}{arrow(77,112,77,72,ink,true,1.5)}
    {circle(226,146,12)}{label(226,151,'+')}
    {arrow(226,200,226,159)}{label(226,219,'n',red)}
    {label(146,131,'Reading',inside)}
  </>),
} satisfies Figures
