// These edits clarify the physical model or remove unrelated instructions.
// Limit each correction to the named family and the exact previous text.
// An older solution must still count as exposure to the same problem.
// A change to the actual task, values or evidence requires a new scenario.
type Change={previous:string,current:string}
const changes=new Map<string,Change>()

clarify('Cylindrical end mill approaching from above. The part allows local relief beyond the ends of the locating faces.',{
  '12-03-concept':'The cylindrical end mill approaches from above. Keep the marked straight locating faces unchanged. Extra stock surrounds each corner.',
})

function clarify(previous:string,updated:Record<string,string>){
  for(const [id,current] of Object.entries(updated)){
    if(changes.has(id))throw Error('Duplicate assessment note '+id)
    changes.set(id,{previous,current})
  }
}

export function printedNote(id:string,text:string):string {
  const edit=changes.get(id)
  return edit&&edit.previous===text ? edit.current : text
}

export function previousNote(id:string,text:string):string {
  const edit=changes.get(id)
  if(id==='09-02-diagnostic'&&edit&&text==='The sealed bulb holds a fixed amount of ideal gas. Each reading is taken at equilibrium.')return edit.previous
  return edit&&edit.current===text ? edit.previous : text
}

clarify('A single horizontal axis points right. Use seconds for time. Connect specified data with straight segments only when the question says so.',{
  '02-01-diagnostic':'Read both axis units as printed. Keep the time scale shown on the plot.',
  '02-01-exam':'The controller joins successive positions with straight segments. Each interval spans the full second between readings.',
})

clarify('For motion, positive velocity is rightward. Use straight segments between plotted vertices. Time increases to the right on all plots.',{
  '02-03-test2':'Start at rest. Velocity increases linearly to the positive cruise speed, stays there, then drops immediately to zero.',
})

clarify('Each exercise is an idealized design problem. Use the stated feasible range including its endpoints. Hold unspecified constraints fixed.',{
  '02-04-test1':'The stage travels in one direction, starting and ending at rest. Its speed varies linearly on both ramps.',
})

clarify('Use the shop floor as an inertial frame with right and up positive. Ignore air resistance. Only the contacts and drives named in the question act, in addition to gravity.',{
  '03-01-diagnostic':'Use the shop floor as an inertial frame. Only gravity and the stated contacts act.',
  '03-01-test2':'The strap is anchored to a separate frame, clear of the tray and balance. The instrument remains at rest. Report force in newtons.',
})

clarify('The sled weighs 100 N and the taut rope carries 40 N. Use a particle model on a smooth horizontal floor. No vertical acceleration or air drag. Arrows show direction only.',{
  '03-01-test1':'Particle model. Sled weight 100 N, rope tension 40 N. No vertical acceleration or drag. Draw force directions only.',
})

clarify('Use the shop floor as an inertial frame with right and up positive. Ignore air resistance. Only the contacts and drives named in the question act, in addition to gravity. Mass stays constant throughout each observation.',{
  '03-02-mixed':'The cart brakes on a straight, level track. The braking force is horizontal and the cart has no vertical acceleration. Mass is constant. Use the floor as an inertial frame.',
  '03-02-diagnostic':'The track is straight and level. Mass stays constant. Use the floor as an inertial frame.',
  '03-02-test1':'Use the floor frame, right positive. The mass and horizontal acceleration stay constant.',
  '03-02-test2':'Both crates remain in contact and translate together without rotating. The floor is level. Ignore drag and friction.',
})

clarify('Use the floor frame and count work that adds kinetic energy as positive. Neglect losses and rotating inertia unless specified.',{
  '03-03-test2':'The applied force rises linearly over the compression stroke. Neglect friction. Count work supplied to the spring as positive.',
})

clarify('One-dimensional motion, positive to the right. Use net horizontal force for a single body. For a stated isolated collision, neglect external horizontal impulse during contact.',{
  '03-04-diagnostic':'The cart moves along one straight, level track. Consider its total horizontal impulse.',
  '03-04-test2':'Right is positive. The mass stays fixed. Only the listed horizontal impulses act.',
})

