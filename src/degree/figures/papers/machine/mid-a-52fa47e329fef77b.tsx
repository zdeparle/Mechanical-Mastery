import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Speed during the indexing stroke",
    "The speed rises linearly from rest for 0.20 s, stays level for 0.35 s and falls linearly to rest in 0.15 s. Travel is 0.42 m. The vertical scale is unspecified.",211,<>
    {arrow(50,144,50,14,ink,true,1.5)}{arrow(50,144,405,144,ink,true,1.5)}
    {label(61,25,'Speed',ink,'start')}{label(398,132,'t',ink)}
    {path('M142 144V49 M303 144V49',1,gray,'none','4 4')}
    {path('M50 144L142 49H303L372 144',2.3,inside)}
    {[142,303].map(x=><g key={x}>{circle(x,49,3,inside,inside)}</g>)}
    {label(217,104,'0.42 m stroke')}
    {span(50,142,176,150,'0.20 s')}{span(142,303,176,150,'0.35 s')}{span(303,372,176,150,'0.15 s')}
    {label(36,150,'0',gray)}
  </>),
  3:drawing("Plunger springs, viewed along the axis",
    "Both springs have an outside diameter of 22.0 mm. A broken circle marks the wire centerline. The first has 2.50 mm round wire and 11 total turns, the replacement 2.80 mm wire and 10 total turns.",244,<>
    {[107,313].map((x,i)=><g key={x}>
      {circle(x,109,73,wash)}{circle(x,109,73-(i?2.8:2.5)*146/22)}
      {axis(x-84,109,x+84,109)}{axis(x,30,x,195)}
      <circle cx={x} cy={109} r={73-(i?2.8:2.5)*73/22} fill="none" stroke={inside} strokeWidth="1.3" strokeDasharray="9 4"/>
      {circle(x,36+(i?2.8:2.5)*73/22,(i?2.8:2.5)*73/22,paper,red)}
      {label(x,20,i?'Replacement':'Original')}
      {label(x,97,'Ø22.0 OD')}{label(x,133,i?'10 turns':'11 turns')}
      {label(x,211,i?'Ø2.80 wire':'Ø2.50 wire',red)}
    </g>)}
    {label(210,236,'Diameters in mm',gray,'middle',14)}
  </>),
  6:drawing("Load at a single-bolt joint",
    "A centered bolt clamps two plates. A separating load P acts normal to their common face. The transverse demand of 0.30P acts along the face. The initial clamp is 18 kN.",232,<>
    {rect(53,80,245,40,wash)}{hatch(53,120,245,40)}
    {rect(166,80,37,80,paper,ink)}
    {rect(171,80,27,114,wash,ink,2)}
    {rect(151,59,67,21,wash,ink,3)}
    {rect(154,160,61,23,wash,ink,2)}
    {path('M171 187L198 182M171 193L198 188 M164 59V80M205 59V80 M166 160V183 M203 160V183',1,gray)}
    {axis(184.5,26,184.5,205)}
    {arrow(184.5,54,184.5,12)}{label(198,31,'P',red,'start')}
    {arrow(262,120,398,120)}{label(394,103,'V = 0.30P',red,'end')}
    {path('M218 59L248 39H267',1,gray)}{label(272,44,'18 kN clamp',ink,'start',15)}
    {path('M48 120H30V185H43',1,gray)}
    {label(48,190,'Interface',gray,'start',15)}
    {label(210,222,'Section through the bolt axis',gray,'middle',14)}
  </>),
  7:drawing("Fastener group under a low pull",
    "Four fasteners lie at x = ±45 mm on the horizontal centerline and y = ±30 mm on the vertical one. The 2.60 kN force points right on the line y = −45 mm. The origin O is the centroid.",242,<>
    {path('M50 28H263Q274 28 274 39V163L329 178V208H50Q39 208 39 197V39Q39 28 50 28Z',1.4,ink,wash)}
    {axis(17,102,375,102)}{axis(155,8,155,227)}
    {[[65,102],[245,102],[155,42],[155,162]].map(([x,y])=><g key={x+'-'+y}>
      {circle(x,y,11)}{circle(x,y,6,wash)}
      {path(`M${x-15} ${y}h30 M${x} ${y-15}v30`,1,gray)}
    </g>)}
    {circle(155,102,2.5,ink)}{label(140,93,'O')}
    {label(175,20,'+y',gray)}{label(390,106,'+x',gray)}
    {label(65,81,'−45')}{label(245,81,'+45')}
    {label(178,48,'+30',ink,'start')}{label(178,168,'−30',ink,'start')}
    {path('M155 192H296',1,gray,'none','5 4')}
    {arrow(278,192,401,192)}{label(357,162,'2.60 kN',red)}
    {label(97,197,'y = −45')}{label(394,230,'Coordinates in mm',gray,'end',14)}
  </>),
  12:drawing("Circular weld throat",
    "An effective throat 4 mm thick follows a circle of mean radius 50 mm. The pure couple of magnitude 1.50 kN·m is normal to the plane and centered at O. Only the magnitude is specified.",221,<>
    {circle(123,109,83.2,wash,inside)}{circle(123,109,76.8,paper,inside)}
    <circle cx={123} cy={109} r={80} stroke={inside} fill="none" strokeDasharray="6 3" />
    {axis(19,109,224,109)}{axis(123,8,123,211)}
    {circle(123,109,3,ink)}{label(107,131,'O')}
    {arrow(125,107,179.57,52.43,ink,false,1.3)}
    {label(101,72,'R50 mm')}
    {path('M199 82L239 41H258',1,gray)}
    {label(264,46,'4 mm throat',inside,'start')}
    {path('M127 112L234 163H251',1,gray)}
    {label(258,149,'Couple at O',ink,'start',15)}
    {label(258,171,'1.50 kN·m',red,'start')}
  </>),
} satisfies Record<number,Drawing>
