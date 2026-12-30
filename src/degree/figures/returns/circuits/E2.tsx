import {drawing,type PairDrawings,ink,paper,red,gray,inside,path,circle,label,arrow,span} from '../../Ink'

const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)

export default {
  a:drawing('Signed current pulse',
    'Rightward current is positive. A straight ramp goes from zero to 8 mA in 6 ms. At that instant the current jumps to −2 mA and holds there for 5 ms.',236,<>
      {arrow(73,203,73,21,ink,true,1.5)}{arrow(59,152,399,152,ink,true,1.5)}
      {path('M73 48 H229 M229 48 V178 M359 152 V178 M73 178 H359',1,gray,'none','4 4')}
      {path('M73 152 L229 48 M229 178 H359',2.8,red)}
      {circle(229,48,4,paper,red,2)}{circle(229,178,3,red,red)}
      {path('M68 48 H78 M68 178 H78 M229 147 V157 M359 147 V157',1.4)}
      {label(60,54,'8',ink,'end',17)}{label(60,184,'−2',ink,'end',17)}
      {label(60,158,'0',ink,'end',17)}
      {label(91,26,'i (mA)',ink,'start',17)}
      {label(229,136,'6',ink,'middle',18)}
      {label(385,136,'t (ms)',ink,'end',17)}
      {span(229,359,220,186,'5 ms')}
    </>),
  b:drawing('Current references at a junction',
    'The known branch currents are 8 mA toward the junction and 11 mA away from it. The vertical branch carries an outward reference arrow, with no assigned sign or size.',183,<>
      {path('M33 70 H387 M210 70 V162',1.8)}
      {node(210,70)}
      {arrow(83,70,147,70,red)}
      {arrow(262,70,350,70,red)}
      {arrow(210,91,210,139,inside,true)}
      {label(115,48,'8 mA',red,'middle',19)}{label(306,48,'11 mA',red,'middle',19)}
      {label(229,121,'reference',inside,'start',17)}
    </>)
} satisfies PairDrawings
