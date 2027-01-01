import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,ink,wash,gray,red,circle,span,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Propagate the orientation error of two locating pads to a remote measurement point.",
  reading:shigley("20–3",983,985,"Distinguish the physical datum features from the ideal frame they establish. Consider which motions each contact is meant to constrain."),
  lesson:section("A datum error grows with distance",
    t("Measure the two pad heights from the same surface plate. Equal departures translate the bar without tilting it. The difference in the two heights sets the slope, which can magnify the error at a target beyond the second pad."),
    t("In a two-dimensional section let A be at x = 0 and B at x = b. Assume a rigid bar in full contact at these two points. For signed vertical departures hₐ and hᵦ, the height error at station x is","e(x)=h_A+\\frac{x}{b}(h_B-h_A)"),
    t("Beyond B the interpolation becomes an extrapolation. A third pad can change which pair is in contact. State the simulated fixture contacts before interpreting a remote indicator.")),
  worked:example("Move an indicator inside the contacts",
    "Two contacts are 180 mm apart. Their vertical departures are +4 μm and −8 μm from a common reference. What will a rigid line through them read 60 mm from the first contact toward the second?",
    [t("The indicator lies one third of the way from the first contact to the second.","e(60)=4+\\frac{60}{180}(-8-4)=0\\ \\mu{\\rm m}"),
     t("A perfect reading at that station can coexist with a tilted bar.")],
    "The full pad separation must recover the second departure, −8 μm."),
  calculation:numerical(
    "On a rigid reference bar, contact A at x = 0 is +6 μm high. Contact B at x = 150 mm is +15 μm high. Both heights use the same plane. The bar extends to a mark at x = 400 mm. Find the signed height error there with upward positive. Neglect sag and local deformation.",
    "Mark error","μm",30,0.01,"Extrapolate from the first pad. Keep its offset as well as the slope.",
    [t("The line gains 9 μm in 150 mm. From A to the mark it therefore gains 24 μm.","e(400)=6+\\frac{400}{150}(15-6)=30\\ \\mu{\\rm m}"),
     t("The remote mark lies 30 μm above nominal.")],
    "The same line passes through +15 μm at B.",
    [[24,"That is the change from A. The requested error is relative to the common plane."]]),
  judgment:decide(
    "A report aligns each build to its own two pads, then reports zero residual on both pads. Can those two residuals establish agreement at the remote target?",[
      ["Yes, two points determine a straight line.","They define the line but provide no independent test against a common reference."],
      ["Yes, if both errors are printed to more decimal places.","Extra digits do not change the fitted frame."],
      ["No. Measure the remote target against an independent reference.","The selected pads define the alignment. Their fitted residuals cannot test its remote effect."],
    ],2,"Ask which observations were used to define the coordinates.",
    [t("Changing the coordinate frame to match the two pads can erase the relative rotation being investigated. Keep a shared datum or an independently measured target.")],
    "A fitted reference and a verification artifact have distinct jobs."),
  response:[
    "Let a and b be the pad-height errors in micrometers. At 400 mm the line through the pads gives a + (400/150)(b − a), or (−5a + 8b)/3. Beyond the second pad the first coefficient is negative.",
    "With independent errors the largest magnitude is 13/3 μm, about 4.33 μm. For example, a = −1 and b = +1 give the upper extreme. A common +1 μm shift gives +1 μm everywhere because it introduces no tilt.",
  ],
  record:"Two pads at 0 and 150 mm locate a rigid bar. At the 400 mm mark, bound the effect of pad-height errors that can each independently reach ±1 μm. Compare that bound with a common +1 μm zero shift.",
  diagram:drawing("Overhung mark with tilt exaggerated",
    "Pads A and B lie at 0 and 150 mm. The mark lies at 400 mm. Pad heights are plus 6 and plus 15 micrometers above the dashed datum. All vertical departures are exaggerated by the same factor.",214,<>
    {path('M26 128H397',1.2,gray,'none','9 4 2 4')}
    {path('M31 108L388 43.74L390 54.74L33 119Z',1.6,ink,wash)}
    {path('M53 128V115.4L73 111.8V128 M173 128V93.8L193 90.2V128',1.45,ink,wash)}
    {circle(63,113.6,3,red,red)}{circle(183,92,3,red,red)}{circle(383,56,4,red,red)}
    {label(63,80,'A  +6 μm')}{label(183,59,'B  +15 μm')}{label(354,27,'Mark',red)}
    {span(63,183,162,132,'150 mm')}{span(63,383,203,132,'400 mm')}
    {path('M383 62V132',1,red,'none','4 3')}
  </>)
} satisfies Study
