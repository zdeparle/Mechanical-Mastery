/** Cues for the written lesson. Each question names the independent settings
 * it invites the reader to explore. Other changes are welcome experiments,
 * but their readings can answer a different question. Numbers here are givens.
 * Each key is a lesson ID and one-based section, never an assessment key. */
type Question = { vary: string[]; given?: string; finish?: string }
const ask = (keys: string, given?: string, finish?: string): Question => ({
  vary: keys.split(' ').filter(Boolean),
  given,
  finish,
})

export const questions: Record<string, Question> = {
  '01-01#1': ask(
    'sensor',
    'Start at zero. The carton rides with the belt without slipping.',
    'Read the tape when the three seconds are up.',
  ),
  '01-01#6': ask(
    'sensor',
    'Each raw count represents 1 mm of belt travel.',
    'Read the encoder after both seconds have elapsed.',
  ),
  '01-02#1': ask('angle', 'Measure the heading counterclockwise from east.'),
  '01-02#5': ask(
    'angle',
    'The belt moves at 1.20 m/s for 2 s. East and north are positive.',
    'The requested offsets are for the full two seconds.',
  ),
  '01-03#1': ask(
    '',
    'Start at zero. One counter gives position and the other adds up travel in either direction.',
  ),
  '01-03#5': ask(
    '',
    'The tray starts at zero and travels outward at 1 m/s. Take outward as positive.',
    'Read the counters at 6 s. The example pauses where the tray reverses.',
  ),
  '01-04#1': ask('release sensor'),
  '01-04#4': ask(
    'release sensor',
    'Drop the parcel from rest through 1.22625 m. Use g = 9.81 m/s² and neglect air resistance.',
  ),
  '01-04#6': ask(
    'release sensor',
    'The drop is 0.30625 m. The tray turns at 3 s, then returns at 0.50 m/s past the chute at 2.75 m.',
  ),
  '02-01#1': ask('origin'),
  '02-01#4': ask('window', 'Keep the shifted tape in place. Both readings use the same zero.'),
  '02-02#1': ask(
    'interval',
    'The shutter opens at 1 s. Velocity rises uniformly from rest to 0.80 m/s over that second and holds for the next.',
    'Move playback to 100% to put the shutter at the 1 s join. Then vary the spacing between frames.',
  ),
  '02-02#5': ask(
    'shutter interval',
    'Velocity falls uniformly from 0.80 m/s at 2 s to rest at 4 s. Start with 200 ms on either side of the click.',
    'Move playback to 100% to reach the selected shutter time. The 75% setting places the click at 3 s.',
  ),
  '02-03#1': ask('', 'Velocity below the axis means travel back toward the starting end.'),
  '02-03#4': ask(
    '',
    'Start at zero. At one-second intervals the velocities are 0, 0.80, 0.80, −0.40 and 0 m/s. Join successive values with straight lines.',
    'Integrate to 4 s to include the last negative area.',
  ),
  '02-04#1': ask(
    'v1 v2 v3',
    'Use four straight ramps of equal duration. Speed cannot exceed 0.70 m/s and acceleration magnitude cannot exceed 0.70 m/s².',
  ),
  '02-04#4': ask(
    'v1 v3',
    'The target is 2.000 m in 4 s. The middle marker stays at 0.70 m/s. Limit speed to 0.70 m/s and acceleration magnitude to 0.70 m/s².',
  ),
  '02-04#6': ask(
    'v1 v2 v3',
    'Start and finish at rest. Keep the speed and acceleration caps at 0.70 m/s and 0.70 m/s².',
  ),
  '03-01#1': ask(
    'boundary',
    'The instrument moves with the sled. Only the sled touches the floor.',
    'Let the cable reach its full pull before tracing the force through the mount.',
  ),
  '03-01#4': ask(
    'boundary',
    'The cable pulls at 30 N, 30° above horizontal. Floor drag is 8 N.',
    'The cable is still taking up load. Use the full 30 N pull to calculate the force on the instrument.',
  ),
  '03-02#1': ask('mass record', 'A constant brake opposes motion until rest and then releases.'),
  '03-02#4': ask(
    'mass record',
    'The initial speed is 2 m/s. Take the initial direction of motion as positive.',
  ),
  '03-03#1': ask(
    'stroke',
    'Stop a 12 kg sled entering at 2 m/s. The brake does all the stopping work. Compare strokes of 0.80 and 1.60 m.',
  ),
  '03-03#4': ask('', 'The sled mass is 12 kg. Use the energy still in the sled, in joules.'),
  '03-04#1': ask(
    'profile',
    'Use the magnitude of the braking force. Every pulse must remove the same momentum.',
  ),
  '03-04#3': ask('profile', 'The sled has a mass of 12 kg and enters at 2 m/s.'),
  '03-04#5': ask(
    'profile',
    'Keep the 12 kg sled, 2 m/s approach speed and 0.40 s stopping time. Change the force history.',
  ),
  '04-01#1': ask(
    'angle',
    'Measure angles from a horizontal handle. Keep the force magnitude and handle length fixed.',
  ),
  '04-01#5': ask(
    'angle',
    'The handle extends 0.30 m to the right. Apply 100 N and take counterclockwise as positive.',
    'Use the full 100 N pull.',
  ),
  '04-02#1': ask(
    'position',
    'A pin anchors the left end at 0 m. A roller supports the track at 4 m. Neglect track weight.',
    'The control selects the final lamp position. Check the pin force when the lamp reaches that mark.',
  ),
  '04-02#4': ask(
    '',
    'A 600 N lamp hangs from a weightless track. The pin is at 0 m and the roller at 4 m.',
    'The example pauses over the roller. Read at the end for the reactions at 5 m.',
  ),
  '04-03#1': ask(
    'height',
    'Take a symmetric pin-jointed triangle under a fixed downward load at the apex.',
    'The load is still rising. Compare the two roofs under the full 600 N load.',
  ),
  '04-03#5': ask(
    'height',
    'The feet are 4 m apart. A 600 N load acts vertically at the centered apex.',
    'Compare the tie force at full load.',
  ),
  '04-04#1': ask(
    'push prediction',
    'The base weighs 200 N. A 600 N lamp sits 3 m from the left foot on a 4 m span. Push right at 2 m height with static friction coefficient 0.40.',
  ),
  '04-04#4': ask(
    'position push prediction',
    'Keep the 200 N centered base weight, 600 N lamp, 4 m span, 2 m push height and static friction coefficient 0.40.',
  ),
  '04-04#6': ask(
    'position push prediction',
    'Keep the 600 N lamp, 200 N centered base and 2 m push height. The feet are 4 m apart.',
  ),
  '05-01#1': ask(
    'area gauge',
    'Compare two uniform coupons under centered tension.',
    'Wait until both coupons have the same force and extension before comparing the two cross sections.',
  ),
  '05-01#4': ask(
    'gauge',
    'Use engineering strain based on the original mark spacing.',
    'Read the strain when the full extension has been applied.',
  ),
  '05-02#1': ask('peak', 'The model unloads along the elastic slope. It has a tensile yield plateau.'),
  '05-02#4': ask(
    '',
    'The gauge starts at 100 mm. The moving mark lines up with a fixed line on the scale before loading. Peak strain is 0.25%, the plateau stress is 250 MPa and the elastic modulus is 200 GPa.',
    'Continue until the applied stress returns to zero.',
  ),
  '05-03#1': ask(
    'load',
    'Both ties are 500 mm long. A has 80 mm² at 200 GPa. B has 160 mm² at 70 GPa and starts with 0.05 mm slack.',
  ),
  '05-03#3': ask(
    'load',
    'A has 80 mm² of area, 500 mm of length and a modulus of 200 GPa. B engages after 0.05 mm of plate travel.',
  ),
  '05-04#1': ask('outer bore', 'Compare concentric circular shafts of equal length, material and area.'),
  '05-04#4': ask('bore', 'The original shaft was solid and 20 mm across. Keep the same length and material.'),
  '06-01#1': ask('cut', 'The wheel applies one downward force and no couple. Use a cut just to either side.'),
  '06-01#5': ask('cut', 'The supports are 1 m apart. A single 100 N load acts 0.85 m from the left pin.'),
  '06-02#1': ask('flange', 'The flange sits on top of the stem. Widen it equally on both sides.'),
  '06-02#5': ask(
    'web',
    'The stem rises 50 mm from the foot to the underside of a 40 mm wide, 5 mm thick flange.',
  ),
  '06-03#1': ask(
    'position magnification flip',
    'Move one camera along the same level span. The supports stay put.',
  ),
  '06-03#3': ask('edge flip magnification', 'Reset the equipment between takes with the camera removed.'),
  '06-03#7': ask(
    'edge flip magnification',
    'The section is 40 mm by 10 mm. Keep the load, supports and camera position unchanged.',
    'The carriage has yet to reach the center. Measure the drop with the lens at 0.50 m.',
  ),
  '06-03#10': ask(
    'height',
    'Treat the camera as a 100 N point load midway between supports 1 m apart. Use E = 200 GPa and a 0.50 mm limit.',
  ),
  '06-04#1': ask(
    'height',
    'A pin at each end leaves the 40 mm by 10 mm steel bar free to bow in either plane.',
  ),
  '06-04#5': ask('ends', 'Use an ideal 2 m steel mast with E = 200 GPa and a 20 mm square section.'),
  '07-01#1': ask(
    'radius',
    'The belt stays in mesh. Assume the motor can supply the torque needed to follow its command.',
    'Run the motor for the entire 0.25 s command. Give both pulleys the same rotation before comparing travel.',
  ),
  '07-01#3': ask(
    '',
    'Use a 10 mm pitch radius. The speed ramp is linear.',
    'Use the whole quarter-second ramp.',
  ),
  '07-02#1': ask(
    'radius',
    'Start from rest. A 20 ms pulse delivers 0.08 N·m against 0.02 N·m of drag. The rotor inertia is 20 kg·mm² and the head mass is 0.20 kg.',
    'Compare speeds at the end of equal pulses. The example begins at rest.',
  ),
  '07-02#3': ask(
    'radius',
    'Count only the inertia reflected by the head. Use pitch radius and neglect belt slip.',
  ),
  '07-03#1': ask('mass amplitude trace', 'The echoes come from one underdamped mode excited by the turn.'),
  '07-03#4': ask(
    'stiffness damping trace',
    'Assume light damping for the first estimate. The fit uses the entire simulated release.',
  ),
  '07-04#1': ask('profile delay', 'Compare the signs of two responses of the same lightly damped mode.'),
  '07-04#3': ask(
    'profile delay',
    'Use the damped frequency of the free release. The separate drive runs at 82 Hz.',
  ),
  '07-04#6': ask(
    'delay',
    'Keep the damping-compensated split, stiffness of 80 kN/m and damping ratio of 0.02. Test the 2 N periodic drive at 82 Hz.',
  ),
  '08-01#1': ask(
    'idler',
    'An 18-tooth input turns at +1,200 rpm. The output has 54 teeth. All meshes are external.',
  ),
  '08-01#4': ask(
    'efficiency',
    'The 18-tooth driver receives 4 N·m. One idler transmits power to the 54-tooth output.',
    'The input torque is still rising. Compare the two output readings at the full 4 N·m input.',
  ),
  '08-02#1': ask(
    'factor scatter',
    'Use identical bolt geometry and elastic stiffness. Assume less friction gives a lower nut factor.',
    'Compare elongations at the same tightening torque. Bring both bolts to 24 N·m.',
  ),
  '08-02#4': ask(
    'factor scatter',
    'The interval applies to K. Keep the diameter and tightening torque fixed.',
    'The wrench has yet to reach 24 N·m. Evaluate the preload limits at that torque.',
  ),
  '08-03#1': ask(
    'load',
    'Preload is 12 kN. While the faces touch, the bolt takes 25% of each additional unit of pull.',
  ),
  '08-03#4': ask('load', 'Begin from 12 kN of clamp at zero external pull.'),
  '08-04#1': ask(
    'torque',
    'Cycle the external load from 1 to 11 kN. The bolt takes 20% of extra pull while the faces remain in contact.',
  ),
  '08-04#3': ask(
    '',
    'Use the cycle minimum and maximum, even when the display pauses halfway through the pull.',
  ),
  '08-04#5': ask(
    'torque',
    'Use a 10 mm bolt, 58 mm² tensile area, K = 0.20 ±20% and a 1 to 11 kN pull. The bolt takes 20% of each extra load before separation. Add stress amplitude / 100 MPa to mean stress / 800 MPa.',
  ),
  '09-01#1': ask(
    'valve',
    'Consider whether gas has to enter or leave. Assume no reaction or phase change.',
    'Follow the piston until the gas occupies twice its initial volume. Check the temperature and pressure at that point.',
  ),
  '09-01#4': ask(
    '',
    'Use 0.050 mol at 300 K and R = 8.31446 J/(mol·K).',
    'Read the pressure at the end of the stroke.',
  ),
  '09-02#1': ask(
    'process',
    'Begin from the same ideal-gas state. Compare isothermal, constant-pressure and reversible adiabatic expansions.',
    'Allow each path to cover the full change in volume before comparing the areas under the curves.',
  ),
  '09-02#3': ask(
    '',
    'Assume a slow expansion from 1.20 to 2.40 L. Count work by the gas as positive.',
    'Read the work after the full expansion.',
  ),
  '09-03#1': ask(
    'order',
    'Follow a sealed gas. The only work crosses the moving piston face.',
    'Complete both steps so the two routes finish at the same pressure and volume.',
  ),
  '09-03#3': ask(
    '',
    'Neglect changes in bulk kinetic and gravitational energy.',
    'Include both legs when comparing totals.',
  ),
  '09-04#1': ask(
    'hot cold ratio',
    'The constant-volume legs move no piston. Follow work around one entire cycle.',
    'Trace all four legs back to the starting state before using the enclosed area to determine net work.',
  ),
  '09-04#3': ask('', 'Take the two quoted work values as magnitudes. The cycle has no heat recovery.'),
  '10-01#1': ask(
    'cover',
    'The gauge reads pressure at the tank bottom relative to the outside air.',
    'The water has yet to reach the specified depth. Compare both gauge readings with 2 m of water in the tank.',
  ),
  '10-01#4': ask('', 'The added 10 kPa is relative to atmosphere. Use ρ = 1,000 kg/m³ and g = 9.81 m/s².'),
  '10-02#1': ask(
    'boreA boreB',
    'The hoses have circular bores of 8 and 16 mm. Each carries 6 L/min.',
    'Let the flow reach 6 L/min in each hose. With the pump off both speeds are zero, whatever the bores.',
  ),
  '10-02#4': ask(
    'share',
    'Hose A has an 8 mm bore and hose B a 16 mm bore. This manifold meters each branch independently.',
    'Use 12 L/min total. At zero flow every split gives zero speed in both hoses.',
  ),
  '10-03#1': ask(
    'flow',
    'The two large tanks are vented. Include the losses along the pipe and through the fittings.',
  ),
  '10-03#4': ask(
    '',
    'Use a 2 m lift and a 6 m pipe of 12 mm bore. Take V ≈ 1.768 m/s, Darcy f ≈ 0.02812, total K = 3 and g = 9.81 m/s².',
    'The pipe losses depend on speed. Use the specified flow of 12 L/min before adding the head terms.',
  ),
  '10-04#1': ask(
    'bypass',
    'The pump serves two coolers in parallel. The bypass rejoins the return without passing through either cooler.',
    'Use the full speed setting for both bypass conditions. A different pump speed changes the flow through each cooler.',
  ),
  '10-04#3': ask(
    '',
    'Each branch loses head in proportion to flow squared. Use resistance coefficients 0.12 and 0.27 m/(L/min)² for A and B respectively.',
  ),
  '11-01#1': ask(
    'thickness k',
    'The source keeps supplying heat through one pad and one imperfect contact.',
    'The heat input is still below 20 W. Compare the temperature rises with both pads carrying the full heat rate.',
  ),
  '11-01#5': ask(
    'contact',
    'Use a sink at 35 °C and a 2 mm pad of conductivity 0.80 W/(m·K) over 100 cm². Assume steady conduction.',
    'Read the source temperature at the full 20 W.',
  ),
  '11-02#1': ask(
    'fins efficiency',
    'Compare a patch at the fin tip with an equal patch near the base under the same airflow.',
    'Compare the fin arrangements at the same heat input of 20 W.',
  ),
  '11-02#5': ask('h', 'The exposed base has 200 cm² of area and the fins have efficiency 0.80.'),
  '11-03#1': ask(
    'surface',
    'Begin with the case and surrounding walls at 25 °C. Treat the large enclosure as black.',
  ),
  '11-03#5': ask(
    'surroundings emissivity',
    'Keep the case at 80 °C. Read net outward power as positive.',
    'Use the end of the sweep for an 80 °C case.',
  ),
  '11-04#1': ask(
    'duration',
    'Use 60 J/K of heat capacity and convection only. Extend the record to 120 s to inspect the second minute.',
  ),
  '11-04#5': ask(
    'h trace',
    'The 60 s test starts at 80 °C in air at 20 °C. Use 60 J/K of heat capacity and 0.050 m² of effective area, with no input or radiation.',
  ),
  '12-01#1': ask(
    'temperature',
    'Both parts warm by the same number of degrees. Neither part restrains the other.',
  ),
  '12-01#3': ask(
    '',
    'At 20 °C the slot is 40.00 ± 0.02 mm and the tongue is 39.95 ± 0.08 mm. Allow independent variation of both sizes.',
  ),
  '12-02#1': ask(
    'reading bias uncertainty',
    'Separate the actual gap on one slide from the range across all permitted part combinations.',
  ),
  '12-02#4': ask('', 'Bias means indication minus true gap. The minimum permitted clearance is 0.10 mm.'),
  '12-03#1': ask(
    'cad',
    'Keep the guides and the finished pocket size fixed.',
    'Let the assumed shrinkage reach 0.50% before comparing the tightest fit and thinnest wall.',
  ),
  '12-03#3': ask(
    '',
    'Take all widths as finished dimensions. The pocket is centered.',
    'The part has not reached its specified shrinkage. Use the narrowest finished width of 39.6205 mm.',
  ),
  '12-03#5': ask(
    'bead',
    'The narrowest body is 39.6205 mm across a centered 36.20 mm pocket. Available pitches increase in 0.01 mm steps.',
    'Check all four paths after the full 0.50% shrinkage. A pitch that fits earlier may be too wide for the finished wall.',
  ),
  '12-04#1': ask(
    'hot',
    'At 20 °C the gap is positive. Compare a freely expanding slot and tongue at the same temperature.',
  ),
  '12-04#3': ask(
    'hot',
    'One millimeter equals 1,000 micrometers. The observation and the prediction refer to the same starting gap.',
  ),
}

