import {drawing,axis,circle,hatch,label,path,rect,span,gray,ink,inside,paper,wash} from '../../Ink'

export default drawing("Housing depth and spacer length",
  "The spacer sits against the bottom of a housing pocket. Its end and the closing plane bound the gap. Both dimensions start from the same shoulder. The nominal 60 μm gap is enlarged for clarity.",247,<>
    {path('M325 68 H45 V168 H325 V148 H76 V88 H325 Z',1.8,ink,wash)}
    {rect(76,99,208,38,paper,inside)}
    {hatch(325,68,19,100,8)}
    {axis(25,118,367,118)}
    {span(76,325,35,64,'housing depth')}
    {path('M76 64 V86',1,gray)}
    {span(76,284,204,174,'spacer length')}
    {path('M76 141 V174 M284 141 V174',1,gray)}
    {path('M284 96 H325',1,inside)}
    {path('M294 93 L284 96 L294 99 Z M315 93 L325 96 L315 99 Z',1.2,inside,inside)}
    {path('M304 96 V56 H380',1,inside)}
    {label(362,46,'end gap',inside)}
    {path('M304 129 V179 H393',1.2,inside)}
    {circle(304,129,2.4,inside,inside)}
    {label(354,201,'60 μm',inside,'middle',18)}
    {label(354,229,'nominal',gray)}
  </>)
