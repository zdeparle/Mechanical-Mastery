import {drawing,arrow,axis,circle,label,path,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Positive balance directions",
    "The leading edge is to the left and the chord slopes down by a positive incidence α. A points along the chord toward the trailing edge and N points along the upper normal. The vertical axis is marked separately.",202,<>
    {arrow(37,130,37,25,ink,true,1.5)}
    {label(52,37,'Up',ink,'start')}
    <g transform="translate(94 101) rotate(14)">
      {path('M0 0C4 -29 82 -36 189 -20L277 0Q138 5 52 9Q6 10 0 0Z',1.5,ink,wash)}
      {axis(-11,0,294,0)}{circle(103,0,4)}
      {arrow(109,0,203,0)}
      {arrow(103,-6,103,-103)}
    </g>
    {path('M93 101H381',1,gray,'none','5 4')}
    {path('M340 101A246 246 0 0 1 332.7 160.5',1.4,gray)}
    {label(351,136,'α')}
    {label(234,33,'N',red)}{label(265,137,'A',red)}
    {label(78,106,'LE',ink,'end')}{label(378,186,'TE')}
  </>),
  3:drawing("Pressure taps along one chord",
    "The curve joins four given lower-minus-upper readings by straight segments. At chord fractions 0, 0.20, 0.70 and 1.0 the jumps are 0.4, 1.2, 0.6 and 0 respectively.",190,<>
    {arrow(57,147,400,147,ink,true,1.4)}
    {arrow(57,147,57,13,ink,true,1.4)}
    {label(70,22,'ΔCₚ',inside,'start')}
    {path('M57 39H119V147 M57 93H274V147',1,gray,'none','4 4')}
    {path('M57 111L119 39L274 93L367 147',2,inside)}
    {[[57,111],[119,39],[274,93],[367,147]].map(([x,y],i)=><g key={x}>
      {circle(x,y,4,paper,inside)}
      {label(x,171,['0','0.20','0.70','1.0'][i])}
    </g>)}
    {label(43,45,'1.2',ink,'end')}{label(43,99,'0.6',ink,'end')}{label(43,121,'0.4',ink,'end')}
    {label(370,126,'x/c')}
  </>),
  4:drawing("Radial convention on a permeable wall",
    "A cylinder of radius a is in a steady stream U. The polar angle θ is measured counterclockwise from downstream. The arrow +r points outward at a boundary point. The imposed radial velocity is 0.30U cos θ.",217,<>
    {circle(224,110,69,wash,ink)}
    <circle cx={224} cy={110} r={63} fill="none" stroke={gray} strokeWidth="2" strokeDasharray="1 6"/>
    {axis(136,110,393,110)}
    {circle(224,110,3,ink,ink)}
    {path('M224 110L279.17 68.47',1.4,ink)}
    {circle(279.17,68.47,4)}
    {arrow(284,64.8,348,16.6,inside,true)}
    {label(355,26,'+r',inside,'start')}
    {path('M260 110A36 36 0 0 0 252.75 88.33',1,gray)}
    {label(272,102,'θ')}
    {label(235,82,'a')}
    {[64,110,156].map(y=><g key={y}>{arrow(19,y,116,y,motion,true)}</g>)}
    {label(66,46,'U',motion)}{label(230,206,'Wall at r = a',gray,'middle',14)}
  </>),
  5:drawing("Surface station at a quarter turn",
    "The cylinder has radius 0.08 m. A 15 m/s stream runs along +x. At θ = 90 degrees the counterclockwise tangential reference points left. The signed reading is −34 m/s.",214,<>
    {circle(226,121,67,wash)}
    {axis(135,121,374,121)}
    {path('M226 121V54',1.5)}
    {circle(226,121,3,ink,ink)}
    {circle(226,54,4,inside,inside)}
    {arrow(220,54,126,54,inside,true)}
    {label(166,38,'+t',inside)}
    {label(241,40,'−34 m/s',ink,'start')}
    {path('M254 121A28 28 0 0 0 226 93',1,gray)}
    {label(263,95,'90°')}
    {arrow(17,121,121,121,motion,true)}{label(71,103,'15 m/s',motion)}{label(373,108,'+x')}
    {label(225,162,'R0.08 m')}
  </>),
  8:drawing("Original and shifted moment datums",
    "The section chord is 0.25 m. The new datum is 0.10 m aft of the leading edge. The leading-edge moment is −1.6 N·m on the nose-up convention. A separate arrow at the leading edge gives the positive moment sense.",198,<>
    {path('M74 96C73 71 159 57 272 79L364 96Q208 105 128 106Q77 107 74 96Z',1.5,ink,wash)}
    {axis(56,96,389,96)}
    {circle(74,96,4)}{circle(190,96,4,inside,inside)}
    {path('M41 110A36 36 0 0 1 74 60',1.7,inside)}
    {arrow(66,61,74,60,inside,true)}
    {label(93,38,'+ nose up',inside)}
    {label(210,31,'M at LE = −1.6 N·m',ink,'start')}
    {label(190,86,'New',inside)}
    {span(74,190,136,111,'0.10 m')}{span(74,364,179,144,'0.25 m')}
    {path('M364 101V144',1,gray)}
  </>),
  10:drawing("Polar directions off the surface",
    "A circular body of radius a sits in a stream along +x. The sample point is at r = 2a and θ = 90 degrees. Positive r points upward there and positive tangential direction points left.",225,<>
    {circle(231,154,47,wash)}
    {axis(148,154,385,154)}{axis(231,18,231,211)}
    {circle(231,154,3,ink,ink)}
    {path('M231 154L264.23 187.23',1,ink)}{label(256,164,'a')}
    {circle(231,60,5,red,red)}
    {arrow(231,54,231,11,inside,true)}{arrow(225,60,141,60,inside,true)}
    {label(243,21,'+r',inside,'start')}{label(172,46,'+θ',inside)}
    {label(247,65,'(2a, 90°)',red,'start')}
    {arrow(27,154,139,154,motion,true)}
    {label(83,137,'U',motion)}{label(378,141,'+x')}
  </>),
} satisfies Record<number,Drawing>
