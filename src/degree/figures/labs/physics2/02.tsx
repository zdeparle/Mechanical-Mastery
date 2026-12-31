import {drawing,ink,wash,inside,path,label,arrow} from '../../Ink'

export default drawing('Probes on opposite faces',
  'A pair of electric field probes faces the same part of the film from above and below. A separate upward z axis marks the positive reporting direction for both channels. The film thickness is enlarged.',196,<>
    {path('M30 90 H390 L383 98 L390 106 H30 L37 98 Z',1.6,ink,wash)}
    {[false,true].map(a=><g key={String(a)} transform={a?'translate(0 196) scale(1 -1)':undefined}>
      {path('M190 13 H230 V57 L219 69 H201 L190 57 Z',1.6,ink,wash)}
      {path('M200 70 H220',3,inside)}
    </g>)}
    {label(306,48,'upper probe',ink,'middle',17)}
    {label(306,159,'lower probe',ink,'middle',17)}
    {label(102,129,'film',ink,'middle',17)}
    {arrow(66,72,66,21,ink,true,1.5)}
    {label(89,30,'+z',ink,'middle',18)}
  </>)
