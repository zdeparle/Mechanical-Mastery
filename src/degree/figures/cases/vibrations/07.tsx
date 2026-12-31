import {arrow,axis,circle,coil,drawing,gray,hatch,ink,label,motion,paper,path,rect,red,wash,type Drawing} from '../../Ink'
export default {
  main:drawing('Two probe references',
    'A spring and a damper join a horizontal housing to a moving table. The housing carries a rotor. The table-mounted probe reads travel relative to the table, and the fixed post supports a probe that reads housing motion relative to the floor. Arrows mark positive x and y only.',259,<>
      {path('M40 66H57V182H308V197H40Z',1.8,ink,wash)}
      {rect(160,64,110,113,paper)}
      {circle(215,125,31,wash)}
      {circle(215,125,8)}
      {axis(178,125,252,125)}{axis(215,88,215,162)}
      {circle(230,110,5,red,red)}
      {label(215,84,'Housing')}
      {label(214,173,'Rotor',ink,'middle',15)}
      {coil(57,92,160,5,10)}
      {label(109,71,'k')}
      {path('M57 128H93 M122 117H93V139H122 M113 119V137 M113 128H160',1.8)}
      {label(105,154,'c')}
      {arrow(162,39,238,39,motion)}
      {label(199,26,'+x',motion)}
      {arrow(115,227,187,227,motion)}
      {label(210,232,'+y',motion)}
      {label(51,229,'Table')}
      {path('M52 209V192H70',1,gray)}
      {hatch(306,229,102,12,8)}
      {rect(370,61,16,168,wash)}
      {rect(320,77,50,18)}
      {path('M320 86H274 M288 155H274',1.5,gray,'none','4 3')}
      {rect(288,146,20,36,wash)}
      {label(345,50,'Fixed post')}
      {label(320,118,'Probe x')}
      {path('M308 156L329 163',1,gray)}
      {label(339,170,'z')}
    </>),
  transfer:drawing('Balance adjustment',
    'The residual rotor phase relative to the table is unspecified. A movable mass begins at the shaft axis O and can be relocated to a radius of 32 mm, diametrically opposite the original 800 g·mm unbalance. The rotor is shown at an arbitrary angle.',216,<>
      {circle(210,107,94,wash)}
      {circle(210,107,83,paper,gray,1)}
      {axis(101,107,319,107)}{axis(210,6,210,208)}
      {circle(210,107,12)}
      {label(210,112,'O')}
      {arrow(224,107,300,107,red)}
      {label(350,85,'800 g·mm',red)}
      {path('M303 104 L321 91',1,gray)}
      {circle(142,107,8,paper,ink,1.8)}
      {path('M135 102L94 66H26',1,gray)}
      {label(70,54,'New seat')}
      {path('M142 120V163 M210 124V163 M142 156H210',1,gray)}
      {path('M149 153l-7 3 7 3z M203 153l7 3 -7 3z',1,gray,gray)}
      {label(176,147,'32 mm')}
    </>)
} satisfies {main:Drawing,transfer:Drawing}
