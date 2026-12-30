import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>

export default {
  2:drawing("Aligned edge projections",
    "In front the edge moves 15 mm right and 20 mm upward. Its top trace has length 39 mm. Depth is shown in one possible sense because the question specifies only the projected length.", 315, <>
    {path('M160 19V282 M220 19V282',1,gray,'none','3 5')}
    {path('M160 163L220 19 M160 282L220 202',2.4)}
    {circle(160,163,4,ink)}{circle(220,19,4,ink)}{circle(160,282,4,ink)}{circle(220,202,4,ink)}
    {label(141,168,'A')}{label(238,24,'B')}{label(141,287,'A')}{label(238,207,'B')}
    {label(59,93,'Top')}{label(59,246,'Front')}
    {path('M194 86L269 56H280',1,gray)}{label(320,62,'39 mm')}{height(311,202,282,246,'20 mm')}
    {span(160,220,307,288,'15 mm')}
  </>),
  3:drawing("Manifold section",
    "An illustrative offset section shows two full axial cuts. Each has a shoulder, straight walls and a vertical centerline. No plan geometry or numerical dimensions are supplied.", 172, <>
    {path('M38 24H100V67H115V145H38Z M168 24H250V87H274V145H153V67H168Z M324 24H383V145H300V87H324Z',1.8,ink,wash)}
    {axis(134,11,134,158)}{axis(287,11,287,158)}
  </>),
  4:drawing("Bolt through a rigid stack",
    "The dimension L runs from the underside of the head to the free end. The bolt passes a washer, a 16 mm base, an 8 mm cap, a second washer and a 6 mm nut. Projection is measured from the free face of the nut. Schematic only.", 252, <>
    {rect(26,64,46,98,wash,ink,3)}
    {rect(72,40,12,146,paper)}{rect(84,25,108,176,wash)}{rect(192,25,54,176,wash)}
    {rect(246,40,12,146,paper)}{rect(258,64,46,98,wash,ink,3)}
    {rect(72,94,288,38,paper)}{path('M237 98H359 M237 128H359',1)}
    {axis(12,113,388,113)}
    {label(138,70,'16')}{label(219,70,'8')}{label(280,85,'6')}
    {span(72,360,238,206,'L ±0.20 mm')}
    {path('M78 42V15H111 M252 42V15H221',1,gray)}{label(165,21,'1.50 each')}
    {path('M304 65V41H360V87 M304 50H360',1,gray)}
    {label(347,27,'Projection')}{label(338,154,'NTS',gray)}
  </>),
  5:drawing("Reference pad stations",
    "A schematic x baseline runs from the fixed pad to the station 240 mm away. The second pad at unknown L has a transverse error of up to 0.015 mm. The separate origin error may be 0.020 mm either way. Vertical motion is enlarged.", 210, <>
    {axis(28,79,398,79)}{circle(44,79,5,ink,ink)}
    {path('M180 43V115 M172 43H188 M172 115H188',2,red)}
    {label(180,25,'±0.015 mm',red)}{label(44,65,'Fixed')}
    {path('M371 47V122',1.6,gray,'none','6 5')}
    {label(352,32,'Station')}{span(44,180,147,122,'L')}{span(44,371,187,151,'240 mm')}
    {label(292,109,'Origin ±0.020 mm',gray)}
    {label(319,149,'NTS',gray)}
  </>),
  8:drawing("Stylus and two upstream joints",
    "Two joints precede the stylus pivot. Each can shift downward by 0.018 mm. The pivot and tip are separated by 180 mm horizontally. The drawing shows the unloaded position only.", 198, <>
    {hatch(16,72,16,59)}{path('M32 101H360V143',8)}{path('M32 101H360V143',4,wash)}
    {hub(62,101,13)}{hub(114,101,13)}{circle(168,101,7,paper,ink,2)}{circle(360,144,4,red,red)}
    {arrow(62,37,62,83,motion)}{arrow(114,37,114,83,motion)}
    {label(88,24,'Joints',motion)}{label(177,63,'0.018 mm each',motion,'start')}
    {label(91,139,'Pivot')}{path('M119 134L163 108',1)}
    {label(386,151,'Tip')}
    {span(168,360,183,151,'180 mm')}
  </>),
  9:drawing("View of an inclined opening",
    "A side sketch shows the sight direction and the face normal 60° apart. A separate front projection marks the short diameter of the ellipse as 9.00 mm. The two sketches are not to scale.", 225, <>
    {path('M69 44.45L147 179.55',4)}
    {arrow(108,112,108,21,gray,true,1.4)}{arrow(108,112,186.808,66.5,inside,true,1.6)}
    {path('M108 63A49 49 0 0 1 150.435 87.5',1.25,red)}
    {label(139,59,'60°',red)}
    {label(73,29,'Sight',gray)}{label(203,55,'Normal',inside)}
    {path('M237 105a77 38.5 0 1 1 154 0a77 38.5 0 1 1 -154 0Z',2)}{axis(224,105,405,105)}
    {height(314,66.5,143.5,313,'9.00 mm')}
    {label(106,202,'Side · NTS',gray)}{label(314,202,'Front · NTS',gray)}
  </>),
  10:drawing("Drill point and stock beneath it",
    "An axial section shows a 12.0 mm cylindrical opening 16.0 mm deep. A conical drill point below has 120° included angle. The axial material below the tip must be at least 2.00 mm. The bottom face is illustrative.", 288, <>
    {path('M75 51H156V195L210 226.177L264 195V51H345V256H75Z',1.8,ink,wash)}
    {axis(210,41,210,271)}{span(156,264,34,51,'Ø12.0 mm')}
    {path('M151 195H269',1,gray,'none','4 4')}
    {height(113,51,195,156,'16.0 mm')}
    {path('M180 208.856A34.641 34.641 0 0 1 240 208.856',1.5,red)}
    {label(210,178,'120°',red)}
    {path('M211 226.177H393 M345 256H393 M384 226.177V256',1.1,gray)}
    {label(292,246,'≥2.00 mm')}{label(152,279,'Bottom NTS',gray)}
  </>),
  11:drawing("Shared layout origin",
    "An offset d from a fixed edge establishes a common reference. Dimensions a and b both start at this line and end at features x₁ and x₂. The nominal distances are 10, 15 and 50 mm.", 203, <>
    {path('M30 34V175 M90 16V174 M180 75V174 M390 31V174',1,gray)}
    {path('M30 126H390',2)}
    {circle(90,126,4,red,red)}{circle(180,126,5)}{circle(390,126,5)}
    {label(180,151,'x₁')}{label(390,151,'x₂')}
    {span(90,390,38,72,'b = 50 mm')}{span(90,180,86,107,'a = 15')}
    {span(30,90,163,123,'d = 10')}
    {label(264,187,'Nominal lengths',gray)}
  </>),
  12:drawing("Sampled pad heights",
    "The normalized pad extends from zero to one along x and y. Heights in μm are 0 at lower left, 12 at lower right, −3 at upper left and 17 at upper right. Only four points were sampled.", 231, <>
    {rect(120,47,219,123,paper)}
    {[ [120,47],[339,47],[120,170],[339,170] ].map(([x,y],i)=><g key={i}>{circle(x,y,5,red,red)}{label(x,i<2?29:197,['−3','17','0','12'][i]+' μm')}</g>)}
    {arrow(38,170,38,39,gray,true,1.4)}{arrow(119,216,357,216,gray,true,1.4)}
    {label(39,24,'y')}{label(375,222,'x')}
    {label(65,53,'1')}{label(65,176,'0')}
    {label(230,112,'Pad in plan',gray)}
  </>),
} satisfies Record<number,Drawing>
