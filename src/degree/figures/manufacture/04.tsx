import {drawing, ink, paper, wash, red, gray, path, rect, circle, label, axis, arrow, span, type Figures} from '../Ink'

export default {
  'example-1': drawing("Contours cut in the same stroke",
    "In plan the outer rectangle is 60 mm by 30 mm. Two circular piercings each have diameter 10 mm. The hole locations are schematic. All three contours cut the 1.5 mm sheet in one stroke.", 230, <>
    {rect(102,50,256,128,wash,red)}
    {[166,294].map(x=><g key={x}>
     {circle(x,114,64/3,paper,red,1.8)}
     {axis(x-31,114,x+31,114)}{axis(x,84,x,144)}
    </g>)}
    {span(102,358,35,47,'60 mm')}
    {path('M99 50H72M99 178H72M77 50V178',1,gray)}
    {path('M77 50l-3 9h6ZM77 178l-3 -9h6Z',1,gray,gray)}
    {label(68,119,'30 mm',ink,'end',15)}
    {path('M166 135.33L176 152 M284 152L294 135.33',1.05,gray)}
    {label(230,157,'2 × Ø10 mm',red)}
    {label(230,210,'1.5 mm sheet')}

  </>),
  'example-2': drawing("Tangent limits on a right-angle bend",
    "The released bend has a 3.00 mm inner radius and 2.00 mm thickness. The two straight runs end at the dashed tangent lines. Their combined length is 74.00 mm. The bend is 90 degrees and the leg lengths are schematic.", 225, <>
    {path('M55 154H228A42 42 0 0 0 270 112V26H298V112A70 70 0 0 1 228 182H55Z',1.7,ink,wash)}
    {path('M228 128V190 M245 112H314',1.25,red,'none','6 4')}
    {path('M223 112H233 M228 107V117',1)}
    {arrow(228,112,257.698,141.698,ink,true,1.3)}
    {path('M228 112L171 76H101',1,gray)}
    {label(128,65,'R 3.00 mm')}
    {path('M50 154H28M50 182H28M33 154V182',1,gray)}
    {path('M33 154l-3 9h6ZM33 182l-3 -9h6Z',1,gray,gray)}
    {label(85,134,'2.00 mm')}
    {path('M46 132L33 146',1,gray)}
    {label(334,134,'90°',red)}
    {label(172,211,'Straight runs total 74.00 mm')}
    {label(380,211,'NTS',gray)}
  </>),
  'example-3': drawing("Two sources of louver tip motion",
    "The flap runs from the lower tangent to the upper tip. A dashed nominal vertical line and a tilted flap distinguish a horizontal shift at tangency from rotation about the shifted tangent. The allowed tip zone spans 0.50 mm either side of nominal. Departures are exaggerated and no verdict is implied.", 244, <>
    {path('M35 184H151C174 184 189.64 173.858 196 153',2.4)}
    {axis(171,23,171,200)}
    {path('M196 153L232 35',3,red)}
    {path('M196 153V49 M196 75A78 78 0 0 1 218.76 78.39',1.2,gray,'none','5 3')}
    {circle(196,153,4,paper,red)}
    {circle(232,35,4,paper,red)}
    {label(249,36,'Tip',red,'start')}
    {label(155,39,'Nominal',gray,'end')}
    {label(274,80,'±0.90°')}
    {path('M222 77H237 M213 97L252 120H302',1,gray)}
    {label(328,142,'36.00 ± 0.15 mm')}
    {label(85,156,'Tangency')}
    {path('M132 151H188',1.2,gray)}
    {path('M171 195V216 M196 164V216 M171 208H196',1,gray)}
    {label(209,213,'±0.10 mm',ink,'start')}
    {label(373,219,'NTS',gray)}
  </>),
  'problem-2': drawing("Inside opening between the straight legs",
    "In the released sheet the opening between the two inner straight faces is 120 degrees. The inner radius is 2.00 mm and sheet thickness is 1.50 mm. The straight runs up to the tangent lines total 61.00 mm. The leg lengths are schematic.", 226, <>
    {path('M41 156H165A28 28 0 0 0 189.249 142L251.249 34.613L269.435 45.113L207.435 152.5A49 49 0 0 1 165 177H41Z',1.8,ink,wash)}
    {path('M165 156H181.166L189.249 142 M165 146V185 M180.59 137L214.363 156.5',1,gray,'none','5 4')}
    {path('M118.166 156A63 63 0 0 1 212.666 101.44',1.7,red)}
    {label(143,90,'120°',red)}
    {path('M186 146L253 132H280 M64 177V202H102',1,gray)}
    {label(290,137,'R 2.00 mm',ink,'start')}
    {label(112,207,'1.50 mm',ink,'start')}
    {label(363,205,'NTS',gray)}
  </>),
  'assignment': drawing("Outside legs to a virtual corner",
    "A right-angle bracket has outside dimensions of 45 mm horizontally and 35 mm vertically. Both extend to the same virtual corner, marked by a cross beyond the rounded edge. Material thickness and inside radius are each 2 mm.", 241, <>
    {path('M88 175H293A10 10 0 0 0 303 165V10H313V165A20 20 0 0 1 293 185H88Z',1.8,ink,wash)}
    {path('M283 185H328 M313 154V200',1.15,gray,'none','4 3')}
    {path('M308 180L318 190 M318 180L308 190',2.3,red)}
    {span(88,313,224,190,'45 mm')}
    {path('M318 10H346M318 185H346M341 10V185',1,gray)}
    {path('M341 10l-3 9h6ZM341 185l-3 -9h6Z',1,gray,gray)}
    {label(350,102.5,'35 mm',ink,'start',15)}
    {path('M300 172L245 105H203 M140 175V133H112',1,gray)}
    {label(196,109,'R 2 mm',ink,'end')}
    {label(101,138,'2 mm',ink,'end')}
    {label(369,212,'Corner',red)}
    {path('M321 192L334 204',1,gray)}
  </>),
} satisfies Figures
