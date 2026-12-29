import {drawing,arrow,circle,label,path,rect,span,gray,ink,inside,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("The shunt and the offset amplifier",
    "Positive current runs through a 0.020 ohm shunt from left to right. The positive voltage drop is multiplied by an unknown positive gain before a 1.65 V offset is added. The output must lie from 0.25 to 3.05 V.",248,<>
    {path('M16 79H70L77 69L89 89L101 69L113 89L125 69L137 89L144 79H206',1.8)}
    {arrow(18,79,60,79,ink,true,1.6)}
    {label(44,58,'+I')}
    {label(106,24,'0.020 Ω')}
    {path('M65 79V181H213 M151 79V143H213',1.45)}
    {circle(65,79,2.8,ink,ink)}{circle(151,79,2.8,ink,ink)}
    {path('M213 121V202L278 161Z',1.65,ink,wash)}
    {label(225,150,'−')}{label(225,186,'+')}{label(249,167,'G',inside)}
    {arrow(278,161,303,161,ink,true,1.45)}
    {circle(320,161,17,paper)}{label(320,167,'+')}
    {arrow(320,78,320,144,inside,true,1.55)}
    {label(319,59,'1.65 V',inside)}
    {arrow(337,161,403,161,ink,true,1.65)}
    {label(378,145,'Out')}
    {label(215,233,'Allowed output 0.25 to 3.05 V',gray)}
  </>),
  'example-2':drawing("Change of input during acquisition",
    "The input makes an ideal step from 3.2 V to 0.2 V at the channel switch. The acquisition interval lasts two microseconds. A capacitor behind a resistance represents the sampling path. Its final voltage is unspecified.",219,<>
    {path('M45 36V144H385',1.2,gray)}
    {path('M45 48H116V138H363',2,inside)}
    {path('M363 45V148',1.2,gray,'none','4 4')}
    {label(33,53,'3.2',inside,'end',15)}
    {label(33,142,'0.2',inside,'end',15)}
    {label(38,23,'V',gray)}
    {span(116,363,36,48,'2.0 μs')}
    {label(116,166,'Switch',gray,'middle',15)}{label(360,166,'Read',gray,'middle',15)}
    {path('M30 191H58L64 184L74 198L84 184L94 198L104 184L114 198L120 191H151M151 179V203M158 179V203M158 191H179 M179 181V201 M184 184V198 M189 188V194',1.55)}
    {label(284,196,'RC = 0.40 μs',gray)}
  </>),
  'assignment':drawing("The same test input after two different channels",
    "The target is 1.500 V. After a 3.500 V channel the readings are 1.771 and 1.537 V at 1 and 2 microseconds. After a 0.500 V channel they are 1.365 and 1.482 V at the same times. No fitted curve is shown.",263,<>
    {circle(37,21,4.1,inside,inside)}
    {label(51,26,'After 3.500 V',inside,'start',15)}
    {rect(224,17,8,8,paper,ink)}
    {label(242,26,'After 0.500 V',ink,'start',15)}
    {path('M60 47V206H391 M60 150H391',1.25,gray)}
    {label(51,155,'1.500',gray,'end',15)}
    {label(35,77,'V',gray)}
    {[1.771,1.537].map((v,i)=><g key={i}>
     {path(`M${134+164*i} 44V208`,1,gray,'none','4 4')}
     {circle(134+164*i,150-350*(v-1.5),4.2,inside,inside)}
     {label(149+164*i,155-350*(v-1.5),String(v),inside,'start',15)}
     {label(134+164*i,225,String(i+1))}
    </g>)}
    {[1.365,1.482].map((v,i)=><g key={i}>
     {rect(130+164*i,146-350*(v-1.5),8,8,paper,ink)}
     {label(149+164*i,(i?157:151)-350*(v-1.5),String(v),ink,'start',15)}
    </g>)}
    {label(217,251,'Acquisition, μs',gray)}
  </>),
} satisfies Figures
