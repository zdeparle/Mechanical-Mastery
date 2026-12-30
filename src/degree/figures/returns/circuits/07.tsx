import {drawing,type PairDrawings,ink,red,gray,path,label} from '../../Ink'

const resistor=(x:number,y:number,a=0)=><g transform={'translate('+x+' '+y+') rotate('+a+')'}>{path('M-28 0h4l4 -8l8 16l8 -16l8 16l8 -16l8 16l4 -8h4',1.9)}</g>

export default {
  a:drawing('Winding and external resistor',
    'The dashed outline marks the 40 mH winding with its 7 Ω series resistance. The separate external series resistor and the 100 µF capacitor complete the free loop.',209,<>
      {path('M54 79 V33 H93 M157 33 H200 M256 33 H335 V71 M335 127 V164 H54 V89',1.8)}
      {path('M93 33 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0 a8 8 0 0 1 16 0',2)}
      {path('M32 79 H76 M32 89 H76',2)}
      {resistor(228,33)}{resistor(335,99,90)}
      {path('M86 12 H267 V82 H86 Z',1.1,gray,'none','5 4')}
      {label(124,66,'40 mH',ink,'middle',17)}{label(228,66,'7 Ω',ink,'middle',17)}
      {label(178,106,'winding',gray,'middle',17)}
      {label(75,134,'100 µF',ink,'start',17)}
      {label(335,193,'external',red,'middle',18)}
    </>)
} satisfies PairDrawings
