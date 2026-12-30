import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,axis,ink,wash,gray,red,circle,arrow,span,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Resolve the contact force on a spur gear before comparing bearing loads.",
  reading:shigley("13–14",710,712,"Read the tooth force as a contact normal with two components. Look for the component whose line passes through the shaft axis."),
  lesson:section("The gear load that does no work",
    t("The shaft must carry the whole tooth force. In the pitch plane of a frictionless spur mesh, draw a tangent at the pitch point. The normal force makes the operating pressure angle ϕ with that tangent."),
    t("Only the tangential component Wₜ has a moment about the gear axis. The radial component Wᵣ pushes the gears apart. With pitch diameter d and shaft torque T, the magnitudes are","W_t=\\frac{2T}{d},\\qquad W_r=W_t\\tan\\phi"),
    t("At fixed torque and pressure angle, reducing the pitch diameter increases both force components. If the pressure angle also changes, compare the separating loads explicitly. Extra bearing or housing space can erase a packaging advantage.")),
  worked:example("Compare equal torque at two radii",
    "At 1.2 N·m a pinion has a 20 mm pitch radius. Its replacement has a 30 mm pitch radius and the same pressure angle. How does the tangential force change?",
    [t("Use the pitch radii directly. Both torques are taken about their respective shaft axes.","W_{t,1}=\\frac{1.2}{0.020}=60\\ {\\rm N},\\quad W_{t,2}=40\\ {\\rm N}"),
     t("The tangential force falls by one third. The radial component falls in the same proportion.")],
    "The larger pinion may also change shaft spacing and speed ratio."),
  calculation:numerical(
    "A spur pinion on the scanner drive transmits 0.90 N·m at a pitch diameter of 50 mm. Its operating pressure angle is 20°. Neglect friction. What is the magnitude of the separating force on the pinion?",
    "Radial force","N",13.102928433583283,0.005,"Take a moment about the center to get the tangential component first.",
    [t("At a pitch radius of 0.025 m, the torque requires a tangential force of 36 N.","W_r=36\\tan(20^\\circ)=13.103\\ {\\rm N}"),
     t("The resultant tooth load is about 38.31 N. The bearing calculation uses the two directed components.")],
    "The radial force tends to zero as the pressure angle approaches zero.",
    [[36,"That component transmits torque. Project the normal force onto the radius."]]),
  judgment:decide(
    "A concept comparison fixes pinion torque and pitch diameter. The designer increases the operating pressure angle. What changes in this ideal spur mesh?",[
      ["Both force components stay fixed.","Only the moment-producing component is fixed by torque and radius."],
      ["The tangential load is fixed and the separating load grows.","The contact normal tilts away from the tangent at fixed tangential force."],
      ["The separating load falls because the teeth are stronger.","A tooth strength argument cannot set the force direction."],
    ],1,"Keep the moment about the shaft fixed.",
    [t("For an acute pressure angle, the tangent increases with the angle. The same torque can require a higher resultant load at the bearings.")],
    "State whether the packaging study used pitch diameter or tooth outside diameter."),
  response:[
    "On a spur gear, resolve the contact force at the pitch point. Draw the tangential component perpendicular to the radius and the separating component along the line of centers, away from the mating gear. Apply both at the gear plane on the shaft diagram.",
    "The radial force has zero moment about the shaft axis but bends the shaft and loads the bearings. The comparison now needs bearing reactions and mesh alignment for each concept. A ranking based on output torque alone leaves those differences out.",
  ],
  record:"Add the separating load to the bearing sketch. Explain whether it changes the concept ranking.",
  diagram:drawing("Pitch diagram of the spur pinion",
    "A schematic pitch circle has its pitch point at the right. The tooth force points up and toward the center at 20 degrees to the upward tangent. Its magnitude is unknown.",244,<>
    {circle(138,119,79,wash,gray,1.3)}{circle(138,119,25)}{axis(32,119,331,119)}{axis(138,26,138,214)}
    {path('M217 23V207',1,gray,'none','5 4')}
    {circle(217,119,3.6,ink)}{arrow(217,119,184.17,28.8)}
    {path('M217 66A53 53 0 0 0 198.9 69.2',1.25,red)}
    {path('M209 65L242 47H267',1,gray)}{label(274,52,'20°',red,'start')}
    {label(235,99,'Pitch point',gray,'start')}{label(138,124,'O')}
    {span(59,217,228,201,'Ø50 mm')}{label(312,176,'T = 0.90 N·m')}
  </>)
} satisfies Study
