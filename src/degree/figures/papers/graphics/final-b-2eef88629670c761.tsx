import {drawing, ink, paper, wash, red, gray, motion, inside, path, rect, circle, label, axis, arrow, span, hatch, hub, type Drawing} from '../../Ink'

const height=(x:number,t:number,b:number,from:number,n:string)=><g>{path(`M${from} ${t}H${x+Math.sign(x-from)*6} M${from} ${b}H${x+Math.sign(x-from)*6} M${x} ${t}V${b} M${x-2.5} ${t+7}l2.5 -7 2.5 7 M${x-2.5} ${b-7}l2.5 7 2.5 -7`,1,gray)}{label(x,(t+b)/2+5,n,ink,'middle',15)}</g>

export default {
  1:drawing("Bore axis in a transverse view",
    "Looking along z, the fixed position zone is a circle of diameter 0.200 mm about the basic line. The entering axis is offset by +0.030 mm in x and +0.040 mm in y. Its x offset increases with depth. The arrow indicates direction only.", 260, <>
    {circle(141,129,99,paper,ink,1.9)}
    {axis(21,129,272,129)}{axis(141,15,141,241)}{label(126,22,'y',gray)}{label(283,135,'x',gray)}
    {circle(141,129,3.4,ink)}{circle(170.7,89.4,4.5,red,red)}
    {path('M141 89.4H170.7V129',1,gray,'none','3 4')}
    {arrow(177,89.4,215,89.4,motion)}
    {path('M171 84L231 26H264',1,gray)}
    {label(320,31,'Entry')}{label(320,55,'(+0.030, +0.040)',red)}
    {label(338,190,'Ø0.200 mm')}
    {path('M228 177L274 185',1.1,gray)}
    {label(288,247,'z step 0.001 mm',gray)}
  </>),
  3:drawing("Four repeated openings",
    "An unperforated stock outline of 80 by 60 mm is paired with a local axial cut of one opening. The counterbore is 14 mm across and 5 mm deep. An 8 mm bore continues through the 12 mm plate. Four such cuts are specified.", 238, <>
    {rect(32,57,148,111,wash)}{span(32,180,39,57,'80 mm')}{height(58,57,168,32,'60 mm')}
    {label(110,111,'Stock')}{label(110,133,'plan',gray)}
    {path('M207 73H251V113H275V169H207Z M363 73H403V169H339V113H363Z',1.8,ink,wash)}
    {span(251,363,52,73,'Ø14')}{span(275,339,194,169,'Ø8')}
    {axis(307,63,307,181)}
    {height(240,73,169,207,'12 mm')}{height(381,73,113,363,'5 mm')}
    {label(310,226,'4 cuts · mm',gray)}
  </>),
  4:drawing("Rotating handle and wall",
    "A horizontal handle is centered on its pivot. The half-length is 40 mm and half-width 30 mm. The wall lies at x = 52 mm. Rotation starts counterclockwise. The swept outline is omitted.", 284, <>
    {rect(67,61,256,192,wash,ink)}
    {hatch(361.4,17,18,244)}
    {axis(39,157,350,157)}{axis(195,27,195,263)}
    {hub(195,157,10)}
    {span(195,323,43,59,'40 mm')}{height(41,61,157,64,'30 mm')}
    {span(195,361.4,272,255,'52 mm')}
    {path('M249 157A54 54 0 0 0 195 103',1.75,motion,'none','5 4')}
    {path('M205 99L195 103L205 107Z',1.5,motion,motion)}
    {label(127,180,'Pivot')}{label(267,112,'90°',motion)}
  </>),
  7:drawing("Cut through the passage",
    "The upper view joins (10, 50) to (70, 14) in x and y. The lower view joins (10, 12) to (70, 42) in x and z. One vertical cutting trace is marked at x = 30 mm in both views.", 341, <>
    {path('M94 43L304 169 M94 306L304 201',2.2)}
    {path('M94 46V302 M304 171V202',1.2,gray,'none','4 5')}
    {path('M164 33V320',1.75,red,'none','12 4 2 4')}
    {label(164,21,'x = 30 mm',red)}
    {[ [94,43],[304,169],[94,306],[304,201] ].map(([x,y],i)=><g key={i}>{circle(x,y,4,ink)}{label(x+((i%2)?9:-8),y+6,['(10, 50)','(70, 14)','(10, 12)','(70, 42)'][i],ink,i%2?'start':'end')}</g>)}
    {label(317,74,'Top  xy',gray)}{label(290,289,'Front  xz',gray)}
  </>),
  9:drawing("Eccentric polished bore",
    "The transverse section has an outer diameter of 36 mm. Its 20 mm bore has center displaced 3 mm right and 4 mm up from the outer center. The material is shaded.", 260, <>
    {circle(142,130,111.6,wash,ink,1.8)}
    {circle(160.6,105.2,62,paper,ink,1.8)}
    {axis(17,130,270,130)}{axis(142,7,142,250)}
    {path('M142 105.2H160.6V130',1.5,red,'none','3 3')}
    {circle(142,130,3.5,ink)}{circle(160.6,105.2,3.5,red,red)}
    {path('M183 48L237 26H273 M223 206L268 222H286',1.2,gray)}
    {label(331,31,'Ø20 mm')}{label(331,227,'Ø36 mm')}
    {label(334,109,'x  +3 mm',red)}{label(334,136,'y  +4 mm',red)}
    {path('M166 105L238 81H342',1,red)}
  </>),
  11:drawing("Three adjacent lengths",
    "The nominal lengths in order are 20.00, 30.00 and 50.04 mm. The third has an unknown half-tolerance t. H is the total dimension controlled by the separate 100.00 ±0.20 mm target.", 209, <>
    {rect(31,75,71.6,62,wash)}{rect(102.6,75,107.4,62,paper)}{rect(210,75,179.143,62,wash)}
    {span(31,389.143,42,74,'H   100.00 ±0.20 mm')}
    {label(67,112,'20.00')}{label(156,112,'30.00')}{label(300,112,'50.04')}
    {label(67,161,'±0.035')}{label(156,161,'±0.055')}{label(300,161,'±t')}
    {label(210,196,'Lengths in mm',gray)}
  </>),
  13:drawing("Two parallel references",
    "An axis increases toward the right. The first nest sets y = 0 and the second y = 0.060 mm in machine coordinates. The feature is at 18.020 mm. Reference spacing is exaggerated.", 200, <>
    {path('M59 60V150 M123 60V150',2.3)}{arrow(22,100,395,100,gray,true,1.4)}
    {path('M341 61V149',2.4,red)}{circle(341,100,4,red,red)}
    {label(57,22,'Nest 1')}{label(64,48,'0 mm',gray)}{label(123,170,'Nest 2')}{label(123,191,'0.060 mm',gray)}
    {label(341,32,'Feature')}{label(341,53,'18.020 mm',red)}
    {label(392,83,'y',gray)}{label(312,180,'Spacing NTS',gray)}
  </>),
  14:drawing("Two joined segments",
    "Two segments of fixed positive lengths share one endpoint and meet at a right angle. The lengths and the free orientation of this instance are illustrative. No ground contact is specified.", 206, <>
    {path('M53 82L203 157L263 37',4)}
    {path('M187 149L195 133L211 141',1.5,inside)}
    {[ [53,82],[203,157],[263,37] ].map(([x,y])=><g key={x}>{circle(x,y,5,paper,ink,2)}</g>)}
    {label(123,94,'L₁')}{label(256,109,'L₂')}
    {label(252,185,'Shared point')}{label(328,35,'NTS',gray)}
  </>),
  16:drawing("Access for the insertion pin",
    "From left to right the arrangement shows a wall, a protruding bracket, clearance, an axial driver and a 42 mm pin at the entrance. The bracket projects 3 mm and the driver measures 15 mm nominally. The clearance is enlarged.", 238, <>
    {hatch(20,58,17,113)}{rect(37,82,25,65,wash)}
    {rect(101,89,75,51,wash)}{rect(176,100,196,29,paper)}
    {path('M372 56H405V96H372Z M372 133H405V173H372Z',1.7,ink,wash)}
    {axis(34,114.5,407,114.5)}
    {span(37,372,37,55,'Wall to entrance')}
    {span(176,372,157,129,'42.0 ± 0.2')}{span(101,176,188,142,'15.0 ± 0.4')}
    {label(67,213,'3.0 ± 0.3')}{path('M51 147V192',1.2,gray)}
    {label(79,76,'≥1.50',red)}{path('M63 99H100 M63 95V103 M100 95V103',1.3,red)}
    {label(278,213,'mm · schematic',gray)}
  </>),
  17:drawing("Pin and bore at reference temperature",
    "Two separate end views show a 20.000 mm pin and a 20.030 mm bore at 20 °C. Only the pin is heated. The controller increment is 0.1 °C. The view is schematic.", 252, <>
    {circle(102,105,56,wash)}{circle(310,105,76,wash)}{circle(310,105,56.084,paper)}
    {[102,310].map(x=><g key={x}>{axis(x-86,105,x+86,105)}{axis(x,22,x,184)}</g>)}
    {label(102,23,'Pin')}{label(310,23,'Bore')}
    {label(102,111,'Ø20.000 mm')}{label(310,111,'Ø20.030 mm')}
    {label(210,210,'Both at 20 °C · NTS',gray)}
    {label(210,237,'Step 0.1 °C',red)}
  </>),
  20:drawing("Slot range and replacement key",
    "Two views show the reference slot widths of 18.060 and 18.120 mm. The key has width W with ±0.010 mm manufacturing tolerance. Its possible growth in use is shown separately. The clearances are schematic.", 237, <>
    {[0,1].map(i=><g key={i} transform={`translate(0 `+i*118+')'}>{path('M17 35H40V85H148V35H171V102H17Z',1.45,ink,wash)}{span(40,148,27,35,i?'18.120 mm':'18.060 mm')}</g>)}
    {rect(235,58,108,75,wash)}
    {span(235,343,40,57,'W ±0.010')}
    {label(289,103,'Key')}{label(289,163,'Growth 0 to')}{label(289,184,'0.020 mm')}{label(387,126,'NTS',gray)}
  </>),
} satisfies Record<number,Drawing>