export function questionFor(id: string, section: number) {
  return questions[id + '#' + section]
}

/** Only conditions explicitly requested in the question. Never enter a value
 * the learner was asked to find. The depicted setup remains independently available. */
export interface RequestedRun {
  label: string
  set: Record<string, number>
}
const set = (label: string, values: Record<string, number>): RequestedRun => ({ label, set: values })
export const requestedRuns: Record<string, RequestedRun[]> = {
  '01-02#5': [set('Turn to 150°', { angle: 150 })],
  '02-01#4': [set('Read the middle half', { window: 2 })],
  '02-02#5': [set('Click at 75%', { shutter: 75 })],
  '03-01#1': [set('Isolate the instrument', { boundary: 1 })],
  '03-01#4': [set('Isolate the instrument', { boundary: 1 })],
  '03-02#4': [set('Load 24 kg', { mass: 24 })],
  '03-03#1': [set('Compare a 0.80 m stroke', { stroke: 0.8 })],
  '03-04#3': [set('Try the triangle', { profile: 1 })],
  '04-03#5': [set('Lower the apex to 0.50 m', { height: 0.5 })],
  '04-04#4': [set('Move the lamp to 4 m', { position: 4 })],
  '05-01#4': [set('Use a 200 mm gauge', { gauge: 200 })],
  '06-02#5': [set('Widen the stem to 8 mm', { web: 8 })],
  '06-04#5': [set('Fix the base and free the tip', { ends: 1 })],
  '07-02#1': [5, 10, 20].map((radius) => set('Try ' + radius + ' mm', { radius })),
  '07-02#3': [set('Compare a 20 mm pulley', { radius: 20 })],
  '08-01#1': [set('Insert the idler', { idler: 1 })],
  '08-01#4': [set('Use 96% per mesh', { efficiency: 0.96 })],
  '08-02#4': [set('Allow a 20% spread in K', { factor: 0.2, scatter: 20 })],
  '08-03#1': [set('Match the 12 kN preload', { load: 12 })],
  '11-01#5': [set('Reseat at 0.10 K/W', { contact: 0.1 })],
  '11-03#5': [
    set('100 °C wall with ε = 0.30', { surroundings: 100, emissivity: 0.3 }),
    set('100 °C wall with ε = 0.90', { surroundings: 100, emissivity: 0.9 }),
  ],
  '11-04#1': [set('Extend to 120 s', { duration: 120 })],
}
