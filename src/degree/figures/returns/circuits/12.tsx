import {drawing,type PairDrawings,ink,red,gray,path,circle,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 15H9 M-4 21H4',1.8)}</g>
const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)

export default {
  a:drawing('Bridge with a changing upper arm',
    'Excitation is positive at the top and the return is grounded. All four arms initially have resistance R. Only the upper-left arm increases. The reference is plus at the left midpoint and minus at the right midpoint.',268,<>
      {path('M210 34 H118 V50 M118 106 V144 M118 200 V217 H300 V200 M300 144 V106 M300 50 V34 H210 M118 125 H168 M252 125 H300',1.75)}
      {resistor(118,78,90)}{resistor(118,172,90)}
      {resistor(300,78,90)}{resistor(300,172,90)}
      {node(118,125)}{node(300,125)}{node(210,217)}{ground(210,217)}{circle(210,34,4)}
      {circle(168,125,3)}{circle(252,125,3)}
      {path('M177 125 H189 M183 119 V131 M231 125 H243',1.9,red)}
      {label(210,105,'output',red,'middle',16)}
      {label(210,22,'+ excitation',ink,'middle',17)}
      {label(94,81,'R + ΔR',ink,'end',18)}
      {label(94,179,'R',ink,'end',18)}
      {label(324,84,'R',ink,'start',18)}{label(324,179,'R',ink,'start',18)}
      {label(65,106,'ΔR > 0',gray)}
      {label(210,258,'R initially equal',ink,'middle',16)}
    </>),
  b:drawing('Unloaded bridge midpoints',
    'The bridge supply is +6 V with the return at ground. The lower-left arm is 306 Ω and each other arm is 300 Ω. The open midpoint terminals are read left minus right.',261,<>
      {path('M210 33 H114 V48 M114 104 V144 M114 200 V221 H306 V200 M306 144 V104 M306 48 V33 H210 M114 124 H163 M257 124 H306',1.75)}
      {resistor(114,76,90)}{resistor(114,172,90)}
      {resistor(306,76,90)}{resistor(306,172,90)}
      {node(114,124)}{node(306,124)}{node(210,221)}{ground(210,221)}{circle(210,33,4)}
      {circle(163,124,3)}{circle(257,124,3)}
      {path('M176 124 H188 M182 118 V130 M232 124 H244',2,red)}
      {label(210,101,'output',red,'middle',17)}
      {label(210,22,'+6 V',ink,'middle',17)}
      {label(90,82,'300 Ω',ink,'end',18)}
      {label(90,178,'306 Ω',ink,'end',18)}
      {label(330,82,'300 Ω',ink,'start',18)}{label(330,178,'300 Ω',ink,'start',18)}
    </>)
} satisfies PairDrawings
