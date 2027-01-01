import {red,green,arrow,drawing,label,path,circle,ink,gray,wash,inside,type Figures} from '../Ink'

function resistor(x:number,y:number,angle=0){
  return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
    {path('M-45 0H-33L-27 -10L-16 10L-5 -10L6 10L17 -10L28 10L33 0H45',1.85)}
  </g>
}

export const model={edition:'17b2f1a06dad', ...drawing('The source, leakage path and storage node',
  'At t = 0 a switch connects the positive source terminal through R to the node. The capacitor C, initially at signed voltage U, and leakage resistor r connect from there to ground in parallel. Positive source current goes to the right through R.',230,<>
  {path('M42 94V65H83M127 65H149M239 65H365V114M42 136V186H365V128M281 65V81M281 171V186',1.9)}
  {circle(42,115,21)}{path('M37 106h10M42 101v10M37 124h10',1.6)}{label(77,121,'V')}
  {circle(83,65,3)}{circle(127,65,3)}{path('M83 65L122 42',2)}
  {label(102,30,'t = 0')}{resistor(194,65)}{label(194,39,'R')}
  {arrow(244,45,298,45,red)}{label(272,31,'i',red)}
  {resistor(281,126,90)}{label(257,130,'r')}
  {path('M345 114H385M345 128H385',2.5)}
  {label(394,126,'C')}{label(344,93,'U',green)}
  {circle(281,65,3.6,ink)}{circle(281,186,3.6,ink)}
  {path('M194 186V199M178 199H210M183 206H205M189 213H199',1.7)}
</>)}

export default {
  assignment:drawing('Divider with the meter connected',
    'A 5 V step feeds a 60 kΩ resistor in series with the output. A 40 kΩ resistor returns from the output to the low terminal. The dashed meter boundary encloses 120 kΩ and 10 nF in parallel across the same two nodes. The capacitor starts at zero volts.',242,<>
    {path('M43 100V53H69M159 53H368V111M43 142V189H368V125M179 53V74M179 164V189M283 53V74M283 164V189',1.8)}
    {circle(43,121,21)}{path('M38 112h10M43 107v10M38 130h10',1.6)}{label(91,126,'5 V')}
    {resistor(114,53)}{label(114,30,'60 kΩ')}
    {resistor(179,119,90)}{label(138,108,'40 kΩ')}
    {path('M221 18H405V222H221Z',1.5,green,'none','6 5')}
    {resistor(283,119,90)}{label(248,108,'120')}{label(248,129,'kΩ')}
    {path('M348 111H388M348 125H388',2.5)}
    {label(337,89,'10 nF')}{label(344,213,'0 V at t = 0',gray)}
    {[179,283].map(x=><g key={x}>{circle(x,53,3.8,ink)}{circle(x,189,3.8,ink)}</g>)}
    {label(180,30,'out',red)}{label(310,40,'meter',green)}
    {label(109,218,'divider')}
  </>),
  'example-1':drawing('One unknown node between three fixed potentials',
    'The unknown node is connected left through 2 kΩ to 6 V, right through 3 kΩ to 1 V and down through 6 kΩ to the reference node. Branch current directions are unmarked.',259,<>
    {path('M42 68H69M159 68H261M351 68H378M210 68V98M210 188V210',1.8)}
    {resistor(114,68)}{resistor(306,68)}{resistor(210,143,90)}
    {circle(42,68,4)}{circle(378,68,4)}
    {circle(210,68,4,inside,inside)}
    {label(114,38,'2 kΩ')}{label(306,38,'3 kΩ')}
    {label(239,149,'6 kΩ',ink,'start')}
    {label(210,42,'V',inside)}
    {label(42,99,'6 V')}{label(378,99,'1 V')}
    {path('M190 210H230M197 217H223M204 224H216',1.7)}
    {label(210,249,'0 V',gray)}
  </>),
  'example-2':drawing('Voltmeter across the lower resistor',
    'An ideal 9 V source supplies a 20 kΩ upper resistor and a 10 kΩ lower resistor in series. A voltmeter with 20 kΩ input resistance is connected between the divider junction and the lower end.',297,<>
    {path('M59 129V22H201V31M201 121V146H343V178M201 146V162M201 252V273H59V163M343 236V273H201',1.8)}
    {resistor(201,76,90)}{resistor(201,207,90)}
    {circle(201,146,4,ink)}{circle(201,273,4,ink)}
    {circle(59,146,17)}
    {path('M55 139H63M59 135V143M55 153H63',1.35)}
    {label(89,151,'9 V',ink,'start')}
    {label(230,82,'20 kΩ',ink,'start')}
    {label(171,212,'10 kΩ',ink,'end')}
    {circle(343,207,29,wash)}
    {label(343,213,'V')}
    {path('M343 130V108',1,gray)}
    {label(343,70,'Meter')}{label(343,98,'20 kΩ',inside)}
  </>),
  'example-3':drawing('Connecting a charged capacitor to a lower supply',
    'At time zero the switch connects the positive terminal of the initially 5 V capacitor to a 1 V source through 10 kΩ. The common return joins both lower terminals. The capacitor is 2 microfarads.',235,<>
    {path('M53 111V62H106M158 62H184M274 62H344V120M344 134V199H53V142',1.8)}
    {path('M106 62L154 36',2)}
    {circle(106,62,4)}{circle(158,62,4)}
    {label(118,21,'t = 0')}
    {resistor(229,62)}
    {label(229,33,'10 kΩ')}
    {circle(53,126.5,16)}
    {path('M49 120H57M53 116V124M49 133H57',1.35)}
    {label(81,132,'1 V',ink,'start')}
    {path('M318 120H370M318 134H370',2.3)}
    {label(301,132,'2 μF',ink,'end')}
    {label(380,111,'+')}{label(380,155,'−')}
    {label(285,95,'5 V initial',inside,'end',15)}
    {circle(194,199,3,ink)}
    {path('M194 199V209M180 209H208M185 215H203M190 221H198',1.5)}
  </>)
} satisfies Figures
