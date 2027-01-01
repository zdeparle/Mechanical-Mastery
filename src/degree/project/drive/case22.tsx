import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,motion,wash,red,circle,arrow,label} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Translate a fixed bending moment into the stress history of a rotating material point.",
  reading:shigley("7–4",380,382,"Separate alternating and mean bending terms. Follow a particular surface fiber instead of a position fixed to the frame."),
  lesson:section("Why a steady pulley pull can reverse the stress",
    t("Put a paint mark on the rotating shaft. The belt direction is fixed in the housing. After half a revolution a point that was on the tensile side of the bend reaches the compressive side."),
    t("For a round, smooth shaft in a constant transverse bending moment M, the surface bending stress varies sinusoidally with material angle θ measured from the tensile extreme. The section modulus is πd³/32.","\\sigma(\\theta)=\\frac{32 M}{\\pi d^3}\\cos\\theta"),
    t("One full turn gives one bending cycle. An eccentric optical target can also repeat once per turn. Compare phases with a shaft index and change the load to distinguish a geometric offset from elastic deflection.")),
  worked:example("Read the strain history",
    "At the point of greatest tensile bending a gauge records +180 με. A round shaft rotates under a constant bending moment fixed in the housing. Assume pure elastic bending and no axial load. What readings are expected one quarter and one half revolution later?",
    [t("The marked fiber rotates onto the neutral axis, then reaches the opposite extreme.","\\varepsilon(\\pi/2)=0,\\qquad \\varepsilon(\\pi)=-180\\ \\mu\\varepsilon"),
     t("Over a full rotation the mean is zero and the range is 360 με.")],
    "The range is twice the amplitude."),
  calculation:numerical(
    "A marked surface point on a smooth solid 12 mm diameter shaft makes complete turns in a constant 3.6 N·m bending moment fixed in the housing. Assume linear elastic pure bending, no axial load and no stress concentration. Find the normal stress amplitude at the mark.",
    "Stress amplitude","MPa",21.22065907891938,0.005,"Use 3,600 N·mm. The stress at the marked point reverses each half turn.",
    [t("The mean stress is zero. The bending stress at the extreme fiber is the amplitude.","\\sigma_a=\\frac{32(3600)}{\\pi(12)^3}=21.221\\ {\\rm MPa}"),
     t("The stress ranges from −21.221 to +21.221 MPa.")],
    "The amplitude is one half of the full stress range.",
    [[42.44131815783876,"That is the peak-to-peak range. The amplitude is half as large."]]),
  judgment:decide(
    "A free idler spins about a stationary axle. The resultant bending load on the axle is steady in the housing. What does an ideal strain gauge bonded to a fixed point on the axle measure from that load?",[
      ["A constant bending strain at that point.","The axle material does not move through the fixed bending plane."],
      ["A fully reversed cycle every idler turn.","The idler turns but the gauge stays on the same side of the axle."],
      ["Zero bending strain everywhere on the axle.","A stationary member can carry a bending moment."],
    ],0,"Name the part to which the gauge is bonded.",
    [t("Relative rotation between material and load is the key. A steady field gives a steady response at each fixed axle point, though gauge position determines its value.")],
    "Keep the idler and its axle separate on the kinematic drawing."),
  response:[
    "Mark a point on the rotating surface. Under a bending moment fixed in the housing frame, the point goes from maximum tension to maximum compression in half a turn. A complete turn gives one full cycle. For pure bending of constant magnitude the mean normal stress of that point is zero.",
    "A strain gauge bonded to the shaft follows the material. A stationary probe facing the most highly stressed side sees different material passing the same location. Record a once-per-turn index and check the signal phase against the known direction of the belt pull.",
  ],
  record:"Describe the stress cycle at the actual shaft surface. State whether the test measured a rotating fiber or a fixed spatial position.",
  diagram:drawing("The same fiber half a turn later",
    "Two cross-sections show a material point at the top then the bottom of a 12 mm rotating shaft. The neutral axis remains horizontal in the housing.",216,<>
    {circle(99,102,65,wash)}{circle(316,102,65,wash)}
    {axis(14,102,184,102)}{axis(231,102,401,102)}
    {circle(99,37,5.5,red,red)}{circle(316,167,5.5,red,red)}
    {label(99,22,'Mark',red)}{label(316,191,'Mark',red)}
    {arrow(169,60,243,60,motion)}{label(207,46,'180°',motion)}
    {label(99,87,'Ø12 mm')}{label(316,87,'Ø12 mm')}{label(99,192,'Initial')}
  </>)
} satisfies Study
