import {drawing,arrow,label,path,rect,span,gray,ink,inside,paper,red,wash,type Figures} from '../Ink'
function wide(width:string,load:string){
  return <>
    {path('M56 66H364V100L371 108L357 116L364 124V164H56V124L49 116L63 108L56 100Z',1.6,ink,wash)}
    {[86,148,210,272,334].map(x=><g key={x}>
      {arrow(x,66,x,33,red,false,1.6)}
      {arrow(x,164,x,197,red,false,1.6)}
    </g>)}
    {label(210,21,load,red)}
    {path('M146 114Q210 105 274 114Q210 123 146 114Z',1.6,inside,paper)}
    {span(146,274,98,109,width)}
    {label(210,222,'Crack opening exaggerated',gray,'middle',14)}
  </>
}

export default {
  'example-1':drawing("A central through crack",
    "A wide sheet is pulled vertically by 120 MPa remote tension. The horizontal crack is centered in the sheet. Its full 10 mm dimension runs from left tip to right tip. Opening exaggerated.",234,<>
    {wide('10 mm','120 MPa')}
  </>),
  'problem-1':drawing("One reported crack length in a wide sheet",
    "A horizontal through crack is perpendicular to the remote tensile loading. The two opposing crack tips lie 6 mm apart. The applied tension is 180 MPa. Opening exaggerated.",234,<>
    {wide('6 mm','180 MPa')}
  </>),
  'example-3':drawing("Remote stress at the cracked edge",
    "A crack extends 5 mm from the left edge. Separate stress sketches show uniform 90 MPa tension and the two extreme linear bending distributions. The sign at the cracked edge alternates between −60 and +60 MPa.",246,<>
    {rect(26,76,130,120,wash)}
    {path('M25 130L86 136L25 142',1.85,inside,paper)}{path('M25 131V141',3,paper)}
    {span(26,86,111,125,'5 mm')}
    {label(93,52,'Edge crack',inside)}
    {path('M180 19V222',1,gray,'none','4 4')}
    {path('M225 64H382',2,red)}
    {label(300,40,'Tension +90',red)}
    {path('M225 127H382 M225 64V195 M382 64V195',1,gray,'none','4 4')}
    {path('M225 85L382 169',1.8,inside)}{path('M225 169L382 85',1.8,inside,'none','6 4')}
    {label(212,80,'+60',inside)}{label(212,192,'−60',inside)}
    {label(397,132,'0',gray)}
    {label(295,217,'Bending · MPa',inside)}
    {label(84,225,'Opening NTS',gray,'middle',14)}
  </>),
} satisfies Figures