clarify('Rigid planar parts. Counterclockwise moments and upward forces are positive. Ignore component weight unless stated.',{
  '04-02-test1':'The member extends to the applied load. Ignore its weight. Each level pad can push upward only.',
  '04-02-test2':'The span is horizontal and stationary. The roller rests on level ground. Ignore the weight of the span.',
  '04-02-exam':'At the first reading the load is over the pin. At the last it is over the roller, on level ground. Ignore beam weight and acceleration.',
})

clarify('Straight planar bars, frictionless pins, loads at joints only and negligible member weight unless a change is specified. Positive axial force denotes tension.',{
  '04-03-test1':'The pin is in equilibrium under just the applied load and two axial bar forces. Ignore member weight. Positive axial force denotes tension.',
  '04-03-test2':'The straight bars lie on distinct lines in one plane. Treat the joints as frictionless pins. Neglect bar weight.',
})

clarify('Uniform specimen under centered axial loading. Tension and extension are positive. Unless stated, use engineering stress and strain based on the original cross section and gauge length.',{
  '05-01-debug':'Take a snapshot during a centered tensile test on a coupon. Treat the cross section as uniform at each instant.',
  '05-01-mixed':'A centered axial load acts on a straight, uniform coupon. Assume it stays straight throughout the test.',
  '05-01-diagnostic':'Center both pulls. Use the original cross sections.',
})

clarify('Uniform specimen under centered axial loading. Tension and extension are positive. Unless stated, use engineering stress and strain based on the original cross section and gauge length. Assume a linear initial elastic region and unloading at the initial modulus. Ignore time-dependent strain.',{
  '05-02-diagnostic':'Compare fixed gauge marks on the same specimen. Ignore temperature changes and delayed recovery.',
  '05-02-test2':'Use the engineering stress and strain readings. The material has a distinct yield point. No proof-stress offset applies.',
})

clarify('Small-strain linear elastic bars with uniform sections and centered axial loads. Ignore self-weight, joint compliance and thermal changes unless stated. Positive force extends a bar.',{
  '05-03-test1':'The displacement gauge may have a constant zero offset. Both readings lie on one linear elastic branch. Ignore fixture compliance.',
})

clarify('Uniform solid circular shaft under pure elastic torque. Saint-Venant torsion away from load introduction. Ignore keyways, shoulders and warping restraint. Use magnitudes unless a direction is specified.',{
  '05-04-test2':'The stated sizes are diameters. Both solid circular shafts remain in elastic torsion. Report replacement stiffness divided by original stiffness.',
})

clarify('Planar static loading. Use x from the left. Positive shear is the sum of upward external forces to the left of the cut. Positive bending moment puts the lower fibers in tension. Ignore self-weight unless stated.',{
  '06-01-diagnostic':'Read from left to right. On the cut face of the left segment, positive internal shear points down.',
  '06-01-test1':'Read x to the right. Positive moment is sagging. Positive shear is the upward resultant to the left of the cut. No applied couples act on the segment.',
  '06-01-exam':'Read x to the right. Positive moment is sagging. Positive shear is the upward resultant to the left of the cut. Shear varies linearly between adjacent stations.',
})

clarify('Prismatic elastic member on a pin and roller. Small deflections, no self-weight, shear deformation or dynamic effects. Loads act vertically through the section center.',{
  '06-03-test1':'A pin and level roller support the ends of a uniform elastic beam. Only the central point load acts. Use small-deflection bending and neglect shear deformation.',
  '06-03-exam':'Compare peak bending stress and midspan deflection. The pin and roller stay at the beam ends. Only the vertical center load acts. Assume linear elastic bending and small deflections.',
})

clarify('Ideal straight, slender, prismatic elastic column under centered axial compression. The stated effective length factor K describes the specified buckling plane. Ignore imperfections and lateral loads unless explicitly testing the assumptions.',{
  '06-04-diagnostic':'The member starts straight. Apply compression through the centroid. Neglect lateral loads and material yielding.',
})

