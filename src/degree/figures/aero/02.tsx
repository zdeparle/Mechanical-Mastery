import {drawing,arrow,label,path,rect,span,gray,ink,inside,motion,paper,wash,type Figures} from '../Ink'

export default {
  'example-1':drawing("Two chord lengths in the same air",
    "The upper section has 0.90 m chord and sees 12 m/s. The lower section has 0.30 m chord and unknown tunnel speed. Both chords use a common scale. The representative outlines have no role in the calculation.",238,<>
    {[0,1].map(i=><g key={i} transform={`translate(120 ${i?164:58})`}>
     <g transform={i?'scale(.3333333333)':undefined}>
      {path('M0 0C0 -28 93 -26 270 0C93 18 0 18 0 0Z',i?4.2:1.65,ink,wash)}
      {path('M0 0H270',i?2.8:.95,gray,'none','8 4')}
     </g>
     {span(0,i?90:270,43,14,i?'0.30 m':'0.90 m')}
     {arrow(-100,0,-20,0,motion)}
     {label(-60,-15,i?'U ?':'12 m/s',motion)}
    </g>)}
    {label(314,165,'Same air',gray)}
    {label(314,188,'Chords to scale',gray,'middle',14)}
  </>),
  'problem-4':drawing("Looking into the test section",
    "In a frontal view, the tunnel cross section surrounds the model projection. The outer area is 0.80 m² and the projected area is 0.040 m². The rectangles have the given area ratio. Their aspect ratios are illustrative.",224,<>
    {rect(50,23,320,160,paper)}
    {rect(130,95,160,16,wash,inside)}
    {label(210,54,'Tunnel 0.80 m²')}
    {label(210,150,'Projection 0.040 m²',inside)}
    {path('M210 115V133',1,inside)}
    {label(210,210,'Equivalent areas · outlines schematic',gray,'middle',14)}
  </>),
} satisfies Figures
