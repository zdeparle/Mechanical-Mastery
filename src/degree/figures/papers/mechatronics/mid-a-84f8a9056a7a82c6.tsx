import {drawing,arrow,circle,coil,label,path,rect,gray,ink,inside,motion,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Motor counts and head angle",
    "The decoder reads 2400 counts per motor revolution ahead of a 15 to 1 reduction. Increasing count turns the camera head in the negative direction. At the marked reference, the count is 18 400 and the angle is +23 degrees.",201,<>
    {rect(47,82,280,13)}
    {rect(34,64,85,49,wash,ink,6)}{label(76,94,'Motor')}
    {rect(144,53,20,71)}
    {rect(200,59,63,58)}{label(231,94,'15 to 1',ink,'middle',14)}
    {circle(343,88.5,38,wash)}{circle(343,88.5,8)}
    {path('M343 88.5L371 76.6',2.5,inside)}
    {label(154,28,'2400 counts/turn',inside)}
    {path('M154 34V51',1.4,inside)}
    {label(342,34,'Head')}
    {label(153,149,'Count rises',motion)}{label(332,149,'Angle falls',motion)}
    {path('M27 162H393',1,gray)}
    {label(152,187,'18 400')}{label(332,187,'+23°')}
  </>),
  3:drawing("Encoder convention and captured pairs",
    "The positive sequence around the ring is 00 to 10 to 11 to 01 and back to 00. The four captured pairs in time order are 11, 10, 01 and 11. The display shows no intermediate states.",173,<>
    {[0,1,2,3].map((i)=><g key={i}>
      <g transform={`translate(94 86) rotate(${90*i})`}>
        {arrow(17,-45,43,-18,inside,true,1.5)}
      </g>
      {label([94,150,94,38][i],[35,91,147,91][i],['00','10','11','01'][i])}
    </g>)}
    {label(94,90,'Positive',inside,'middle',14)}
    {path('M186 15V155',1,gray,'none','4 4')}
    {label(302,50,'Captured pairs')}
    {['11','10','01','11'].map((s,i)=><g key={i}>
      {rect(214+46*i,70,38,35,wash,ink,2)}
      {label(233+46*i,93,s)}
    </g>)}
    {arrow(216,126,386,126,ink,true,1.3)}
    {label(301,149,'Time order',gray,'middle',14)}
  </>),
  4:drawing("Converter at the input step",
    "The selected channel changes from 2.9 to 0.5 V. A total series resistance of 15 kΩ connects the channel to a sample capacitor of 40 pF. The capacitor starts at 2.9 V relative to the common return.",189,<>
    {circle(61,53,3)}{circle(61,113,3)}
    {label(52,38,'2.9 V')}{label(52,144,'0.5 V')}
    {path('M61 113L138 82 H164 M262 82H336V103M314 103H358 M314 115H358M336 115V152',1.8)}
    {path('M65 54L135 81',1.3,gray,'none','4 3')}
    {circle(138,82,4)}
    {coil(164,82,262,4,8)}
    {label(213,60,'15 kΩ')}
    {label(300,113,'40 pF',ink,'end')}
    {label(336,34,'Initial 2.9 V',inside,'middle',15)}
    {path('M336 43V73',1,inside)}
    {path('M318 152H354M324 158H348M330 164H342',1.6)}
    {label(105,171,'Selected input',gray,'middle',15)}
  </>),
  6:drawing("Motor terminal polarity and positive current",
    "Positive armature current enters the upper terminal and passes through 1.2 Ω, 4 mH and the positive reference terminal of the motor back emf. At the stated instant it is +3 A and increasing at 500 A/s.",203,<>
    {path('M35 66H114 M206 66H223 M303 66H354V87 M354 139V166H35',1.7)}
    {circle(35,66,3)}{circle(35,166,3)}
    {label(35,91,'+')}{label(35,121,'V')}{label(35,151,'−')}
    {coil(114,66,206,4,8)}
    {path('M223 66a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0a10 10 0 0 1 20 0',1.7)}
    {label(160,44,'1.2 Ω')}{label(263,44,'4 mH')}
    {arrow(48,66,103,66,red,false,1.8)}{label(75,45,'+3 A',red)}
    {circle(354,113,26,wash)}{label(354,119,'E')}
    {label(314,98,'+')}{label(314,138,'−')}
    {label(176,118,'di/dt = 500 A/s',red)}
    {label(354,192,'+100 rad/s',motion)}
  </>),
  12:drawing("Applied voltage over one switch cycle",
    "The applied voltage is +30 V for the first 40 percent of the switching period and zero thereafter. A horizontal line marks the assumed constant 12 V internal drop. Switching frequency is 20 kHz.",186,<>
    {arrow(70,132,70,11,ink,true,1.35)}{arrow(70,132,404,132,ink,true,1.35)}
    {path('M70 132V32H194V132H380',2.3,red)}
    {path('M70 92H380',1.7,inside,'none','5 4')}
    {label(58,37,'+30',red,'end')}{label(58,98,'12',inside,'end')}{label(58,138,'0',ink,'end')}
    {label(87,19,'V')}
    {label(286,82,'Internal drop',inside,'middle',15)}
    {label(290,38,'20 kHz')}
    {path('M194 134V143 M380 131V143',1,gray)}
    {label(70,164,'0')}{label(194,164,'0.40T')}{label(380,164,'T')}
  </>),
} satisfies Record<number,Drawing>
