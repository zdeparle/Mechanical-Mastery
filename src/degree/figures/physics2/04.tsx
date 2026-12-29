import {drawing,label,path,rect,circle,span,axis,arrow,hatch,ink,gray,wash,motion,inside,type Figures} from '../Ink'

function filled(){
  return <>
    {rect(38,73,115,7,wash,ink)}
    {rect(38,122,115,7,wash,ink)}
    {hatch(38,80,115,42,11)}
    {label(95,106,'κ = 3')}
  </>
}

export default {
  'example-2':drawing('The same dielectric in two connections',
    'Both diagrams show a fully filled gap after insertion. The left pair has separate open terminals. The right pair remains connected to an ideal 6 V supply. Each started at 6 V with vacuum in the gap.',228,<>
    {filled()}
    {path('M95 73V41M95 129V161',1.65)}
    {circle(95,37,4)}{circle(95,165,4)}
    {label(95,201,'Isolated')}
    <g transform="translate(176 0)">{filled()}</g>
    {path('M271 73V34H382V93M271 129V168H382V109M363 93H401M372 109H392',1.8)}
    {label(355,83,'+',ink)}{label(355,127,'−',ink)}
    {label(327,201,'6 V supply')}
    {path('M188 20V212',1,gray)}
  </>),
  'example-3':drawing('A floating connection between two capacitors',
    'The 4 nF capacitor is followed by a 12 nF capacitor in series. The conductor connecting the inner plates begins neutral. An ideal 8 V supply connects the outer plates.',257,<>
    {path('M45 87H116M126 87H294M304 87H375V202H216M204 202H45V87',2)}
    {[116,126,294,304].map(x=><g key={x}>{path('M'+x+' 62V112',2.8)}</g>)}
    {path('M204 179V225M216 190V214',2)}
    {label(121,43,'4 nF')}{label(299,43,'12 nF')}
    {circle(210,87,4,inside,inside)}
    {path('M210 94V123',1,inside)}
    {label(210,146,'Initially neutral',inside)}
    {label(184,185,'+')}{label(236,185,'−')}{label(210,245,'8 V')}
  </>),
  'problem-4':drawing('Two gaps around one moving plate',
    'A central plate translates horizontally between fixed plates. A dashed centerline marks the reference with equal gaps g. Positive travel toward the right closes the plus gap. The illustrated geometry is the centered reference before the readings.',237,<>
    {hatch(67,47,13,127)}
    {hatch(340,47,13,127)}
    {rect(203,47,14,127,wash,ink)}
    {axis(210,24,210,196)}
    {arrow(245,69,314,69,motion)}
    {label(278,51,'+x',motion)}
    {label(140,123,'C−')}{label(278,123,'C+')}
    {span(80,203,215,179,'g')}{span(217,340,215,179,'g')}
    {label(113,27,'Fixed')}{label(357,27,'Fixed')}
  </>)
} satisfies Figures
