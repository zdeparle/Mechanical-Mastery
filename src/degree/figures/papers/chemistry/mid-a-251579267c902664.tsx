import {drawing, ink, paper, wash, gray, motion, inside, path, rect, circle, label, arrow, hatch, type Drawing} from '../../Ink'

const dot=(x:number,y:number)=>circle(x,y,3,ink)
const tetra=(x:number,y:number,lp=false,oxygen=false)=><g transform={'translate('+x+' '+y+')'}>{!lp&&path('M0 0V-55',2)}{path('M0 0L59 23',2)}{path('M-6 7L-37 61L-51 48Z',1.2,ink,ink)}{Array.from({length:7},(_,i)=><g key={i}>{path('M'+(-11-7*i)+' '+(-3-3*i)+'l'+(-i*.78)+' '+(2+i*1.8),1.4)}</g>)}{circle(0,0,13,wash)}{label(0,5,'X')}{[[59,23],[-46,56],[-65,-18],[0,-61]].map(([a,b],i)=><g key={i}>{i===3&&lp?<>{dot(-5,-27)}{dot(5,-27)}</>:<>{circle(a,b,13,paper,inside,1.8)}{oxygen&&label(a,b+5,'O',inside)}</>}</g>)}</g>

export default {
  2:drawing("Alternative emission paths",
    "A model atom can emit two photons in succession or return by one direct transition. The drawing places the 600 nm photon first and the 900 nm photon second for illustration. Both paths have the same endpoints.", 216, <>
    {path('M111 24H392 M111 120H242 M111 184H392',1.9)}
    {label(57,29,'Excited')}{label(57,189,'Ground')}
    {arrow(134,26,134,118,inside,true)}{arrow(189,123,189,182,inside,true)}{arrow(364,26,364,182,ink,true)}
    {label(191,75,'600 nm',inside)}{label(245,155,'900 nm',inside)}{label(315,100,'Direct')}
  </>),
  3:drawing("Four domains about X",
    "The four outer circles on the left are identical bonded atoms. On the right the upper site holds a lone pair. Each sketch uses a filled wedge toward the viewer and a hashed wedge away.", 223, <>
    {tetra(110,94)}{tetra(313,94,true)}
    {label(108,195,'Four bonds')}{label(307,195,'One lone pair')}{label(313,49,'Pair',inside)}
  </>),
  4:drawing("Reaction and inventory recovery",
    "A, B and C are all present initially. The reaction proceeds to 75% of the maximum extent. A subsequent operation retains 80% of all C present at that stage.", 175, <>
    {rect(18,42,122,105,wash,ink,3)}{label(79,70,'0.80 mol A')}{label(79,98,'0.30 mol B')}{label(79,126,'0.10 mol C')}
    {label(79,28,'Initial')}{arrow(141,94,181,94,inside,true)}
    {rect(181,55,91,78,paper,ink,3)}{label(227,80,'React')}{label(227,113,'75%',inside)}
    {arrow(272,94,310,94,inside,true)}{rect(310,55,95,78,paper,ink,3)}{label(358,80,'Retain C')}{label(358,113,'80%',inside)}
    {label(226,158,'Extent',gray)}{label(358,158,'Recovery',gray)}
  </>),
  5:drawing("Two rigid compartments",
    "Before the partition is removed, helium occupies 2.0 L and neon 3.0 L. Both are at 300 K. The listed pressures are absolute.", 211, <>
    {rect(40,51,340,112,paper,ink,3)}{rect(40,51,136,112,wash,ink,3)}{path('M176 51V163',3,inside)}
    {label(210,30,'300 K · absolute pressures')}{label(108,82,'Helium')}{label(108,113,'2.0 L')}{label(108,143,'180 kPa')}{label(278,82,'Neon')}{label(278,113,'3.0 L')}{label(278,143,'80 kPa')}
    {path('M176 164V175',1,inside)}{label(176,195,'Partition',inside)}
  </>),
  6:drawing("Two phase conversions",
    "The two-mole batch starts solid and ends liquid with an enthalpy change of +18 kJ. A separate three-mole gas batch ends liquid with a change of −84 kJ.", 145, <>
    {[44,107].map((y,i)=><g key={i}>{label(69,y+5,i?'3 A(g)':'2 A(s)')}{arrow(118,y,211,y,inside,true)}{label(258,y+5,i?'3 A(l)':'2 A(l)')}{label(353,y+5,i?'−84 kJ':'+18 kJ')}</g>)}
  </>),
  7:drawing("Local melting boundary",
    "A short segment of the coexistence curve has negative slope on axes of pressure and absolute temperature. No phase regions are labeled. The view is local and omits the origin.", 183, <>
    {arrow(69,134,373,134,gray,true,1.3)}{arrow(69,134,69,17,gray,true,1.3)}
    {path('M102 33L307 116',2.4,inside)}{circle(204.5,74.5,4,inside,inside)}
    {label(44,33,'p')}{label(335,161,'T (K)')}{label(303,47,'Coexistence',inside)}
  </>),
  9:drawing("Single bonds about X",
    "Four oxygen atoms are attached to the central X by single bonds in a tetrahedral arrangement. The square brackets carry the full ion charge. Electron dots are omitted.", 202, <>
    {tetra(208,99,false,true)}
    {path('M116 14H105V184H116 M293 14H304V184H293',1.65)}{label(327,26,'3−')}
  </>),
  11:drawing("Closed system during compression",
    "In this piston representation the initial level corresponds to 4.2 L. The final piston is drawn at 1.2 L. Heat of 2.60 kJ leaves through the side. The outside pressure remains 150 kPa.", 238, <>
    {rect(139,167,151,50,wash,wash)}{path('M138 25V218H291V25',2)}
    {path('M138 39.5H291',1.5,gray,'none','6 5')}{hatch(139,154,151,13)}{arrow(215,52,215,134,motion,true)}
    {label(215,24,'150 kPa')}{label(86,45,'4.2 L')}{label(86,173,'1.2 L')}{arrow(291,191,389,191,inside,true)}
    {label(351,173,'2.60 kJ',inside)}
  </>),
} satisfies Record<number,Drawing>
