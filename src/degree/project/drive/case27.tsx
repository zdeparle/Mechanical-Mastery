import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,inside,paper,wash,gray,rect,span,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Check average key shear and hub bearing pressure using effective engagement.",
  reading:shigley("7–7",401,404,"Distinguish transmitting torque from locating a part axially. Inspect the width and installed height of the key where the hub bears on it."),
  lesson:section("A spare key that seats but carries less load",
    t("A short replacement key fits under the same cover and allows the hub to seat against its shoulder. The spare may still transfer torque through a shorter contact length than the drawing intended."),
    t("For a first estimate use tangential force F at shaft radius d/2. Let b be key width, L the common engaged length and h the height actually in contact with the hub. Use projected areas for these average stresses.","F=\\frac{2T}{d},\\qquad \\tau=\\frac{F}{bL},\\qquad p=\\frac{F}{hL}"),
    t("Exclude any overhanging length and chamfers that cannot carry load. A complete review also checks shaft weakening at the keyseat and nonuniform load transfer. The key calculation alone gives no axial retention rating.")),
  worked:example("Compare two loaded areas",
    "A key transmits 600 N along a 25 mm engagement. The key is 6 mm wide and its loaded height in the hub is 2 mm. Compare the mean shear and bearing stresses.",
    [t("The same force acts over different projected areas.","\\tau=\\frac{600}{6(25)}=4\\ {\\rm MPa},\\quad p=\\frac{600}{2(25)}=12\\ {\\rm MPa}"),
     t("The bearing stress is three times the shear stress in this first estimate.")],
    "Compare each stress with the limit for its own mode."),
  calculation:numerical(
    "A replacement keyed hub transmits 8 N·m on a 20 mm diameter shaft. The parallel key is 6 mm wide. Only 16 mm of its length touches the hub and the effective height in the hub is 2.5 mm. Neglect friction. Use the nominal shaft radius to find average bearing pressure on the loaded hub face.",
    "Bearing pressure","MPa",20,0.01,"Recover tangential force using the shaft radius. The contact area uses the exposed height.",
    [t("The force is 8,000 N·mm divided by 10 mm, or 800 N. Contact area is 2.5 × 16 = 40 mm².","p=\\frac{800}{40}=20\\ {\\rm MPa}"),
     t("Using the full key width would calculate a different stress.")],
    "The pressure times the projected area times the shaft radius recovers 8 N·m.",
    [[8.333333333333334,"That is average key shear. The hub bears on the exposed side face."]]),
  judgment:decide(
    "A longer key projects beyond both ends of the hub without changing contact inside it. What does the average stress model predict at the same torque?",[
      ["The bearing pressure falls in inverse proportion to stock length.","The material outside the hub cannot spread its contact load."],
      ["The shear force doubles because there are two projections.","Force follows from applied torque and radius."],
      ["The average bearing pressure is unchanged.","Contact height and effective engagement are unchanged."],
    ],2,"Mark the region actually touched by the hub.",
    [t("The projected area remains hL. Longer stock may affect access or surrounding clearances without changing this area.")],
    "Verify the engagement after installation and specify a separate axial locator."),
  response:[
    "For effective engagement L in millimeters, the two nominal areas are 5L for shear and 2L for bearing, both in square millimeters. The shear limit requires L ≥ 900/(5 × 12) = 15 mm. Bearing requires L ≥ 900/(2 × 27) = 16⅔ mm.",
    "Bearing controls. Specify a minimum effective length of 17 mm if the drawing uses whole millimeters. At 17 mm the average shear and bearing pressure are 10.59 and 26.47 MPa. Exclude chamfers from engagement. A separate shoulder and retainer would locate the hub axially and need their own load check.",
  ],
  record:"For a spare carrying 900 N tangentially, use a 5 mm width and 2 mm loaded height. The assigned limits are 12 MPa in average shear and 27 MPa in bearing. What minimum engagement is required, and which limit controls it? Specify axial retention separately.",
  diagram:drawing("Engaged length inside a keyed hub",
    "A shaft passes through a sectioned hub. A longer key contacts the hub over only 16 mm. The side face projects 2.5 mm above the shaft surface.",221,<>
    {rect(28,107,356,50)}{hatch(126,49,168,36)}{hatch(126,157,168,27)}
    {rect(87,85,247,34,paper)}{rect(126,85,168,22,wash,inside)}
    {axis(17,134,397,134)}
    {span(126,294,31,46,'16 mm')}
    {path('M293 96H373V62',1,inside)}{label(365,51,'2.5 mm',inside)}
    {label(209,211,'Shaft Ø20 mm')}{path('M62 80l27 16',1,gray)}{label(52,74,'Key',gray)}
  </>)
} satisfies Study
