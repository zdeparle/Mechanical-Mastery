import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,motion,gray,red,rect,arrow,span,label,support,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Use deflection scaling to distinguish member bending from support motion.",
  reading:shigley("4–5",180,181,"Check the assumptions that let two elastic deflections add. Identify where both displacements must be measured."),
  lesson:section("A stiffer bridge or a shorter span?",
    t("A bridge can pass a stress check and still move the image out of register. Measure the head relative to the chart. A probe fixed to a moving end support would miss the part of the error shared by that support."),
    t("For a slender, simply supported beam with a central transverse point load, the small-deflection bending solution gives the center sag relative to the support chord. If both supports settle by s, that contribution adds directly.","\\delta_{\\rm center}=s+\\frac{F L^3}{48 E I}"),
    t("A deeper section reduces bending without correcting settlement. Before comparing a vertical result with a horizontal registration limit, measure how optical geometry couples the two directions.")),
  worked:example("Shorten the unsupported length",
    "A centered sensor causes 50 μm of bending sag and both supports settle 8 μm. The span is reduced to 80% with the same load, section, material and equal settlement. Find the new sag relative to the bed.",
    [t("Use the cubic span ratio only on the bending term.","\\delta=8+50(0.8)^3=33.6\\ \\mu{\\rm m}"),
     t("The support chord still moves by 8 μm.")],
    "An infinitely stiff member would leave those 8 μm unchanged."),
  calculation:numerical(
    "A 600 mm simply supported scanner beam carries a centered 24 N transverse point load. Use E = 70,000 N/mm², I = 60,000 mm⁴ and linear bending theory. Both supports settle 7 μm downward relative to the bed. Find total downward center motion relative to the bed. Ignore weight and shear deformation.",
    "Center motion","μm",32.714285714285715,0.01,"Evaluate bending in millimeters first. Add the motion of the support chord.",
    [t("The supports settle equally. Their common motion contributes no curvature.","\\delta_b=\\frac{24(600)^3}{48(70000)(60000)}=0.025714\\ {\\rm mm}"),
     t("Bending contributes 25.714 μm. The bed reference sees 32.714 μm in total.")],
    "In a chord-mounted indicator the reading would fall to 25.714 μm.",
    [[25.714285714,"That is the deflection relative to the moving support chord."]]),
  judgment:decide(
    "A brace doubles the bridge moment of inertia without changing the vertical loads or support compliance. A reviewer predicts the center displacement relative to the bed will halve. When would that prediction hold?",[
      ["When the common support displacement is zero.","Only the bending contribution scales with inverse section inertia."],
      ["Whenever both supports settle equally.","Equal settlement translates the chord and remains in the bed reading."],
      ["When the head is directly over the midpoint.","The midpoint still follows the support chord."],
    ],0,"Consider the limit of infinite section inertia.",
    [t("In a linear model the change is from s + δᵦ to s + δᵦ/2. Equating the latter to half the former leaves s = 0.")],
    "Check the probe reference before blaming a brace for an unexpected result."),
  response:[
    "A probe fixed to the base reads the motion of the point beneath its tip relative to that base. Take a vertical reading over each support and one at midspan. Subtract the mean of the two support readings from the middle reading to isolate the bridge’s midspan deflection relative to the support chord.",
    "Measure how the registered X coordinate changes when the bridge height changes by a known amount. Use that sensitivity to convert vertical motion to an image error. Adding vertical micrometers directly to the X budget assumes a coupling that the test has yet to establish.",
  ],
  record:"Separate support motion, beam curvature and optical sensitivity in the error budget. State which displacement the instrument actually reports.",
  diagram:drawing("Bridge and moving support chord",
    "A central 24 N load bends a 600 mm simply supported beam. Both end supports move down 7 micrometers relative to the bed. The dashed curve is exaggerated.",225,<>
    {rect(39,78,341,13)}{support(58,91)}{support(360,91,true)}
    {arrow(209,25,209,74)}{label(229,41,'24 N',red,'start')}
    {path('M58 97 Q209 168 360 97',2,motion,'none','7 4')}
    {path('M58 97H360',1,gray,'none','2 5')}{label(209,157,'Deflection enlarged',motion)}
    {span(58,360,187,132,'600 mm')}
    {path('M25 207H131 M287 207H394',1.6)}{label(207,212,'Bed reference')}
  </>)
} satisfies Study
