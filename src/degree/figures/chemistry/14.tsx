import {drawing,label,path,rect,circle,span,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

function cell(fcc:boolean){
  const near=[[222,61.013],[94,91.013],[318,101.013],[190,131.013],[94,243],[318,253],[190,283]]
  const far=[[222,213]]
  return <>
    {path('M222 61.013L94 91.013V243L190 283L318 253V101.013Z',1.6)}
    {path('M94 91.013L190 131.013L318 101.013M190 131.013V283',1.6)}
    {path('M222 61.013V213L94 243M222 213L318 253',1.05,gray,'none','5 4')}
    {near.map(([x,y])=><g key={y}>{circle(x,y,8,wash,ink,1.6)}</g>)}
    {far.map(([x,y])=><circle key={x} cx={x} cy={y} r="8" fill={paper} stroke={gray} strokeWidth="1.4" strokeDasharray="3 2"/>)}
    {fcc?<g>
      {[[158,152.007],[270,157.007],[206,248]].map(([x,y])=><circle key={x} cx={x} cy={y} r="8" fill={paper} stroke={inside} strokeWidth="1.75" strokeDasharray="3 2"/>)}
      {[[206,96.013],[142,187.007],[254,192.007]].map(([x,y])=><g key={x}>{circle(x,y,8,paper,inside,2)}</g>)}
    </g>:<>
      {path('M94 91.013L318 253M318 101.013L94 243',1.1,inside,'none','4 5')}
      {circle(206,172.007,8,paper,inside,2)}
    </>}
    {path('M81 91.013H45M81 243H45M52 91.013V243M49 101L52 91.013L55 101M49 233L52 243L55 233',1,gray)}
    {label(52,174,'a')}
  </>
}

export default {
  'example-1':drawing('Face-centered cubic cell',
    'Oblique view of a transparent conventional cubic cell with occupied sites at every corner and every face center. One hidden rear corner and the three rear face centers have dashed outlines. The edge length is 0.405 nm. Symbol diameters are arbitrary.',338,<>
    {cell(true)}
    {label(209,29,'a = 0.405 nm')}
    {path('M261 188L341 149H370',1.1,inside)}
    {label(363,115,'Face',inside)}{label(363,136,'site',inside)}
    {label(210,323,'Dashed sites at back',gray)}
  </>),
  'example-2':drawing('Plate and contact in series',
    'An idealized section. Heat of 100 W flows from left to right through a plate 3.0 mm thick and then crosses a contact with specified thermal resistance 0.020 K/W. The contact is drawn as a single interface.',240,<>
    {rect(143,59,116,114,wash)}
    {path('M259 59V173',4,inside)}
    {span(143,259,44,56,'3.0 mm')}
    {arrow(32,115,134,115,red)}{arrow(274,115,375,115,red)}
    {label(79,94,'100 W',red)}
    {label(201,122,'Plate')}
    {path('M259 173L289 194H360',1.3,inside)}
    {label(293,219,'Contact 0.020 K/W',inside)}
    {label(91,208,'NTS',gray)}
  </>),
  'problem-2':drawing('Body-centered cubic cell',
    'The cube has an occupied site at each corner and one inside where two body diagonals cross. The rear corner and the diagonals are dashed. The side length is 0.2866 nm. Marker sizes are arbitrary.',338,<>
    {cell(false)}
    {label(209,29,'a = 0.2866 nm')}
    {label(210,323,'Dashed body diagonals',gray)}
  </>)
} satisfies Figures
