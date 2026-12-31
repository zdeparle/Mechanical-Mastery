import {drawing,ink,gray,inside,path,label,arrow,type PairDrawings} from '../Ink'

export default {
  a:drawing('Sample clock of the diaphragm sensor',
    'The three signed samples are taken at −h, 0 and +h. The interval between adjacent times is h = 2.00 ms. The clock is treated as exact.',173,<>
      {arrow(22,67,399,67,ink,true,1.6)}
      {[66,210,354].map((x,i)=><g key={x}>
      {path('M'+x+' 55 V79',2)}
      {label(x,38,['−h','0','+h'][i])}
      {path('M'+x+' 88 V124',1,gray)}
      </g>)}
      {path('M66 118 H354',1,gray)}
      {path('M74 115 L66 118 L74 121 Z M202 115 L210 118 L202 121 Z M218 115 L210 118 L218 121 Z M346 115 L354 118 L346 121 Z',1,gray,gray)}
      {label(138,107,'2.00 ms',inside)}
      {label(282,107,'2.00 ms',inside)}
      {label(210,153,'Sample times')}
    </>),
} satisfies PairDrawings
