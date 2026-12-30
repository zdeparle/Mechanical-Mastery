import {drawing,type PairDrawings,ink,red,gray,path,circle,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>
const ground=(x:number,y:number)=><g transform={'translate('+x+' '+y+')'}>{path('M0 0V9 M-14 9H14 M-9 15H9 M-4 21H4',1.8)}</g>
const node=(x:number,y:number)=>circle(x,y,3.4,ink,ink,1)

export default {
  a:drawing('Two loggers at a divider tap',
    'A 3 kΩ resistor links +12 V to the tap at +6 V. From this tap a 6 kΩ resistor and two identical resistive logger inputs each connect to the same ground.',217,<>
      {path('M31 54 H70 M126 54 H345 V94 M345 150 V178 H152 V150 M152 54 V94 M249 54 V94 M249 150 V178',1.7)}
      {circle(31,54,4)}{resistor(98,54)}{resistor(152,122,90)}
      {[249,345].map((x,j)=><g key={x}>
      {path('M'+(x-37)+' 81h74v81h-74Z',1,gray,'none','4 4')}
      {resistor(x,122,90)}
      {label(x,38,'input '+(j+1),ink,'middle',15)}
      </g>)}
      {node(152,54)}{node(249,54)}{node(249,178)}
      {ground(249,178)}
      {label(31,90,'+12 V',ink,'middle',17)}{label(98,35,'3 kΩ',ink,'middle',17)}{label(124,126,'6 kΩ',ink,'end',17)}
      {label(167,35,'+6 V',red,'middle',17)}
    </>),
  b:drawing('Meter across the lower leg',
    'An upper and a lower divider resistor connect the positive supply to the return. The finite meter resistance spans the lower leg. This connection is used for each divider.',248,<>
      {path('M89 35 V51 M89 107 V142 M89 198 V215 H301 V198 M301 142 V124 H89',1.7)}
      {circle(89,35,4)}{resistor(89,79,90)}{resistor(89,170,90)}{resistor(301,170,90)}
      {node(89,124)}{node(89,215)}
      {path('M276 133 H326 V206 H276 Z',1,gray,'none','5 3')}
      {label(109,40,'positive supply',ink,'start',17)}
      {label(115,85,'upper',ink,'start',17)}{label(115,177,'lower',ink,'start',17)}
      {label(336,177,'meter',ink,'start',17)}{label(89,238,'return',ink,'middle',17)}
    </>)
} satisfies PairDrawings
