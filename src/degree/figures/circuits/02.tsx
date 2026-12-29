import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, arrow, type Figures} from '../Ink'

export default {
  'example-1': drawing("Switching in a controller input",
    "From a 10 V source, R₁ of 2 kΩ feeds R₂ of 3 kΩ to ground. Closing the switch connects the controller’s 6 kΩ branch in parallel with R₂. The output is measured across R₂.", 197, <>
    {path('M82 160V48H245 M293 48H335V160H82 M199 48V160 M245 48L284 22',1.6,ink)}
    {circle(82,104,22)}
    {path('M77 96h10m-5 -5v10m-5 12h10',2,red)}
    {label(50,109,"10 V",ink,'end')}{rect(112,39,50,18)}
    {label(137,30,"R₁ 2 kΩ",ink,'middle')}{rect(190,79,18,50)}
    {label(179,109,"R₂ 3 kΩ",ink,'end')}{rect(326,79,18,50)}
    {label(355,109,"6 kΩ",ink,'start')}
    {circle(245,48,4,paper,ink)}{circle(293,48,4,paper,ink)}{circle(199,48,3.1,ink,ink)}{circle(199,160,3.1,ink,ink)}{path('M199 160v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {label(214,31,'Out',red)}
    {label(314,134,'Input',gray,'end')}
  </>),
  'problem-2': drawing("Where the voltmeter connects",
    "The 9 V source feeds the top 1 kΩ element. A 6 kΩ lower leg and 3 kΩ voltmeter share both nodes. The lower common node is the reference.", 189, <>
    {path('M77 153V45H326V153H77 M208 45V153',1.6,ink)}
    {circle(77,99,22)}
    {path('M72 91h10m-5 -5v10m-5 12h10',2,red)}
    {label(45,104,"9 V",ink,'end')}{rect(118,36,50,18)}
    {label(143,27,"1 kΩ",ink,'middle')}{rect(199,74,18,50)}
    {label(188,104,"6 kΩ",ink,'end')}
    {circle(326,99,24,wash)}
    {label(326,105,'V',red)}
    {label(362,105,'3 kΩ',ink,'start')}
    {circle(208,45,3.1,ink,ink)}{circle(208,153,3.1,ink,ink)}{path('M208 153v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {label(282,80,'+',red)}{label(282,127,'−',red)}
  </>),
  'problem-4': drawing("Directed currents at a junction",
    "An arrow marked 7.0 mA comes in from the left. Two arrows marked 2.0 and 1.5 mA point outward to the right and up. A third outward reference points down.", 182, <>
    {path('M25 90H393M210 13V170',1.6,ink)}
    {arrow(69,90,164,90,red)}{arrow(251,90,350,90,red)}
    {arrow(210,72,210,22,red)}{arrow(210,109,210,157,red)}
    {circle(210,90,3.1,ink,ink)}
    {label(110,75,'7.0 mA')}{label(303,75,'2.0 mA')}
    {label(230,53,'1.5 mA',ink,'start')}{label(230,146,'I',red,'start')}
  </>),
  'assignment': drawing("Position sensor at half travel",
    "A 5 V source spans the full 10 kΩ resistance. The sliding contact is halfway along it, with 5 kΩ above and 5 kΩ below. A controller resistance links the wiper to the lower end.", 214, <>
    {path('M75 174V28H196V174H75 M196 174H332V101H250',1.6,ink)}
    {circle(75,101,22)}
    {path('M70 93h10m-5 -5v10m-5 12h10',2,red)}
    {label(43,106,"5 V",ink,'end')}
    {rect(185,47,22,108)}
    {arrow(251,101,208,101,red)}
    {path('M136 101H185',1,gray,'none','4 4')}
    {label(166,78,'5 kΩ',ink,'end')}{label(166,135,'5 kΩ',ink,'end')}
    {label(249,87,'Wiper',red)}
    {rect(323,118.5,18,39)}
    {label(352,143,"R",ink,'start')}{circle(196,174,3.1,ink,ink)}{path('M196 174v10m-13 0h26m-21 5h16m-12 5h8',1.6,ink)}
    {label(333,54,'Controller')}{label(333,76,'input')}
  </>),
} satisfies Figures
