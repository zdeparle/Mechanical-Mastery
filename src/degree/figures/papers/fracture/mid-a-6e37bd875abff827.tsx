import {drawing,arrow,axis,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  3:drawing("Opening of a central through-crack",
    "The central crack has two ends separated by 5.0 mm. The plate is loaded in opening at a remote tensile stress of 130 MPa. The centerline and both tips are marked. The width of the slit is exaggerated.",221,<>
    {path('M61 51H359V169H61Z',1.5,ink,wash)}
    {[84,147,210,273,336].map(x=><g key={x}>
      {arrow(x,49,x,15,red,false,1.5)}{arrow(x,171,x,205,red,false,1.5)}
    </g>)}
    {axis(210,57,210,161)}
    {path('M135 118Q210 108 285 118Q210 128 135 118Z',1.8,inside,paper)}
    {span(135,285,92,112,'5.0 mm')}
    {label(103,145,'130 MPa',red)}
    {label(312,145,'Schematic',gray,'middle',14)}
  </>),
  9:drawing("Observed texture across the section",
    "Schematic fracture face with nested bands in a smoother region near one machined corner. The rest of the section has a rough torn texture. The drawn line density is illustrative. No chronology or counts are assigned.",194,<>
    {rect(34,33,348,125,wash,ink,3)}
    {path('M34 34H193Q192 61 180 83Q153 143 97 158H34Z',1.2,ink,paper)}
    {[24,46,64,83,103,122].map((r,i)=><g key={i}>
      {path(`M${34+1.2*r} 34Q${34+1.19*r} ${34+.44*r} ${34+.8*r} ${34+.77*r}Q${34+.45*r} ${34+1.05*r} 34 ${34+r}`,1.1,inside)}
    </g>)}
    {[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${206-i*3} ${47+i*19})`}>
      {path(i%2?'M0 1l11 4 5-8 7 5 15-4 7 6 11-8 14 9 9-5 13 5 6-10 7 4 13-2 5 6 11-4 18 6 11-9':'M0 1l8 -6 8 8 16-4 6 4 9-5 12 6 9-8 8 5 4-4 12 6 6-2 8 4 10-5 5 4 10-6 15 9 13-7 5 6',1,gray)}
    </g>)}
    {path('M138 151l12 -5 4 5 11-8 6 5 M165 125l10 5 5-8 M189 86l8 2',1,gray)}
    {label(102,22,'Nested bands',inside,'middle',15)}
    {label(286,22,'Torn region',gray,'middle',15)}
    {label(209,183,'Texture schematic',gray,'middle',14)}
  </>),
  10:drawing("Edge depth under remote tension",
    "An edge crack of unknown depth a enters from the left, perpendicular to 155 MPa tensile loading. The calibration applies only to depths of 2 to 8 mm. The section and crack opening are schematic.",219,<>
    {path('M83 48H333V161H83V109L189 105L83 101Z',1.6,ink,wash)}
    {path('M83 101L189 105L83 109',1.7,inside)}
    {[105,175,245,315].map(x=><g key={x}>{arrow(x,46,x,13)}{arrow(x,163,x,196)}</g>)}
    {span(83,189,84,98,'a ?')}
    {label(259,104,'155 MPa',red)}
    {label(260,126,'tension',gray,'middle',14)}
    {label(210,213,'Section schematic',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
