import {drawing,arrow,axis,circle,coil,hatch,hub,label,path,rect,support,gray,ink,inside,motion,paper,red,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two parallel spans at the driven pulley",
    "An end view shows two tangent belt pulls toward the right. Their sum is 500 N and the magnitude of their difference is 100 N. Pulley radius is 30 mm. Arrows show directions only.",239,<>
    {hub(115,106,68)}
    {path('M252 38H115A68 68 0 0 0 115 174H252',3)}
    {arrow(252,38,380,38)}{arrow(252,174,380,174)}
    {label(314,26,'T₁',red)}{label(314,161,'T₂',red)}
    {axis(20,106,196,106)}
    {path('M115 106L67 58 M70 68L67 58L77 61',1.35)}
    {path('M67 58L46 37H23',1,gray)}{label(47,28,'30 mm')}
    {label(308,92,'T₁ + T₂ = 500 N')}
    {label(308,121,'|T₁ − T₂| = 100 N')}
    {label(210,216,'Force arrows show direction only',gray,'middle',14)}
  </>),
  'example-3':drawing("Candidate drums on a direct drive",
    "A belt runs from the top of a drum to the carriage. The three trial radii are shown at common scale below. The 9 kg carriage accelerates at 4 m/s² against 6 N. The maximum belt speed is 0.60 m/s.",241,<>
    {hub(62,89,34)}{path('M28 89A34 34 0 0 1 62 55H251',2.8)}
    {rect(251,32,90,46,wash,ink,4)}{circle(265,84,6)}{circle(327,84,6)}
    {rect(186,90,209,9)}
    {label(296,61,'9 kg')}{arrow(341,55,409,55)}{label(374,43,'6 N',red)}
    {arrow(232,37,134,37,motion)}{label(183,25,'4 m/s²',motion)}
    {label(300,125,'Up to 0.60 m/s',motion)}
    {[20,24,28].map((r,i)=><g key={r}>
      {hub(76+134*i,172,r*1.25)}
      {label(76+134*i,230,`r = ${r} mm`)}
    </g>)}
  </>),
  'assignment':drawing("Reversal, probe and base joint",
    "A schematic belt loop moves the 10 kg carriage through 100 mm. A separate vertical probe spring strokes during dwell. A second view shows the pulley centered between bearings. The two-bolt mount carries the 400 N combined belt pull across a single interface while 0.50 kN separates the joint.",332,<>
    {hub(65,89,30)}{hub(359,89,30)}
    {path('M359 59H65A30 30 0 0 0 65 119H359A30 30 0 0 0 359 59',2.6)}
    {rect(165,40,90,38,wash,ink,3)}{label(210,65,'10 kg')}
    {path('M95 21H132 M288 21H325 M103 17L95 21L103 25 M317 17L325 21L317 25',1.4,motion,'none','5 3')}
    {label(210,26,'100 mm each way',motion)}
    {rect(192,114,36,11,paper,paper)}
    <g transform="translate(210 78) rotate(90)">{coil(0,0,76,5,11)}</g>
    {rect(198,154,24,7,paper)}{path('M210 161V173',2)}
    {label(236,159,'Probe',ink,'start')}
    {label(65,150,'Drive')}{label(359,150,'Return')}
    {path('M14 188H406 M209 199V319',1,gray,'none','3 5')}
    {rect(19,246,178,11)}{hatch(94,224,28,22)}{hatch(94,257,28,22)}
    {support(44,257)}{support(172,257,true)}
    {arrow(108,196,108,222)}{label(121,215,'400 N',red,'start')}
    {label(108,313,'Bearings',gray)}
    {hatch(247,270,138,15)}{rect(247,252,138,18,wash)}
    {[258,374].map(x=><g key={x}>
      {rect(x-4,241,8,49,paper)}{rect(x-11,241,22,10)}{rect(x-10,285,20,8)}
    </g>)}
    {arrow(316,251,316,209)}{label(326,226,'0.50 kN',red,'start',15)}
    {path('M247 270H385',2,inside)}
    {arrow(305,261,405,261)}{label(339.5,248,'400 N',red,'middle',14)}{label(321,315,'Mount · NTS',gray)}
  </>),
} satisfies Figures
