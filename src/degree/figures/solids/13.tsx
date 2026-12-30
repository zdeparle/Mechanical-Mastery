import {drawing,label,path,rect,circle,span,axis,arrow,paper,ink,gray,wash,red,inside,type Figures} from '../Ink'

export default {
  'problem-1':drawing('Stresses on a plane element',
    'The right face carries 120 MPa tension and 30 MPa upward shear. The upper face carries 60 MPa tension and 30 MPa shear to the right. The other faces carry opposite tractions. All out-of-plane components vanish.',283,<>
    {rect(156,87,108,108,wash)}
    {arrow(156,141,73,141)}{arrow(264,141,347,141)}
    {arrow(210,87,210,42)}{arrow(210,195,210,240)}
    {arrow(219,70,256,70,inside)}{arrow(201,212,164,212,inside)}
    {arrow(139,150,139,187,inside)}{arrow(281,132,281,95,inside)}
    {label(210,27,'60 MPa',red)}
    {label(343,165,'120 MPa',red)}
    {path('M239 70L262 47H300',1,gray)}
    {label(306,52,'30 MPa',inside,'start')}
    {arrow(41,242,98,242,ink,true)}{arrow(41,242,41,185,ink,true)}
    {label(111,247,'x')}{label(41,173,'y')}
    {label(225,269,'Arrow lengths schematic',gray,'middle',14)}
  </>),
  'example-2':drawing('Crack length from tip to tip',
    'A wide plate is in remote 150 MPa tension up and down. At the center a transverse through crack is 8 mm long from its left tip to its right tip. Width and crack opening are schematic.',301,<>
    {rect(44,58,332,181,wash,ink)}
    {[69,127,185,243,301,359].map(x=><g key={x}>{arrow(x,57,x,22)}{arrow(x,240,x,275)}</g>)}
    {axis(210,71,210,228)}
    {path('M154 149L195 146L229 147L266 149L228 151L195 152Z',1.5,inside,paper)}
    {circle(154,149,2.5,inside,inside)}
    {circle(266,149,2.5,inside,inside)}
    {span(154,266,109,141,'8 mm')}
    {label(92,180,'NTS',gray)}
    {label(295,220,'150 MPa',red)}
  </>),
  'example-3':drawing('A fixed peak and an uncertain floor',
    'Schematic repeated tensile loading. Every cycle reaches 210 MPa. The lower stress could be anywhere in the band from b − 15 to b + 15 MPa. The two traces show possible cycles at the two bounds. Their shape and the nominal lower setting are illustrative.',326,<>
    {path('M72 30V257H380',1.4)}
    {rect(72,137,223,30,wash,gray)}
    {path('M72 152H293',1.1,gray,'none','6 4')}
    {path('M72 47H295',1,gray,'none','6 4')}
    {path('M72 47C101 47 96 167 126 167S151 47 180 47S205 167 234 167S260 47 288 47',2,inside)}
    {path('M72 47C101 47 96 137 126 137S151 47 180 47S205 137 234 137S260 47 288 47',2,red,'none','5 4')}
    {label(56,52,'210',ink,'end')}{label(56,262,'0',ink,'end')}
    {label(71,21,'MPa')}
    {label(304,142,'b + 15',ink,'start')}{label(56,157,'b',gray,'end')}{label(304,172,'b − 15',ink,'start')}
    {label(193,293,'Cycle shape and b',gray)}
    {label(193,316,'illustrative',gray)}
  </>)
} satisfies Figures
