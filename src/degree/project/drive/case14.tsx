import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,inside,ink,wash,red,rect,arrow,label} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Combine bending and shear at the same material point for a ductile yield comparison.",
  reading:shigley("5–5",249,252,"Follow the distortion-energy criterion into plane stress. Distinguish the material yield strength from the equivalent stress created by the load."),
  lesson:section("Which stress belongs in the yield check?",
    t("The gear load bends the spindle as the drive twists it. A stress report that lists each maximum separately cannot show whether those maxima occur at the same point or time. Recover a simultaneous stress state."),
    t("At one point on a smooth free surface suppose only longitudinal normal stress σ and in-plane shear τ act. For an isotropic ductile material, the von Mises equivalent stress and the elastic factor against first yield are","\\sigma'=\\sqrt{\\sigma^2+3\\tau^2},\\qquad n_y=\\frac{S_y}{\\sigma'}"),
    t("The stress ratio gives the factor by which a load can grow only when all stress components scale together. A rotating shaft can experience a changing bending stress at a material point even under a steady transverse load. Check that history separately for fatigue.")),
  worked:example("How much shear can the bracket still carry?",
    "At a bracket point the allowable equivalent stress is 100 MPa. The uniaxial normal stress is 80 MPa and only an in-plane shear remains unknown. What is the greatest shear magnitude under this criterion?",
    [t("Set the equivalent stress equal to the allowable value and solve for the nonnegative shear magnitude.","|\\tau|=\\sqrt{\\frac{100^2-80^2}{3}}=34.64\\ {\\rm MPa}"),
     t("The shear allowance depends on the simultaneous normal stress.")],
    "If the normal stress reaches the full allowance, this model leaves no capacity for additional shear."),
  calculation:numerical(
    "At a smooth point on a ductile spindle the simultaneous stress components are σₓ = 70 MPa, σᵧ = 0 and τₓᵧ = 40 MPa. All out-of-plane stresses vanish. Under proportional static loading, what factor against first yield does von Mises theory predict for Sᵧ = 260 MPa?",
    "Yield factor","",2.6399000293474097,0.002,"Find one equivalent stress for this point. Square the shear before applying its coefficient.",
    [t("Use the simultaneous plane stress components in MPa.","\\sigma'=\\sqrt{70^2+3(40)^2}=\\sqrt{9700}\\ {\\rm MPa}"),
     t("The equivalent stress is 98.49 MPa. The load factor is 260/98.49 ≈ 2.640.")],
    "Both stresses scale by the same factor. At yield their combination reaches 260 MPa.",
    [[3.7142857142857144,"The bending stress alone misses the simultaneous shear."]]),
  judgment:decide(
    "The calculation uses the bending stress at shoulder A and the largest torsional stress at a different cut B. What must change before the team reports a local yield factor?",[
      ["Use the larger number for both stress components.","That invents a local stress state."],
      ["Average the two stresses over the component.","An average can hide a local limit."],
      ["Recover the concurrent components at each candidate point and check each state.","The failure criterion is applied to a local tensor at one instant."],
    ],2,"A stress tensor belongs to a point.",
    [t("Evaluate the stress states at both shoulders under the same load cases. Keep the smallest factor, along with its location, geometry and loading.")],
    "If peak values are deliberately combined as a bound, identify the assumptions that make it a bound."),
  response:[
    "My margin belongs to a particular surface point. I label it with the shaft section, diameter, heat treatment, load combination and yield strength used. At a surface point with bending stress σ and torsional shear τ, the plane-stress von Mises value is √(σ² + 3τ²). Both components must belong to that same point and instant.",
    "Compare yield strength with that equivalent stress for the stated load case. For life, track one material point through a revolution. A stationary transverse force can reverse its bending stress even though the maximum stress magnitude in a fixed view stays constant.",
  ],
  record:"Attach a stress state, material condition, load case and location to the reported margin. Explain why this does not finish the life calculation.",
  diagram:drawing("Plane stress at the spindle surface",
    "A square surface element is pulled outward on the x faces by 70 MPa. Equal positive complementary shear stresses of 40 MPa act on all four faces. No y normal stress acts.",244,<>
    {rect(149,70,122,112,wash)}
    {arrow(149,126,70,126)}{arrow(271,126,350,126)}
    {label(74,106,'70 MPa',red)}{label(347,106,'70 MPa',red)}
    {arrow(165,59,255,59,inside)}{arrow(138,86,138,165,inside)}
    {arrow(282,165,282,86,inside)}{arrow(255,193,165,193,inside)}
    {label(210,40,'40 MPa',inside)}{label(210,218,'40 MPa',inside)}
    {arrow(42,203,84,203,ink,false,1.25)}{arrow(42,203,42,161,ink,false,1.25)}
    {label(94,207,'x')}{label(40,149,'y')}
  </>)
} satisfies Study
