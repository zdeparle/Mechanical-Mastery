import {drawing,axis,hatch,label,path,rect,gray,ink,inside,paper,wash,type PairDrawings} from '../Ink'

const plates=(y:number,z:number)=><>
  {hatch(108,y,75,47,9)}{hatch(237,y,75,47,9)}
  <g transform="translate(420 0) scale(-1 1)">{hatch(108,z,75,47,9)}{hatch(237,z,75,47,9)}</g>
</>

export default {
  a:drawing("Sieve cover before cycling",
    "A single bolt clamps the cover against the lower member. The section shows the assembly with retained preload, before the external force is cycled. P denotes that external separating force.",246,<>
    {plates(69,116)}
    {rect(192,61,36,137,paper)}
    {path('M162 69V47L175 39H245L258 47V69Z',1.6,ink,wash)}
    {rect(165,163,90,27)}
    {path('M188 47V69 M232 47V69 M188 163V190 M232 163V190')}
    {axis(210,21,210,207)}
    {path('M255 44H298',1.1,gray)}
    {label(305,34,'Preload',ink,'start')}{label(305,57,'8 kN',ink,'start')}
    {label(30,52,'Cover',ink,'start')}
    {path('M57 57L108 86',1,gray)}
    {path('M312 116L321 112',1,inside)}
    {label(325,116,'Interface',inside,'start')}
    {label(119,228,'P from 4 to 14 kN')}{label(323,228,'C = 0.25')}
  </>),
  b:drawing("Damaged section at the peak",
    "The separating faces are apart in this incident. The bolt section narrows equally from either side, leaving material centered on its axis. The section outline is schematic. The remaining area is bounded.",232,<>
    {hatch(49,39,78,54,9)}<g transform="translate(334 0) scale(-1 1)">{hatch(49,131,78,54,9)}</g>
    {hatch(207,39,78,54,9)}<g transform="translate(334 0) scale(-1 1)">{hatch(207,131,78,54,9)}</g>
    {path('M140 31H194V103L182 112L194 121V193H140V121L152 112L140 103Z',1.7,ink,paper)}
    {rect(112,17,110,22)}{rect(112,185,110,22)}
    {path('M144 17V39 M190 17V39 M144 185V207 M190 185V207',1.6)}
    {axis(167,11,167,217)}
    {path('M152 112H182',3,inside)}
    {path('M182 112H320',1.1,inside)}
    {label(407,97,'Ligament',inside,'end')}
    {label(410,137,'40 to 44 mm²',inside,'end')}
    {label(88,117,'Gap')}
    {label(241,27,'Symmetric defect',ink,'start')}
  </>)
} satisfies PairDrawings
