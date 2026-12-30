import {drawing,arrow,axis,circle,coil,hatch,label,path,rect,span,support,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  2:drawing("Reference point and physical axes",
    "In the parent square the marked point has ξ = −0.5 and η = 0.2. The physical rectangle uses x = 24(1 + ξ) and y = 8(1 + η) in millimeters. The axes at left intersect at the parent center.",187,<>
    {rect(28,21,126,126)}
    {arrow(16,84,179,84,ink,true,1.3)}{arrow(91,157,91,9,ink,true,1.3)}
    {label(168,74,'ξ')}{label(106,19,'η')}
    {path('M59.5 84V71.4H91',1,gray,'none','3 2')}{circle(59.5,71.4,4.5,red,red)}
    {label(91,177,'(−0.5, 0.2)',red)}
    {rect(214,61,166,55.33)}
    {arrow(205,116.33,407,116.33,ink,true,1.3)}{arrow(214,128,214,28,ink,true,1.3)}
    {[214,380].map(x=>[61,116.33].map(y=><g key={x+y}>{circle(x,y,4)}</g>))}
    {label(403,139,'x')}{label(228,42,'y')}
    {label(296,88,'Physical',gray)}{label(296,151,'x, y in mm',gray,'middle',15)}
  </>),
  6:drawing("Axial stiffnesses and node loads",
    "Node 1 is fixed. Springs of 60 and 40 N/mm join nodes 1 to 2 and 2 to 3. Node 3 also connects to ground through 20 N/mm. Loads of 10 and 18 N act rightward at nodes 2 and 3.",156,<>
    {hatch(15,55,12,65)}{hatch(393,55,12,65)}
    {[27,149,271].map((x,i)=><g key={x}>
      {coil(x,87,x+122,6,9)}
      {label(x+61,132,(60-20*i)+' N/mm',inside,'middle',15)}
      {circle(x,87,5)}{label(i===0?x+12:x,111,String(i+1))}
    </g>)}
    {path('M149 81V42 M271 81V42',1,gray,'none','4 3')}
    {arrow(149,41,202,41)}{arrow(271,41,366,41)}
    {label(176,26,'10 N',red)}{label(318,26,'18 N',red)}
    {label(27,38,'u₁=0',ink,'start',15)}
  </>),
  8:drawing("Axial loading and end convention",
    "The fixed-end bar runs from 0 to L. The positive directions of distributed load q and right-end load T are along +x. Arrows mark the sign convention only.",153,<>
    {hatch(24,43,12,65)}
    {rect(36,66,273,21)}
    {[52,116,180,244].map(x=><g key={x}>{arrow(x,46,x+39,46,red,false,1.65)}</g>)}
    {label(165,28,'+q',red)}
    {arrow(309,77,397,77)}{label(355,61,'+T',red)}
    {arrow(36,119,394,119,ink,true,1.4)}{path('M36 112V125 M309 98V125',1,gray)}
    {label(36,143,'0')}{label(309,143,'L')}{label(395,140,'x')}
  </>),
  15:drawing("Member with a released end",
    "A 3 m frame member connects to a rigid joint at the left and a pin at the right. Both translations are held at each end. An imposed rotation of +0.006 rad acts at the left. No member loads act.",165,<>
    {rect(63,74,294,16)}
    {rect(49,68,28,28,wash,ink)}
    {hatch(49,96,28,10)}
    {support(357,82)}
    {label(63,87,'i')}{label(357,63,'j')}
    {path('M106 74A44 44 0 0 0 39 45',1.8,motion,'none','5 4')}
    {arrow(44,42,36,47,motion,true)}
    {label(115,34,'+0.006 rad',motion,'start')}
    {label(210,62,'18 kN·m²',inside)}
    {span(63,357,143,112,'3 m')}
  </>),
  19:drawing("Heat generation in the first interval",
    "Two elements of conductance 6 and 4 W/K meet at a shared node between fixed temperatures 65 °C and 15 °C. Generation is uniform in the first element only and totals 60 W. Lengths are schematic.",171,<>
    {rect(49,66,161,43,wash,ink)}
    {rect(210,66,161,43,paper,ink)}
    {[49,210,371].map(x=><g key={x}>{circle(x,87,5)}</g>)}
    {[66,87,108,129,150,171,192].map(x=><g key={x}>{circle(x,73,1.6,red,red)}{circle(x,102,1.6,red,red)}</g>)}
    {path('M62 55V43H197V55',1.2,red)}
    {label(128,32,'60 W total',red)}
    {label(130,94,'6 W/K')}{label(291,94,'4 W/K')}
    {label(49,135,'65 °C')}{label(210,135,'T')}{label(371,135,'15 °C')}
    {label(210,161,'Lengths schematic',gray,'middle',14)}
  </>),
  20:drawing("Tie with two holes in one row",
    "A 90 mm wide tie of thickness 5 mm carries 24 kN of axial tension. Holes of diameter 12 and 18 mm share one transverse centerline. The hole spacing is schematic.",217,<>
    {rect(80,26,260,153)}
    {circle(205,70,10.2,paper)}{circle(205,134,15.3,paper)}
    {axis(205,11,205,192)}{axis(180,70,234,70)}{axis(180,134,234,134)}
    {arrow(78,102,10,102)}{arrow(342,102,410,102)}
    {label(41,89,'24 kN',red)}{label(379,89,'24 kN',red)}
    {path('M219 70H245 M224 134H245',1,gray)}
    {label(252,75,'Ø12 mm',ink,'start')}{label(252,139,'Ø18 mm',ink,'start')}
    {path('M80 26H35 M80 179H35M41 26V61M41 144V179 M38 34L41 26L44 34 M38 171L41 179L44 171',1,gray)}
    {label(39,130,'90 mm')}
    {label(210,208,'5 mm thick · spacing schematic',gray,'middle',14)}
  </>),
} satisfies Record<number,Drawing>