clarify('Rigid rotor about a fixed axle. Take counterclockwise as positive when viewed from the indicated front face. Angles in arc-length and torque relations are in radians. Include only the stated torques. The rotation axis is stationary in the floor frame.',{
  '07-02-diagnostic':'Measure both radii perpendicular to the same fixed axis. Keep the mass unchanged.',
  '07-02-test1':'Treat the added masses as points. Radii are perpendicular distances from the same fixed axle. Ignore fasteners.',
  '07-02-test2':'The torque readings come from the motor. Constant drag opposes it. No other torques act on the rigid rotor about its fixed axle.',
})

clarify('One translational mode with effective mass m and positive linear stiffness k. Small motions about static equilibrium. Use the undamped free response unless damping is specified.',{
  '07-03-test2':'Each support connects the moving part to a fixed frame. Use one undamped translational mode. Neglect support mass.',
})

clarify('One linear mode with viscous damping and damping ratio ζ. Free traces have no continuing drive. Forced response refers to displacement under a harmonic force of fixed amplitude after transients have decayed.',{
  '07-04-diagnostic':'Use one unforced linear mode. Any damping force is viscous. Measure displacement from equilibrium.',
  '07-04-test2':'Measure time in seconds from shutdown. The fitted exponential describes the amplitude envelope. There is no further forcing.',
})

clarify('Elastic axial loading with the empirical nut-factor model. Diameter means nominal thread diameter. Neglect seating losses unless specified. All sizes and loads describe a classroom fixture.',{
  '08-02-diagnostic':'The bolt remains linearly elastic. Measure extension from zero tension. Neglect settlement.',
})

clarify('One concentric elastic joint. C is the fraction of an added separating force taken by the bolt while the faces touch. Report tension and remaining compression as positive magnitudes. Ignore prying and any transverse load unless specified.',{
  '08-03-diagnostic':'One centered through-bolt clamps two plates in equilibrium. Ignore weight and service loads. Report the total interface force.',
  '08-04-test2':'Use the stated tensile area. While the joint is closed, the bolt takes fraction C of the applied pull. The interface can open and carries no tension. Ignore bending and prying.',
})

clarify('Use the stated uniaxial stress history. Tension is positive. Each exercise is a simplified fatigue comparison. Actual life depends on load sequence, local geometry, environment and material scatter.',{
  '08-04-test1':'Use the linear Goodman relation σₐ/Sₑ + σₘ/Sᵤ ≤ 1. All stresses are in MPa. Tension is positive.',
})

clarify('Identify what is inside the chosen boundary. Assume no leaks unless a flow path is specified. A stated equilibrium reading represents the whole sample.',{
  '09-01-test1':'The chambers start in mutual equilibrium. The connection adds negligible volume. No gas escapes and no external energy enters or leaves.',
  '09-01-test2':'The probes are accurate and respond immediately. The reported times use one clock.',
})

clarify('Ideal gas at uniform equilibrium in each recorded state. Use absolute pressure and temperature. Use R = 8.31446 J/(mol·K). Amount is fixed unless gas enters or leaves.',{
  '09-02-diagnostic':'The sealed bulb holds a fixed amount of ideal gas. Compare absolute pressures at equilibrium.',
})

clarify('Closed system. Heat Q into the system and work W done by the system are positive. Neglect changes in bulk kinetic and potential energy. Use absolute pressure for boundary work.',{
  '09-03-diagnostic':'Only heat and piston work cross the closed gas boundary. The opposing pressure is positive. Count heat into the gas and work by it as positive.',
  '09-03-test1':'Use a slow cycle with uniform absolute gas pressure. The piston provides the only work transfer. Work by the gas is positive.',
  '09-03-exam':'Count heat into the gas and work by it as positive. Neglect friction and changes in kinetic or potential energy of the gas and piston.',
})

clarify('Reservoir temperatures are uniform, constant and absolute. Engines complete whole cycles. Treat heat supplied, heat rejected and useful work as positive magnitudes unless a signed quantity is requested.',{
  '09-04-diagnostic':'Reservoir temperatures remain fixed. Neglect heat leakage and energy stored in any connecting strip.',
  '09-04-test1':'A cyclic heat engine exchanges heat with exactly two fixed-temperature reservoirs. Use net work delivered per cycle.',
  '09-04-test2':'The two reservoirs stay at their stated temperatures. There are no other heat transfers. Compare net work delivered per cycle.',
})

