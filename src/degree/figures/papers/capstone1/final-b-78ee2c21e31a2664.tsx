import {drawing,arrow,axis,circle,hatch,label,path,rect,span,gray,ink,inside,motion,paper,red,wash,type Drawing} from '../../Ink'

export default {
  1:drawing("Carousel shaft and rim mask",
    "A central shaft carries the angular sensor. A removable mask fits a pocket at the carousel rim. The star-shaped opening is a feature of the mask. Clearances and mask geometry are schematic.",216,<>
    {circle(169,104,88,wash)}
    {axis(64,104,278,104)}{axis(169,5,169,201)}
    {circle(169,104,24,paper)}
    {circle(169,104,13,wash)}{circle(169,104,5)}
    {path('M196 66L252 66Q267 104 252 142H196Z',1.5,gray,paper)}
    {rect(203,72,41,64,wash,ink,3)}
    <g transform="translate(224 104)">
     {path('M0 -15L4 -5L15 -5L6 2L10 14L0 7L-10 14L-6 2L-15 -5L-4 -5Z',1.3,inside,paper)}
    </g>
    {path('M152 85L106 42H56 M231 76L291 43H302 M232 105L300 107 M253 134L295 169H306',1,gray)}
    {label(64,31,'Sensor')}
    {label(307,48,'Mask',ink,'start')}{label(307,112,'Opening',inside,'start')}
    {label(311,174,'Pocket',ink,'start')}
  </>),
  6:drawing("Image offset on a circular target",
    "An image point lies 0.84 mm right and 0.63 mm below the center of a 1.50 mm radius target. Positive x is right and positive y is up. The point shown is the preliminary measurement alone.",216,<>
    {circle(184,106,88,paper,ink)}
    {arrow(68,106,315,106,ink,true,1.3)}{arrow(184,203,184,7,ink,true,1.3)}
    {label(327,112,'x')}{label(199,18,'y')}
    {circle(184,106,3,ink)}{label(169,96,'O')}
    {path('M233.28 106V142.96H184',1.4,gray,'none','4 4')}
    {circle(233.28,142.96,4.5,inside,inside)}
    {path('M239 143L294 171H307',1,inside)}
    {label(329,196,'(+0.84, −0.63) mm',inside,'middle',15)}
    {path('M111 57L81 39H50',1,gray)}
    {label(66,29,'R1.50 mm')}
  </>),
  7:drawing("Axial stack inside the housing",
    "Two 0.40 ± 0.02 mm spacers flank a 1.20 ± 0.03 mm mask. The housing depth is 2.18 ± 0.04 mm. Total clearance is drawn at one side and enlarged.",185,<>
    {hatch(24,64,14,68)}{hatch(380,64,14,68)}
    {rect(38,64,59,68,paper)}{rect(97,64,177,68,wash,ink)}
    {rect(274,64,59,68,paper)}
    {label(67,103,'S')}{label(303,103,'S')}{label(185,87,'Mask')}
    {label(185,113,'1.20 ± 0.03',inside)}
    {span(38,380,38,59,'2.18 ± 0.04')}
    {span(333,380,104,127,'Gap')}
    {label(118,163,'S  0.40 ± 0.02',inside)}
    {label(313,163,'mm · gap enlarged',gray,'middle',14)}
  </>),
  12:drawing("Unloaded radius and tangent",
    "The measurement point is 180 mm from the pivot. Positive rotation of 0.50 mrad moves it in the positive tangential direction. The independent rigid shift is −0.040 mm on that same axis. Arrows are schematic.",188,<>
    {rect(73,83,216,24,wash,ink,12)}
    {circle(85,95,8)}{circle(85,95,2,ink)}
    {circle(277,95,4,inside,inside)}
    {axis(277,16,277,156)}
    {arrow(277,87,277,20,motion,true)}{label(290,37,'+ tangent',motion,'start',15)}
    {path('M129 81A46 46 0 0 0 64 54',1.7,motion,'none','5 4')}{arrow(72,50,64,54,motion,true)}
    {label(121,30,'+0.50 mrad',motion)}
    {span(85,277,152,111,'180 mm')}
    {arrow(336,67,336,130,inside,true)}
    {label(336,153,'Shift',inside)}
    {label(336,177,'−0.040 mm',inside)}
  </>),
  14:drawing("Optical pulses at the mask surface",
    "Incident power on the patch is 1.6 W for 4 ms in each pulse and zero otherwise. Frequency is 100 pulses per second. The display covers two periods from an 8 s presentation. Absorption is separate from the incident trace.",178,<>
    {arrow(68,117,68,10,ink,true,1.4)}{arrow(68,117,401,117,ink,true,1.4)}
    {path('M68 117V42H128V117H218V42H278V117H368',2.3,red)}
    {label(60,47,'1.6 W',red,'end')}{label(53,122,'0',ink)}
    {label(283,27,'100 pulses/s',red)}
    {span(68,128,155,124,'4 ms')}{span(218,278,155,124,'4 ms')}
    {label(388,143,'t')}
  </>),
} satisfies Record<number,Drawing>
