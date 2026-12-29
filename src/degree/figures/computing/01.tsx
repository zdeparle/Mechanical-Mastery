import {drawing,label,path,circle,span,axis,arrow,hub,paper,ink,gray,wash,motion,inside,type Figures} from '../Ink'

export default {
  'problem-1':drawing('Cable tangent to the drum',
    'An 80 mm effective diameter drum has a cable tangent to the top. A possible clockwise rotation at 450 rpm is shown with a rightward cable arrow. The cable and drum move together there.',299,<>
    {circle(151,158,89,wash)}
    {circle(151,158,76,paper,gray)}
    {hub(151,158,25)}
    {axis(37,158,267,158)}{axis(151,45,151,264)}
    {path('M62 158A89 89 0 0 1 151 69H389',3.2,inside)}
    {arrow(276,42,376,42,motion)}
    {label(315,25,'Cable',motion)}
    {path('M259 113A117 117 0 0 1 263.32 190.76',1.8,motion,'none','6 4')}
    {arrow(263.32,190.76,257.72,209.96,motion)}
    {label(283,161,'450 rpm',motion,'start')}
    {span(62,240,277,162,'Ø80 mm')}
  </>),
  assignment:drawing('The same shaft at two winding radii',
    'Two end views of the same drum use the same scale. The effective cable radius is 40 mm on the left and 47 mm on the right. Both rotate at 600 rpm. Cable speed is unknown at each tangent.',286,<>
    {[40,47].map((r,i)=><g key={r} transform={'translate('+(103+i*203)+' 138)'}>
      {circle(0,0,1.8*r,wash)}
      {circle(0,0,55,paper,gray)}
      {circle(0,0,13,wash)}
      {path('M'+(-1.8*r)+' 0A'+(1.8*r)+' '+(1.8*r)+' 0 0 1 0 '+(-1.8*r)+'H99',2.7,inside)}
      {arrow(0,0,1.44*r,-1.08*r,gray,false,1.25)}
      {circle(0,0,2,ink,ink)}
      {label(0,33,r+' mm')}
      {arrow(20,-1.8*r-22,92,-1.8*r-22,motion)}
    </g>)}
    {label(209,258,'600 rpm at both radii',gray)}
  </>)
} satisfies Figures
