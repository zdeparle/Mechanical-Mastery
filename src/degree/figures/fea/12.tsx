import {drawing,axis,circle,hatch,label,path,rect,span,support,gray,inside,motion,type Figures} from '../Ink'

export default {
  'example-2':drawing("Trial rotations of a pinned member",
    "A pinned member spans length L. Each end can rotate. The trial slopes have equal magnitude with positive rotation at the left end and negative rotation at the right. The dashed lines are end tangents only.",226,<>
    {rect(61,112,298,12)}
    {axis(24,118,396,118)}
    {support(61,118)}{support(359,118)}
    {path('M61 118L122 57 M359 118L298 57',1.7,motion,'none','6 4')}
    {label(119,46,'+1',motion)}{label(300,46,'−1',motion)}
    {span(61,359,180,157,'L')}
    {label(210,212,'Trial tangents · normalized',gray,'middle',14)}
  </>),
  'assignment':drawing("Axial inertia on two equal elements",
    "A uniform rod 1 m long is fixed on the left and free on the right. A shared middle node joins two equal elements. The total mass of the entire span is 4 kg.",196,<>
    {hatch(32,19,18,85)}
    {rect(50,42,320,40)}
    {label(210,29,'Total mass 4 kg')}
    {axis(24,62,397,62)}
    {path('M210 42V82',1.4,inside)}
    {[50,210,370].map((x,i)=><g key={x}>{circle(x,62,4,inside,inside)}{label(x,125,['Fixed','Shared','Free'][i])}</g>)}
    {span(50,370,170,133,'1 m')}
  </>),
} satisfies Figures
