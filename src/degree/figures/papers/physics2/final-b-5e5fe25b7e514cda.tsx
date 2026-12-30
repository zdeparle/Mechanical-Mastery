import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>
const node=(x:number,y:number)=>circle(x,y,5,paper,ink,2)
const orbit=(x:number,y:number,a:number,b:number,color=ink)=>path('M'+(x-a)+' '+y+'a'+a+' '+b+' 0 1 0 '+(2*a)+' 0a'+a+' '+b+' 0 1 0 '+(-2*a)+' 0Z',1.6,color)
const dot=(x:number,y:number)=>circle(x,y,3,ink)
const resistor=(x:number,y:number,vert=false)=><g transform={'translate('+x+' '+y+') rotate('+(vert?90:0)+')'}>{path('M-36 0H-24L-20 -8L-12 8L-4 -8L4 8L12 -8L20 8L24 0H36',1.8)}</g>
const normal=(x:number,y:number,up=true,color=inside)=><g>{circle(x,y,10,paper,color,1.65)}{up?circle(x,y,2.8,color,color):path('M'+(x-6)+' '+(y-6)+'l12 12m-12 0l12 -12',1.8,color)}</g>

export default {
  1:drawing("Coaxial loops",
    "Two equal circular loops lie on opposite sides of z = 0 at +a and −a. The arrows represent the opposite magnetic moments. Neither arrow represents the magnetic field at the midpoint.", 245, <>
    {orbit(176,73,97,19)}{orbit(176,171,97,19)}{axis(176,7,176,234)}
    {arrow(176,73,176,15,inside,true)}{arrow(176,171,176,229,inside,true)}
    {path('M135 122H213',1,gray,'none','4 4')}{label(204,30,'+z',gray)}
    {label(51,78,'+a')}{label(51,176,'−a')}{label(115,128,'0')}{label(339,123,'Moments',inside)}
  </>),
  2:drawing("Coil seen edge-on",
    "At the given instant the field direction makes 60° with the positive coil normal. The angle is increasing and the field is growing. The coil appears as a line in this section.", 249, <>
    {path('M46 80L288.488 220',5,gray)}{arrow(167.244,150,348,150,inside,true)}{arrow(167.244,150,232.244,37.417,ink,true)}
    {path('M238.244 150A71 71 0 0 0 202.744 88.512',1.3,motion)}{dot(167.244,150)}
    {label(245,30,'n')}{label(319,134,'0.30 T',inside)}{label(258,104,'60°',motion)}{label(85,61,'Coil',gray)}{label(100,201,'Angle rate')}{label(99,226,'+4 rad/s',motion)}
  </>),
  6:drawing("Inside the long cylinder",
    "An end section shows the axis at O and an interior field point at radius 0.020 m. The outer boundary lies at radius 0.040 m. The density profile is radial.", 223, <>
    {circle(133,110,89,wash)}{path('M133 110H177.5 M133 110V21',1.3,gray)}{node(133,110)}{circle(177.5,110,4,red,red)}
    {path('M181 110L268 142 M133 21H259',1,gray)}
    {label(108,117,'O')}{label(335,148,'0.020 m',red)}{label(326,26,'0.040 m')}{label(318,201,'Section',gray)}
  </>),
  7:drawing("Object side and image-distance sign",
    "A real object stands 300 mm to the left of a thin diverging lens. Positive image distance is measured to the right. The virtual image and its position are omitted.", 214, <>
    {axis(24,121,393,121)}{arrow(60,121,60,55,ink)}{path('M217 35Q235 88 217 154H250Q232 88 250 35Z',1.8,inside,wash)}
    {label(64,34,'Object')}{label(233,24,'Diverging',inside)}{arrow(269,83,374,83,gray,true,1.4)}{label(323,63,'+ image',gray)}
    {span(60,233.5,187,153,'300 mm')}
  </>),
  9:drawing("Reflections from the two coating faces",
    "A normal beam arrives from air. One ray returns at the top of the coating. A second reaches the lower boundary before returning. Small horizontal offsets keep the rays distinct. Heights are illustrative.", 244, <>
    {rect(24,93,372,71,wash,inside)}{rect(24,164,372,61,paper)}
    {arrow(67,23,67,92,motion)}{arrow(85,91,85,23,motion)}{arrow(147,23,147,163,motion)}{arrow(165,163,165,23,motion)}
    {label(304,34,'Air 1.00')}{label(304,63,'640 nm')}{label(302,136,'Film 1.60',inside)}{label(292,200,'Base 1.30')}{label(99,203,'NTS',gray)}
  </>),
  12:drawing("Cable cross section",
    "The central wire of radius 3.0 mm carries 9.0 A along +z toward the viewer. Return current points away in the annulus from 5.0 to 7.0 mm. The station of interest is at radius 6.0 mm.", 259, <>
    {circle(145,130,112,wash)}{circle(145,130,80,paper)}{circle(145,130,48,wash)}{normal(145,130)}{normal(145,34,false)}{normal(145,226,false)}{normal(49,130,false)}
    {path('M145 130H241',1.1,gray,'none','5 4')}{circle(241,130,4,red,red)}{path('M151 82.376L275 28H296 M211 84.789L280 56H296 M245 130H290 M219 214.071H296',1,gray)}
    {label(350,34,'3.0 mm')}{label(350,62,'5.0 mm')}{label(350,136,'6.0 mm',red)}{label(350,220,'7.0 mm')}{label(142,160,'9.0 A')}
  </>),
  15:drawing("Source, meter and additional load",
    "An ideal 15 V source has unknown series resistance. A 10 kΩ meter spans its terminals. The 5 kΩ resistor attaches across those same terminals in the second test. The circuit shows that second configuration.", 227, <>
    {circle(54,118,26)}{path('M54 92V57H91 M163 57H349V82 M349 154V179H54V144 M217 57V82 M217 154V179',1.85)}
    {resistor(127,57)}{resistor(217,118,true)}{resistor(349,118,true)}{dot(217,57)}{dot(217,179)}
    {label(54,114,'+')}{label(54,137,'−')}{label(116,124,'15 V')}{label(127,38,'R?')}{label(217,29,'Meter')}{label(349,29,'Load')}
    {label(261,124,'10 kΩ')}{label(382,124,'5 kΩ')}{label(209,208,'Second test',gray)}
  </>),
  16:drawing("Two incident beams in glass",
    "Separate views show the incident side of the boundary. The dashed reference is the normal. The sines of the incidence angles are 0.75 and 0.875. There is no assumption about an outgoing ray.", 193, <>
    {[142,354].map((x,i)=><g key={x}>{path('M'+(x-123)+' 125h172',1.8)}{axis(x,35,x,148)}{arrow(x-(i?.875:.75)*116,125-116*Math.sqrt(1-(i?.875:.75)**2),x,125,motion)}
    {label(x-43,24,i?'sin θ = 0.875':'sin θ = 0.75')}{label(x-70,112,'1.60')}{label(x-40,173,'n unknown',gray)}</g>)}
  </>),
  17:drawing("Known components in the yz view",
    "The yz plane contains E directed along +y and B along +z. The separately measured velocity component is along +z. The component perpendicular to this plane is omitted.", 215, <>
    {arrow(88,157,248,157,inside,true)}{arrow(88,157,88,44,inside,true)}{arrow(327,157,327,44,motion)}{dot(88,157)}
    {label(165,188,'E 900 V/m · +y',inside)}{label(88,26,'B 0.030 T · +z',inside)}{label(325,26,'Velocity',motion)}{label(326,186,'+40,000 m/s',motion)}
  </>),
  19:drawing("Detector in edge view",
    "An incoming beam travels at 60° to the detector normal. The detector surface appears edge-on. The area refers to the physical detector. Absorption is 75% of the intercepted power.", 246, <>
    {path('M209 40V222',6,ink)}{arrow(144,32.417,209,145,motion)}{axis(91,145,340,145)}{path('M149 145A60 60 0 0 1 179 93.038',1.3,inside)}
    {label(133,109,'60°',inside)}{label(94,30,'Beam',motion)}{label(295,136,'Normal',gray)}{label(295,67,'0.020 m²')}{label(306,202,'75% absorbed')}
  </>),
  20:drawing("Two sources and a circular aperture",
    "In a side view the two emitters are 0.80 mm apart across the optical axis. A circular aperture is 4.0 m away. The separation is exaggerated and its size relative to the opening is arbitrary.", 199, <>
    {axis(94,95,394,95)}{circle(123,62,4,inside,inside)}{circle(123,128,4,inside,inside)}{height(62,62,128,116,'0.80 mm')}
    {path('M344 18V71 M344 119V150',6)}{span(123,344,179,145,'4.0 m')}
    {label(211,25,'520 nm')}{label(300,116,'D?',inside)}{label(216,133,'Side view · NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
