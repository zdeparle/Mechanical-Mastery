import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  7:drawing("Vertical motion in a drag field",
    "The 2.0 kg mass moves down at 3.0 m/s. Down is positive for velocity and for the signed force input F. Gravity acts down. Drag acts up. The command axis indicates a positive convention, independent of the actual sign of F.",205,<>
    {rect(152,76,116,54,wash,ink,4)}{label(210,109,'2.0 kg')}
    {arrow(210,75,210,13)}{label(224,36,'Drag',red,'start')}
    {arrow(210,131,210,195)}{label(224,177,'Weight',red,'start')}
    {arrow(129,57,129,155,motion,true)}
    {label(115,100,'3.0 m/s',motion,'end')}
    {arrow(336,57,336,155,ink,true,1.5)}
    {label(336,35,'+F axis')}{label(336,179,'Down',gray)}
  </>),
  9:drawing("Two paths from the reference",
    "The reference r feeds a gain N in the top branch. The other branch compares r and y before gain 3. The two controller outputs add to give u, which drives the plant.",197,<>
    {arrow(14,106,81,106,ink,false,1.6)}{label(22,95,'r')}
    {circle(49,106,3,ink)}{circle(96,106,14)}
    {label(75,92,'+')}{label(115,133,'−')}
    {path('M49 106V39',1.6)}{arrow(49,39,145,39,ink,false,1.6)}
    {rect(146,20,45,38)}{label(168,45,'N')}
    {arrow(111,106,145,106,ink,false,1.6)}
    {rect(146,87,45,38)}{label(168,112,'3')}
    {path('M191 39H238',1.6)}{arrow(238,39,238,91,ink,false,1.6)}
    {arrow(192,106,223,106,ink,false,1.6)}
    {circle(238,106,14)}{label(214,93,'+')}{label(255,82,'+')}
    {arrow(253,106,295,106,ink,false,1.6)}{label(274,92,'u')}
    {rect(296,87,57,38)}{label(324,112,'P(s)')}
    {arrow(354,106,406,106,ink,false,1.6)}{label(389,91,'y')}
    {circle(372,106,3,ink)}{path('M372 106V167H96',1.6)}
    {arrow(96,167,96,121,ink,false,1.6)}
  </>),
  19:drawing("Plant disturbance and sensor tone",
    "With zero reference, controller C acts on negative feedback. Disturbance d is added before plant P and measurement noise n is added on the return path. Their peak bounds are 0.10 and 0.040 respectively.",226,<>
    {arrow(18,79,54,79,ink,false,1.6)}{label(32,62,'0')}
    {circle(69,79,14)}{label(49,66,'+')}{label(87,107,'−')}
    {arrow(84,79,122,79,ink,false,1.6)}{rect(123,60,46,38)}{label(146,85,'C')}
    {arrow(170,79,206,79,ink,false,1.6)}
    {circle(221,79,14)}{label(198,68,'+')}{label(240,56,'+')}
    {arrow(221,25,221,64)}{label(232,25,'|d| ≤ 0.10',red,'start',15)}
    {arrow(236,79,279,79,ink,false,1.6)}
    {rect(280,60,45,38)}{label(302,85,'P')}
    {arrow(326,79,402,79,ink,false,1.6)}
    {label(383,63,'y')}{circle(354,79,3,ink)}{path('M354 79V147',1.6)}
    {arrow(354,147,236,147,ink,false,1.6)}
    {circle(221,147,14)}{label(244,136,'+')}{label(239,176,'+')}
    {arrow(221,207,221,162)}{label(232,211,'|n| ≤ 0.040',red,'start',15)}
    {path('M207 147H69',1.6)}{arrow(69,147,69,94,ink,false,1.6)}
  </>),
  20:drawing("Held current over one trial",
    "The current is +3.0 A for the first 0.20 s, −2.0 A for the next 0.30 s, then +1.0 A to the end of the one-second trial. The horizontal axis is linear.",222,<>
    {arrow(62,178,62,14,ink,true,1.4)}{arrow(62,113,407,113,ink,true,1.4)}
    {label(69,24,'I (A)',ink,'start',15)}
    {path('M62 38H124V163H217V88H372V113',1.3,gray,'none','4 3')}
    {path('M62 38H124M124 163H217M217 88H372',2.6,inside)}
    {label(46,44,'+3',ink,'end')}{label(46,94,'+1',ink,'end')}{label(46,169,'−2',ink,'end')}
    {label(46,119,'0',ink,'end')}
    {path('M62 88H217',1,gray,'none','4 4')}
    {span(62,124,201,174,'0.20 s')}{span(124,217,201,174,'0.30 s')}
    {path('M372 119V127',1,gray)}{label(372,146,'1.0 s')}
  </>),
} satisfies Record<number,Drawing>
