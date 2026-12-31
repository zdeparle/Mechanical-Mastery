import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,inside,ink,wash,arrow,span,label,hatch,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Estimate elastic modulus using a local extension and reject a contaminated displacement measurement.",
  reading:shigley("2–1",42,44,"Identify the gauge length used to calculate strain and the original area used for engineering stress. Compare those quantities with a machine crosshead reading."),
  lesson:section("Is the specimen soft or is the fixture moving?",
    t("The scanner team checks a simulated tie bar with a calibrated force reference. One displacement transducer reads the change in distance between two gauge marks. A second spans the grips as well. Which reading belongs in the material test?"),
    t("In a uniform uniaxial elastic region, the slope of stress against strain is the tensile modulus E. With original area A and gauge length L, use the change in force and local extension over the same interval.","E=\\frac{\\Delta F/A}{\\Delta\\ell/L}"),
    t("Grip seating and frame compliance add motion to the second transducer. Substituting that larger displacement would make the material appear softer. A stronger alloy may still have the same elastic slope.")),
  worked:example("Recover fixture compliance",
    "The local gauge length spans the entire modeled flexible bar. Under a force increment of 400 N it extends by 10 μm. The grips move apart by 14 μm in total. Assume both compliances are linear and in series. Find fixture stiffness.",
    [t("The fixture takes the remaining 4 μm at the same load increment.","k_f=\\frac{400}{0.004}=100\\,000\\ {\\rm N/mm}"),
     t("This is an assembly stiffness, so keep the fixture configuration with the result.")],
    "An infinitely rigid fixture would give equal displacement readings."),
  calculation:numerical(
    "An elastic dog-bone coupon has a uniform original cross section of 40 mm² over its 120 mm gauge length. As tensile load rises from 200 N to 1,000 N, local extension increases by 12 μm while grip separation increases by 18 μm. Use the local gauge data to find the tensile modulus in the linear range.",
    "Tensile modulus","GPa",200,0.01,"Divide the stress increment by the strain measured between the two marks.",
    [t("The stress increment is 800/40 = 20 MPa. The gauge strain increment is 0.012/120 = 0.0001.","E=\\frac{20\\ {\\rm MPa}}{0.0001}=200\\,000\\ {\\rm MPa}"),
     t("This is 200 GPa. The grip reading spans other deforming parts.")],
    "If all 18 μm were attributed to the gauge region, the inferred modulus would fall.",
    [[133.33333333333334,"The 18 μm reading includes fixture motion. Use the displacement between the gauge marks."]]),
  judgment:decide(
    "A replacement bar has the same dimensions and measured tensile modulus, but a higher yield strength. Both bars remain in their linear ranges at the calibration load. What change in extension does this evidence predict?",[
      ["A smaller extension inversely proportional to yield strength.","Yield strength sets a limit, not the elastic slope."],
      ["The same extension at the same load.","The axial stiffness EA/L is unchanged."],
      ["A larger extension because the new bar can carry more force.","The applied force is fixed in this comparison."],
    ],1,"Write the elastic stiffness in terms of material and geometry.",
    [t("The slope of the linear load-extension curve is fixed by the modulus, cross section and gauge length. A change in yield strength alone does not change that slope.")],
    "Compare both stiffness and onset of permanent deformation when a material changes."),
  response:[
    "I mark both ends of the gauge length directly on the specimen. A local extensometer reads motion between those marks. A crosshead encoder spans a longer path and can include the grips, frame and parts of the specimen outside the gauge length.",
    "At the same force, subtract local extension from crosshead travel. The difference measures motion outside the gauge length. A reference test is useful only when it includes the same fixtures and load path. A reference bar can stretch too, so subtract its own extension before assigning a compliance to the rig.",
  ],
  record:"Identify which distance the calibration transducer spans and whether the reference includes grip compliance.",
  diagram:drawing("Two ways to measure elongation",
    "Grips hold a dog-bone coupon in tension. The two marks are 120 mm apart on the straight, uniform gauge section. Local extension is 12 micrometers and grip separation changes by 18 micrometers.",213,<>
    {path('M64 72H102Q128 72 128 89H292Q292 72 318 72H356V136H318Q292 136 292 119H128Q128 136 102 136H64Z',1.7,ink,wash)}
    {hatch(51,64,40,80)}{hatch(329,64,40,80)}{path('M137 84V124 M283 84V124',2,inside)}
    {arrow(50,104,8,104)}{arrow(370,104,412,104)}
    {span(137,283,37,82,'120 mm')}{span(91,329,184,150,'Grips +18 μm')}
    {label(210,109,'Gauge +12 μm',inside)}
  </>)
} satisfies Study
