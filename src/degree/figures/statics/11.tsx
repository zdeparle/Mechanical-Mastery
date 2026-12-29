import {drawing,label,path,rect,circle,span,axis,arrow,hatch,hub,paper,ink,gray,wash,red,type Figures} from '../Ink'

export default {
  'example-1':drawing('Cord parallel to a ramp',
    'The slope rises three units for every four right. The cord pulls uphill parallel to the slope. The weight of 400 N acts vertically downward. The static friction coefficient is 0.250.',306,<>
    <g transform="translate(222 160) rotate(-36.87)">
      {hatch(-200,0,400,10,12)}
      {rect(-49,-65,98,65,wash,ink,3)}
      {path('M-47 -54H47M-33 -65V-53M33 -65V-53',1.25,gray)}
      {circle(52,-32,4)}
      {arrow(56,-32,172,-32)}
    </g>
    {label(357,26,'T',red)}
    {circle(202.8,134.4,3,red,red)}{arrow(202.8,134.4,202.8,246)}
    {label(222,253,'400 N',red,'start')}
    {path('M245 169H341V97Z',1,gray)}{path('M331 169V159H341',1,gray)}
    {label(293,191,'4')}{label(359,139,'3')}
    {path('M159 208L128 174H81',1,gray)}
    {label(26,161,'μₛ = 0.250',ink,'start')}
  </>),
  'example-2':drawing('A ladder against a smooth wall',
    'The base rests on a rough horizontal floor three meters from a smooth wall. The ladder touches the wall four meters up. A vertical 240 N weight acts at the midpoint.',307,<>
    {hatch(30,245,246,12)}{hatch(276,18,13,239)}
    {path('M118 239L270 34.333',12,ink)}{path('M118 239L270 34.333',8,wash)}
    {circle(270,34.333,5.8)}{circle(118,239,5.8)}
    {circle(194,136.666,3,red,red)}{arrow(194,138,194,208)}
    {label(206,205,'240 N',red,'start')}
    {span(118,276,293,266,'3.00 m')}
    {path('M298 34.333H368M298 245H368M359 34.333V245M354 44L359 34.333L364 44M354 235L359 245L364 235',1,gray)}
    <g transform="translate(359 138) rotate(-90)">{label(0,5,'4.00 m')}</g>
    {label(230,21,'Smooth',gray,'end')}{path('M234 20L265 32',1,gray)}
    {label(30,223,'Rough',gray,'start')}
  </>),
  'example-3':drawing('Two friction contacts and a return cord',
    'A 150 N block rests on a 350 N sled with static coefficient 0.30. The sled rests on a level floor with coefficient 0.20. A cord from the block runs right around a fixed pulley and returns to the sled. P pulls the sled left.',250,<>
    {hatch(23,190,367,12)}
    {rect(83,128,166,62,wash,ink,4)}
    {rect(98,50,99,78,paper,ink,3)}
    {label(147,93,'150 N')}{label(167,165,'350 N')}
    {arrow(82,159,20,159)}{label(40,145,'P',red)}
    {path('M325 124L354 51H378L332 131Z',1.6,ink,wash)}
    {hatch(343,40,48,11)}
    {hub(325,124,33)}
    {path('M197 89H325A35 35 0 0 1 325 159H249',2.1)}
    {circle(197,89,3,ink)}{circle(249,159,3,ink)}
    {path('M111 128L70 97V51M190 191L211 220H243',1,gray)}
    {label(22,37,'μₛ = 0.30',ink,'start')}{label(250,225,'μₛ = 0.20',ink,'start')}
    {label(323,26,'Fixed pulley',gray)}
  </>),
  'problem-4':drawing('A horizontal push above the floor',
    'A level floor supports a cabinet of base width 400 mm. Weight is 1000 N through the centerline. A 250 N horizontal push acts to the right 500 mm above the floor. Static friction coefficient is 0.400. Cabinet height is schematic.',336,<>
    {hatch(47,252,330,14)}
    {rect(147,28,160,224,wash,ink,3)}
    {path('M152 36H302V241H152ZM160 227H294M160 232H294',1,gray)}
    {axis(227,16,227,276)}
    {arrow(53,52,146,52)}{label(99,36,'250 N',red)}
    {arrow(227,111,227,181)}{label(227,205,'1000 N',red)}
    {path('M50 52H23M34 52V252H45M29 63L34 52L39 63M29 241L34 252L39 241',1,gray)}
    <g transform="translate(34 152) rotate(-90)">{label(0,5,'500 mm')}</g>
    {span(147,307,313,272,'400 mm')}
    {path('M284 251L329 221H392',1,gray)}
    {label(397,209,'μₛ = 0.400',gray,'end',15)}
    {label(78,188,'NTS',gray,'end')}
  </>)
} satisfies Figures
