import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,paper,motion,ink,wash,gray,circle,rect,arrow,span,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Separate free differential expansion from thermal stress in a restrained member.",
  reading:shigley("3–17",140,141,"Compare the conditions for free strain and for stress caused by a blocked displacement. Specify the constraint before using a thermal formula."),
  lesson:section("Will the scale and the frame grow together?",
    t("Put the zero marks on one common pin. The far end of an aluminum rail can move past a steel scale as both parts warm. A temperature sensor at the lamp alone cannot establish either average temperature change."),
    t("For uniform but possibly different rises, let L be the common initial length and let the positive axis run from the pin to the free ends. The signed rail lead over the scale is","\\Delta x=L(\\alpha_r\\Delta T_r-\\alpha_s\\Delta T_s)"),
    t("This is a free-expansion model. Fixing both ends changes the force path. Check axial stiffness, temperature distribution and the compliance of the mounts before carrying the result into the drawing.")),
  worked:example("Two different temperatures, one end position",
    "Over an initial 500 mm length a rail has α = 24 μm/(m·K) and warms by 3 K. A scale has α = 12 μm/(m·K). What uniform scale temperature rise would give equal growth? Assume free ends.",
    [t("Equal initial lengths let you set the free strains equal.","\\Delta T_s=\\frac{24}{12}(3)=6\\ {\\rm K}"),
     t("Each part grows 36 μm. A zero difference at the ends does not establish equal temperatures.")],
    "Nonuniform heating can move intermediate marks even with matching end positions."),
  calculation:numerical(
    "A rail and a scale are pinned together at the left end and free at the right. Both start at 600 mm. The rail warms uniformly by 4 K with α = 23 μm/(m·K). The scale warms by 3 K with α = 11 μm/(m·K). Find rail motion minus scale motion at the right end, positive to the right.",
    "Relative shift","μm",35.4,0.01,"Use each part’s own temperature rise and a common length in meters.",
    [t("The rail moves 0.6 × 23 × 4 = 55.2 μm. The scale moves 0.6 × 11 × 3 = 19.8 μm.","\\Delta x=55.2-19.8=35.4\\ \\mu{\\rm m}"),
     t("The rail mark is now farther from the pin than the matching scale mark.")],
    "The difference is smaller than the rail motion because both extend.",
    [[28.8,"You used 4 K for both parts. The scale warms by only 3 K."]]),
  judgment:decide(
    "Both right ends are now tied to a rigid crosspiece that keeps them together while permitting common translation. What changes first in the model?",[
      ["The two thermal expansion coefficients become equal.","The connection changes forces and actual strains, not thermal material properties."],
      ["The two axial displacements must be compatible, and an internal force can develop.","The connection opposes the free displacement mismatch."],
      ["Both right ends must remain stationary.","The crosspiece can move as a unit."],
    ],1,"Distinguish keeping two ends together from fixing them to the bed.",
    [t("Use compatibility at the crosspiece and equilibrium of its axial forces. The common displacement depends on the axial stiffnesses as well as the free elongations.")],
    "A free mismatch is a useful input to a restraint model, not its final displacement."),
  response:[
    "My fixed attachment sets the axial position of the scale at the calibration origin. The far attachment locates it laterally while allowing motion along the scale. Mark the direction of that motion on the drawing. A fastener that bottoms against its slot can turn a sliding attachment into a second fixed point.",
    "Measure temperature on both the scale and the supporting frame near the origin, midspan and far end during a scan. A single room thermometer misses a local warm region. If the sliding end sticks, the expansion can load the scale. A free-expansion calculation would miss that load.",
  ],
  record:"Identify the common datum and the allowed directions of motion at each scale attachment. Specify where temperatures must be sampled.",
  diagram:drawing("Free ends at a common datum",
    "Rail and scale have the same original 600 mm length and a common left datum. Their right ends are free. The rail warms by 4 K, the scale by 3 K.",202,<>
    {path('M58 44V188 M352 44V188',1,gray,'none','5 4')}
    {span(58,352,35,57,'600 mm initially')}
    {rect(58,63,294,36)}{rect(58,126,294,32,paper)}
    {rect(44,61,22,101,wash,ink,3)}{circle(55,80,6)}{circle(55,142,6)}
    {label(191,86,'Rail   ΔT = 4 K')}{label(191,147,'Scale  ΔT = 3 K')}
    {arrow(355,80,401,80,motion)}{arrow(355,142,401,142,motion)}
    {label(58,193,'Datum',gray)}{label(337,193,'Free ends',gray)}
  </>)
} satisfies Study