clarify('Liquids at rest. Water density is 1000 kg/m³ and g = 9.81 m/s². Gauge pressure is relative to the surrounding air. Ignore surface tension and gas density.',{
  '10-01-diagnostic':'Uniform liquid at rest. Gauge pressures share one reference. Ignore capillarity.',
})

clarify('Steady incompressible flow with no unlisted ports or storage. Speeds are cross-sectional means. Water density is 1000 kg/m³. Bore means inside diameter.',{
  '10-02-diagnostic':'Both sections carry one steady stream of incompressible liquid. Use mean speeds. There are no branches or leaks.',
})

clarify('Steady incompressible water flow. Use ρ = 1000 kg/m³, g = 9.81 m/s² and a kinetic energy correction factor of one. Compare pressure readings on the same gauge reference. Include only the stated pumps and losses.',{
  '10-03-diagnostic':'Steady incompressible flow, uniform section speeds and one pressure reference. No unlisted energy transfers occur.',
  '10-03-exam':'Both tap elevations and diameters are known. The water flow is steady and incompressible with uniform section speeds. Ignore unlisted transfers.',
})

clarify('Steady forward flow. Each stated curve uses head H in meters and Q in L/min. Coefficients apply only to this exercise. Ignore cavitation, pump speed drift and pressure-dependent valve motion.',{
  '10-04-diagnostic':'Compare steady forward flow at fixed pump speed. Ignore cavitation and valve motion.',
})

clarify('Steady heat flow, constant properties, one-dimensional paths, no side losses or internal generation in the layers. Contact values are total resistance in K/W unless noted.',{
  '11-01-diagnostic':'The plates have different fixed temperatures and perfect contact with the sheet. Steady conduction is through the thickness only. Ignore internal generation.',
})

clarify('Steady heat exchange between a surface and a well-mixed stream. Use the stated average coefficient h. Ignore radiation and alternate heat paths. Heat leaving the surface is positive.',{
  '11-02-test1':'The air temperature, exposed area and average h stay fixed across all readings. All measured power leaves by steady convection.',
})

clarify('A small opaque diffuse gray surface faces a much larger isothermal black enclosure. Use σ = 5.6704 × 10⁻⁸ W/(m²·K⁴). Neglect gas absorption. Positive heat rate leaves the surface.',{
  '11-03-exam':'Both small plates have equal area and the same positive gray emissivity. Each sees only its own isothermal black enclosure. Compare radiation alone.',
})

clarify('Clearance is the full opening minus the full mating size. A negative result means geometric interference before deformation. Each stated limit can occur together with either limit of its mate. Use straight, aligned parts at 20 °C unless specified.',{
  '12-01-diagnostic':'Use bore diameter minus pin diameter before any deformation. Both measurements are at one temperature.',
  '12-01-test1':'Either diameter limit can occur with either limit of the mating part. Use aligned, undeformed parts at one temperature.',
  '12-01-test2':'The parts remain centered and undeformed. Both reach the same temperature. The clearance trend stays linear up to first contact.',
})

clarify('The dimensions and process capabilities in this exercise describe a fictional shop. Use the stated limits for this job. A dimensional check alone does not qualify a material or process.',{
  '12-03-test1':'Measure the pocket offset from the part centerline in the width direction. The width and offset extremes can occur together.',
  '12-03-test2':'The rough and finished widths share a center plane. The variation is a hard limit on total width. Both finished faces are parallel.',
})

clarify('The data describe fictional verification and comparison exercises. Separate model predictions from the comparison records. Each stated error bound is a hard limit unless expressed as a standard uncertainty. A check applies only over the tested conditions.',{
  '12-04-diagnostic':'Use only the evidence stated for the comparison. The equipment and measurements are illustrative.',
  '12-04-test2':'Only grid spacing changes. Hold the model and solver settings fixed. Neglect iteration error and roundoff.',
})
