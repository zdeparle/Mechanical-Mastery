import { readingFor } from './reading'
import type { ReadingRow } from './reading'
import type { Rig } from '../rigs/types'

export type Choice = '' | 'a' | 'b' | '?'
export type Check = { prompt: string; right: string; other: string; why: string }
export type Study = Check & {
  pair: [number, number]
  track: string
  setup: string
  follow: Check & { title: string }
}

// Keep the two source row numbers and the meaning of each choice stable.
// A new prediction or a different pair needs a new session edition.
export const studies: Record<string, Study> = {
  '01-01': {
    pair: [0, 2],
    track: 'display',
    setup:
      'The belt travels 0.6 m each second. Three seconds later the logger shows 1,800 m. Its counter advances once per millimeter.',
    prompt: 'When we convert the pulses to meters, what should change?',
    right: 'The displayed length, with the pulse count unchanged.',
    other: 'The pulse count and the displayed length together.',
    why: 'The tape gives 0.6 × 3 = 1.8 m. The same 1,800 pulses describe that distance in millimeters. Treating each pulse as one meter exaggerates travel by a factor of a thousand.',
    follow: {
      title: 'Read the millimeter display',
      prompt: 'If the next display reads 1,800 mm, is it still wrong?',
      right: 'No. That is the same 1.8 m.',
      other: 'Yes. The digits must change.',
      why: 'Read the number and its unit together. A change of label can be the entire correction when the digits already represent millimeters.',
    },
  },
  '01-02': {
    pair: [0, 1],
    track: 'vx',
    setup:
      'A tray moves at 1.2 m/s. Turn its conveyor from 30° north of east to due north without touching the speed dial.',
    prompt: 'What does the eastward velocity sensor report on the second pass?',
    right: 'Zero',
    other: '1.2 m/s',
    why: 'The eastward projection starts at 1.2 cos 30°, about 1.04 m/s. Due north the whole velocity lies along the north axis. The tray is still moving.',
    follow: {
      title: 'Turn past north',
      prompt:
        'Continue turning to 120° counterclockwise from east. Which way does the tray move along the east axis?',
      right: 'West, with a negative reading.',
      other: 'East, with a smaller positive reading.',
      why: 'The heading is now 30° west of north. The east component is 1.2 cos 120° = −0.60 m/s.',
    },
  },
  '01-03': {
    pair: [1, 3],
    track: 'distance',
    setup:
      'A tray travels out at 1 m/s for 2 s and then back at 0.5 m/s for 4 s. Two instruments start at zero.',
    prompt: 'At 6 s, which channel tells the controller that the tray is home?',
    right: 'The position channel.',
    other: 'The distance counter.',
    why: 'The tray covers 2 m in each direction. The position subtracts the return leg and reaches zero. The distance counter adds both legs and reaches 4 m.',
    follow: {
      title: 'Read a single position',
      prompt:
        'The position reads 1.50 m. Can you tell whether the tray is coming or going from that reading alone?',
      right: 'No. It crosses that mark twice.',
      other: 'Yes. A positive position means outward travel.',
      why: 'It passes 1.50 m at 1.5 s and again at 3 s. A velocity reading would separate the two visits.',
    },
  },
  '01-04': {
    pair: [1, 2],
    track: 'reading',
    setup:
      'A tray reaches the 3 m mark as the chute opens, then returns at 0.5 m/s. The package reaches tray height half a second later.',
    prompt: 'Which channel places the tray under a chute at the 2.75 m mark?',
    right: 'The signed position reading.',
    other: 'The counter that adds every centimeter traveled.',
    why: 'During the fall, the tray moves 0.25 m back toward zero. The counter adds 0.25 m to the outward leg. The signed reading subtracts it. The release time is the same in both trials.',
    follow: {
      title: 'Raise the chute',
      prompt:
        'A taller chute adds 0.10 s of flight time. To keep the same arrival instant, when should the gate open?',
      right: '0.10 s earlier.',
      other: '0.10 s later.',
      why: 'Arrival time is release time plus flight time. Moving release from 3.00 to 2.90 s preserves the 3.50 s arrival.',
    },
  },
  '02-01': {
    pair: [1, 2],
    track: 'average',
    setup:
      'A camera operator marks the same two frames a second time, adding 3 m to every coordinate. Both frames are still two seconds apart.',
    prompt: 'What happens to the average velocity between them?',
    right: 'It stays the same.',
    other: 'It increases by 1.5 m/s.',
    why: 'Subtract the two marks in each row. Both differences are 1.4 m. The additional 3 m cancels before we divide by the 2 s interval.',
    follow: {
      title: 'Shift just one mark',
      prompt: 'What if only the second mark were accidentally shifted by 3 m?',
      right: 'The computed velocity would rise by 1.5 m/s.',
      other: 'It would still be unchanged.',
      why: 'A common origin shift cancels. Mixing two different origins puts a spurious 3 m into the displacement.',
    },
  },
  '02-02': {
    pair: [0, 2],
    track: 'before',
    setup:
      'The lens accelerates up to the one-second mark and starts slowing immediately afterward. Estimate its velocity from pairs of camera frames.',
    prompt:
      'Shrink each side of the measurement window from 200 ms to 10 ms. What happens to the slopes either side of the mark?',
    right: 'Both move closer to the velocity at the mark.',
    other: 'They move farther apart as the peak comes into view.',
    why: 'The earlier estimate rises from 0.72 to 0.796 m/s. The later one rises from 0.76 to 0.798 m/s. Both approach 0.80 m/s from below.',
    follow: {
      title: 'At the speed change',
      prompt: 'Does agreement on the velocity require a single acceleration at the switch?',
      right: 'No. The two velocity ramps can have different slopes.',
      other: 'Yes. A continuous velocity fixes the acceleration.',
      why: 'Velocity rises into the switch and falls out of it. Its two one-sided rates of change have opposite signs.',
    },
  },
  '02-03': {
    pair: [0, 2],
    track: 'displacement',
    setup:
      'A lens speeds up, slows to rest halfway through a four-second take and repeats that motion in reverse.',
    prompt: 'Can the lens finish at its starting mark with a nonzero travel reading?',
    right: 'Yes. The return cancels displacement and adds travel.',
    other: 'No. Both readings must return to zero.',
    why: 'Each half adds 0.8 m to travel. The second half contributes −0.8 m of displacement. The final position is unchanged after 1.6 m of travel.',
    follow: {
      title: 'A lens back at its start',
      prompt: 'Can an engineer infer a stationary lens from zero average velocity?',
      right: 'No. A complete return trip also gives zero.',
      other: 'Yes. The motion must have been zero at every instant.',
      why: 'Average velocity uses the net change of position over four seconds. The halfway frame reveals motion the two endpoints conceal.',
    },
  },
  '02-04': {
    pair: [1, 2],
    track: 'capacity',
    setup:
      'A camera has 4 s to move 2.00 m from rest to rest. The controller joins three speed settings with straight lines at 1 s intervals. All three are set to 0.70 m/s. Acceleration is limited to 0.55 m/s².',
    prompt: 'If we raise the speed limit from 0.70 to 0.90 m/s, could a revised command reach the mark?',
    right: 'Yes. A different set of speeds can reach 2.00 m.',
    other: 'No. The outer ramps still cap travel at 1.80 m.',
    why: 'The first and last settings cannot exceed 0.55 m/s. The middle one can now reach 0.90 m/s. With 1 s between markers, the area under the fastest legal trace is (0.55 + 0.90 + 0.55) m/s × 1 s = 2.00 m.',
    follow: {
      title: 'Try the original command',
      prompt: 'Will the original command work if we just raise the speed limit?',
      right: 'No. It still accelerates too sharply and goes too far.',
      other: 'Yes. All three settings are under the higher limit.',
      why: 'The three unchanged settings give 2.10 m of travel. The first and last ramps demand 0.70 m/s². Compare the commanded stop with the farthest legal stop in the table.',
    },
  },
  '03-01': {
    pair: [2, 0],
    track: 'acceleration',
    setup:
      'A 2 kg instrument is fastened to a 10 kg sled moving to the right. The tow cable hangs loose and the floor exerts 8 N of resistance on the sled.',
    prompt: 'When you isolate the instrument, does its acceleration differ from that of the entire assembly?',
    right: 'No. The fastening keeps them moving together.',
    other: 'Yes. All 8 N now acts on the smaller mass.',
    why: 'The assembly slows at 8/12 m/s². The instrument shares that acceleration. Its horizontal force comes through the fastening and has magnitude 2 × 8/12 N, about 1.33 N.',
    follow: {
      title: 'The force on the sled',
      prompt: 'Which way does the instrument push on the sled as they slow down?',
      right: 'Right.',
      other: 'Left.',
      why: 'The sled pushes the instrument left. The opposite force acts to the right on the sled. These internal forces cancel in the balance for the whole assembly.',
    },
  },
  '03-02': {
    pair: [1, 2],
    track: 'x',
    setup:
      'A brake applies a constant opposing force of 36 N until the sled stops. Each run starts at 2 m/s and the recorder stops after 2 s.',
    prompt: 'What happens to stopping distance when we double the mass from 12 to 24 kg?',
    right: 'It doubles.',
    other: 'It stays fixed because the starting speeds agree.',
    why: 'At fixed speed the starting kinetic energy doubles. Every meter of braking removes the same 36 J. The heavier sled needs twice the distance and both runs finish within two seconds.',
    follow: {
      title: 'A recording that ends early',
      prompt:
        'If the heavier run were recorded for only one second, would the last position be its stopping distance?',
      right: 'No. The sled would still be moving.',
      other: 'Yes. A flat brake force stops it within one second.',
      why: 'The heavier sled slows at 1.5 m/s². After one second it still has 0.5 m/s left. The recorder can stop before the sled does.',
    },
  },
  '03-03': {
    pair: [0, 1],
    track: 'peak',
    setup:
      'A 12 kg sled enters a buffer at 2 m/s. A constant brake brings it to rest. There are no other losses.',
    prompt: 'If we give the brake twice the stroke and resize its force, which demand falls?',
    right: 'Peak power.',
    other: 'Total energy absorbed.',
    why: 'Both brakes remove 24 J. Spreading that work over 1.60 m halves the force to 15 N. Peak power occurs at 2 m/s, so it falls from 60 to 30 W.',
    follow: {
      title: 'Compare stopping times',
      prompt: 'Must the longer stop finish sooner because its peak power is lower?',
      right: 'No. It takes twice as long.',
      other: 'Yes. A smaller peak means a shorter pulse.',
      why: 'At constant deceleration the mean speed is 1 m/s in either run. The 1.60 m stop therefore needs 1.60 s.',
    },
  },
  '03-04': {
    pair: [0, 1],
    track: 'stroke',
    setup:
      'A 12 kg sled enters at 2 m/s. A symmetric triangular force and a force that starts high then falls linearly each stop it in half a second.',
    prompt: 'Which brake needs less track?',
    right: 'The one that begins at peak force.',
    other: 'They need equal track because the peaks agree.',
    why: 'The halfway impulse is −18 N·s for the falling ramp and −12 N·s for the triangle. Starting from 24 N·s of momentum, the first sled has only 6 N·s left. It spends less time moving fast.',
    follow: {
      title: 'A sensor that records only impulse',
      prompt: 'What would a sensor that records only the final impulse tell you about the two strokes?',
      right: 'It could not distinguish the pulses.',
      other: 'The shorter stroke must give the larger impulse.',
      why: 'Both pulses stop the same incoming mass at the same speed, so each delivers a total impulse of −24 N·s. The halfway reading separates them.',
    },
  },
  '04-01': {
    pair: [0, 1],
    track: 'M',
    setup:
      'Hold a 0.30 m handle horizontal, pointing right. The cable pulls with 100 N. Measure its angle counterclockwise from the handle.',
    prompt:
      'Moving the cable from 30° to 150° reverses its horizontal pull. What happens to its turning effect?',
    right: 'It stays counterclockwise with the same magnitude.',
    other: 'It reverses with the horizontal pull.',
    why: 'The upward component is 50 N in either direction. Its 0.30 m arm gives +15 N·m. The horizontal component reverses along a line that goes through the pivot.',
    follow: {
      title: 'Pull below the handle',
      prompt: 'What happens if the cable moves from +30° to −30° instead?',
      right: 'The moment becomes −15 N·m.',
      other: 'The moment remains +15 N·m.',
      why: 'The transverse component now points down. Its magnitude stays at 50 N and its moment changes sign.',
    },
  },
  '04-02': {
    pair: [1, 2],
    track: 'right',
    setup:
      'An anchored pin and a roller support a weightless track 4 m apart. Move a 600 N lamp from the roller to a point 1 m beyond it.',
    prompt: 'Can the roller carry more than 600 N?',
    right: 'Yes. The anchor can pull down.',
    other: 'No. The lamp is the only weight.',
    why: 'Take moments about the pin. A 600 N force at 5 m needs 750 N at 4 m to balance it. The pin supplies the remaining 150 N downward.',
    follow: {
      title: 'Remove the anchor',
      prompt: 'Replace the anchor with an unfastened seat. Can the track remain in this equilibrium?',
      right: 'No. The left end lifts away.',
      other: 'Yes. The left reaction simply becomes zero.',
      why: 'The seat cannot pull. With no anchor, the lamp still has a 1 m moment arm about the roller and nothing opposes that turn.',
    },
  },
  '04-03': {
    pair: [0, 1],
    track: 'chord',
    setup:
      'A symmetric pin-jointed roof carries 600 N at the apex. Keep the feet 4 m apart and lower the apex from 2 m to 1 m above them.',
    prompt: 'How does the pull in the bottom tie change?',
    right: 'It doubles.',
    other: 'It stays fixed because the load is unchanged.',
    why: 'Each rafter still supplies 300 N vertically. At a 1 m rise its horizontal run is twice its rise. Its horizontal component therefore reaches 600 N, which the tie must balance.',
    follow: {
      title: 'Halve the rise again',
      prompt: 'Would the same doubling happen again if the rise fell from 1 m to 0.5 m?',
      right: 'Yes, in the ideal pin-jointed model.',
      other: 'No. The tie cannot carry more than the lamp weighs.',
      why: 'At a 0.5 m rise the ratio of run to rise reaches four. The predicted tie load is 1200 N. A real slender rafter could buckle before reaching the corresponding compression.',
    },
  },
  '04-04': {
    pair: [0, 1],
    track: 'slide',
    setup:
      'A stand spans 4 m. A 600 N lamp hangs 0.20 m inside its right foot. A 200 N frame acts at midspan. The operator increases a rightward push applied 2 m above the base.',
    prompt:
      'If the friction coefficient falls from 0.45 to 0.25, what happens first on the smoother surface?',
    right: 'The stand slides.',
    other: 'The left foot lifts.',
    why: 'The restoring moment is 200 × 2 + 600 × 0.20 = 520 N·m. It takes 260 N to unload the left foot. The smoother floor can resist only 0.25 × 800 = 200 N.',
    follow: {
      title: 'Try a rougher floor',
      prompt: 'Would a coefficient of 0.60 raise the force at first lift?',
      right: 'No. Lift would still begin at 260 N.',
      other: 'Yes. It would rise to 480 N.',
      why: 'The grip increase moves the sliding limit to 480 N. It leaves the distances from the pivot and the restoring moment unchanged.',
    },
  },
  '05-01': {
    pair: [0, 1],
    track: 'strain',
    setup:
      'Two gauges report an extension of 0.12 mm. Both specimens carry 6 kN over 50 mm². The marked lengths are 200 mm and 100 mm.',
    prompt: 'Which specimen has the greater engineering strain?',
    right: 'The one with the shorter gauge.',
    other: 'They have the same strain.',
    why: 'Normalize each extension by its own original length. The 100 mm gauge gives 0.12%, twice the 0.06% of the longer one. The force and area still give 120 MPa in both specimens.',
    follow: {
      title: 'Check the material assumption',
      prompt:
        'Could both readings come from the same uniform material in its linear elastic range at the same temperature?',
      right: 'No, if the gauges measure only elastic axial strain.',
      other: 'Yes. Equal stresses can give either strain at the same modulus.',
      why: 'Within the linear elastic range, equal stress and equal modulus imply equal strain. Recheck the material, grip slip and gauge calibration before attributing a difference to size.',
    },
  },
  '05-02': {
    pair: [2, 3],
    track: 'strain',
    setup:
      'A tensile specimen has a 100 mm gauge length, modulus 200 GPa and yield stress 250 MPa. Load it to 0.25% strain, then release it. Assume ideal elastic unloading after yielding.',
    prompt: 'When the load returns to zero, what happens to the gauge marks?',
    right: 'They remain farther apart.',
    other: 'They return to their original spacing.',
    why: 'Unloading recovers 250/200000 = 0.00125 of the original length. That is 0.125 percentage points of strain. The other 0.125% remains, leaving a permanent extension of 0.125 mm.',
    follow: {
      title: 'Use a longer gauge',
      prompt:
        'Would a second gauge twice as long show twice the permanent strain under the same uniform history?',
      right: 'No. Its permanent extension would double.',
      other: 'Yes. Strain grows in proportion to gauge length.',
      why: 'The permanent extension rises to 0.25 mm over 200 mm. The ratio stays at 0.125%.',
    },
  },
  '05-03': {
    pair: [1, 2],
    track: 'B',
    setup:
      'A guided plate pulls on tie A. Tie B shares the load only after a pin takes up 0.05 mm of free travel. The pin just reaches the stop at a pull of 1.6 kN.',
    prompt: 'At the instant the gap closes, how much tension has tie B developed?',
    right: 'Zero. It is just making contact.',
    other: 'Part of the first 1.6 kN.',
    why: 'A carries the initial 1.6 kN. Only further motion stretches B. At 2 kN, B carries about 0.165 kN of the extra 0.4 kN. The original 1.6 kN stays with A.',
    follow: {
      title: 'Account for the slack',
      prompt: 'Can we divide the entire 2 kN in proportion to stiffness once both ties are engaged?',
      right: 'No. That rule divides only the load added after contact.',
      other: 'Yes. Contact erases the original extension.',
      why: 'The two ties have equal changes in length after contact. Their total extensions still differ by the original free travel.',
    },
  },
  '05-04': {
    pair: [0, 1],
    track: 'twist',
    setup:
      'A solid 20 mm shaft transmits 100 N·m. Keep the cross section and the 80 GPa shear modulus fixed while doubling the span between couplings.',
    prompt: 'Which reading doubles?',
    right: 'The angle between the couplings.',
    other: 'The maximum shear stress.',
    why: 'The same torque and cross section give the same shear stress all the way along the uniform shaft. Every additional length twists at the same rate. A second 0.40 m therefore doubles the angle.',
    follow: {
      title: 'Double the torque',
      prompt:
        'If we also double the torque on the longer shaft, how does its twist compare with the original?',
      right: 'Four times as large.',
      other: 'Twice as large.',
      why: 'In the elastic range, doubling torque doubles the twist per meter. Doubling the length doubles the distance over which that twist accumulates.',
    },
  },
  '06-01': {
    pair: [0, 2],
    track: 'V',
    setup:
      'A 100 N wheel rests 0.40 m from the left pin of a 1 m span. Inspect the internal loads one centimeter on either side of the wheel. Use positive shear for an upward resultant on the left piece.',
    prompt: 'Which reading changes sign between these two cuts?',
    right: 'Shear.',
    other: 'Bending moment.',
    why: 'The left reaction is 60 N. The wheel enters the left piece as the cut moves across it, changing shear from +60 to −40 N. Both cuts still have a positive bending moment.',
    follow: {
      title: 'Move the cut past the wheel',
      prompt: 'Does the point load make the bending moment jump at the wheel?',
      right: 'No. Both sides approach 24 N·m.',
      other: 'Yes. It jumps by the magnitude of the wheel load.',
      why: 'The new load enters with zero arm at the cut. It changes the slope of the moment diagram. A concentrated couple would create a jump in moment.',
    },
  },
  '06-02': {
    pair: [0, 1],
    track: 'y',
    setup:
      'A 4 mm wide stem is 50 mm high. Add a 5 mm thick cap at the top. Widen only the cap from 20 to 40 mm. The material is homogeneous and elastic.',
    prompt: 'In pure bending about a horizontal axis, which way does the neutral axis shift?',
    right: 'Up, toward the cap.',
    other: 'It stays at half the overall depth.',
    why: 'The cap and the stem now each occupy 200 mm². Their centers are at 52.5 and 25 mm above the foot. Equal weighting puts the new axis at 38.75 mm.',
    follow: {
      title: 'Compare the two contributions',
      prompt: 'Do the two parts now contribute equally to the second moment about that axis?',
      right: 'No. The deep stem contributes more.',
      other: 'Yes. Their areas and centroid offsets match.',
      why: 'The parallel-axis additions match. About its own centroid the 50 mm stem spreads the same area over ten times the depth, giving one hundred times the cap’s own second moment.',
    },
  },
  '06-03': {
    pair: [0, 1],
    track: 'sag',
    setup:
      'A 100 N camera rests halfway along a 1 m steel rail. The pin and roller accept the same 40 × 10 mm bar in either orientation. The shot allows 0.50 mm of sag.',
    prompt: 'After a quarter turn puts the 40 mm side upright, does the camera meet the limit?',
    right: 'Yes. The sag falls to about 0.20 mm.',
    other: 'No. The sag falls to about 0.78 mm.',
    why: 'The depth grows by four and the width drops to a quarter. The bending stiffness rises by 4³/4 = 16. The original 3.125 mm drop becomes 0.1953125 mm. Neither support reaction changes.',
    follow: {
      title: 'What happens to bending stress?',
      prompt: 'Does the largest bending stress also fall to one sixteenth?',
      right: 'No. It falls to one quarter.',
      other: 'Yes. Stress and sag change in the same ratio.',
      why: 'The same 25 N·m moment acts at midspan. The outer fiber is four times farther from the neutral axis. That factor offsets part of the sixteenfold increase in second moment.',
    },
  },
  '06-04': {
    pair: [0, 2],
    track: 'critical',
    setup:
      'Stand the rectangular rail upright as a 2 m mast with a pin at each end. It can bow in either direction. Apply a centered 3 kN compression.',
    prompt: 'Does a quarter turn around its length raise the first ideal buckling load?',
    right: 'No. The weaker plane turns with the mast.',
    other: 'Yes. It gains the same factor as the horizontal camera rail.',
    why: 'The smaller second moment is 3333.33 mm⁴ in both orientations. The first Euler load is about 1.645 kN. Both orientations fall short of the requested 3 kN.',
    follow: {
      title: 'Try a square mast',
      prompt: 'Keep 400 mm² of area and use a 20 mm square. How does its smaller second moment compare?',
      right: 'It is four times as large.',
      other: 'It stays the same because the area is unchanged.',
      why: 'For a square both second moments are 20⁴/12 = 13333.33 mm⁴. With the same length and supports the smaller Euler load rises to about 6.58 kN.',
    },
  },
  '07-01': {
    pair: [0, 2],
    track: 'travel',
    setup:
      'A 12 mm pulley turns at 180 rpm and slows at 600 rpm each second. The belt follows without slipping. Compare the nozzle at 0.20 s and 0.40 s.',
    prompt: 'Can the nozzle be at the same position in both frames?',
    right: 'Yes. It can pass the same mark in opposite directions.',
    other: 'No. A turning pulley always adds travel to the right.',
    why: 'The pulley stops at 0.30 s. In the surrounding tenths of a second it adds and removes equal angles. The nozzle is about 30.16 mm from the start in each frame. The velocity signs separate the two visits.',
    follow: {
      title: 'At the instant of reversal',
      prompt: 'Does angular acceleration vanish when the pulley stops?',
      right: 'No. The ramp continues through zero speed.',
      other: 'Yes. Nothing is moving at that instant.',
      why: 'The speed command changes by −600 rpm each second throughout the interval. That acceleration starts the reverse motion.',
    },
  },
  '07-02': {
    pair: [1, 3],
    track: 'a',
    setup:
      'A printer moves a 0.16 kg head by belt. The motor has 24 kg·mm² of rotor inertia and delivers 0.09 N·m after losses. The belt stays engaged.',
    prompt: 'Does changing from a 12 mm to a 24 mm pulley radius give the head more acceleration?',
    right: 'No. The acceleration falls.',
    other: 'Yes. Twice the radius means twice the acceleration.',
    why: 'The load reflected to the shaft grows from 23.04 to 92.16 kg·mm². Adding the rotor makes the total more than twice as large. Halving the angular acceleration would already cancel the larger radius.',
    follow: {
      title: 'Hold angular acceleration fixed',
      prompt:
        'If the shaft’s angular acceleration were held fixed instead, what would doubling the radius do?',
      right: 'It would double head acceleration.',
      other: 'It would still reduce head acceleration.',
      why: 'Multiplying angular acceleration by radius gives the belt acceleration. Holding that angular acceleration now requires more torque.',
    },
  },
  '07-03': {
    pair: [1, 2],
    track: 'decay',
    setup:
      'The printer head vibrates freely after release. Keep its mass at 0.20 kg and spring stiffness at 80 kN/m. Reduce the damping ratio from 0.04 to 0.03.',
    prompt:
      'Would the change be easier to spot in the spacing of successive peaks or in how slowly they fade?',
    right: 'In how slowly the peaks fade.',
    other: 'In their spacing.',
    why: 'The period changes by only about 0.0035 ms. The decay rate drops by a quarter. Measuring several peak heights gives the larger signal for this change.',
    follow: {
      title: 'Read the ridges on a print',
      prompt:
        'What would doubling the printing speed do to the distance between ridges at the same vibration period?',
      right: 'It would double the spacing.',
      other: 'It would halve the spacing.',
      why: 'The nozzle travels for one period between successive crests. At twice the forward speed it covers twice the distance in that time.',
    },
  },
  '07-04': {
    pair: [1, 2],
    track: 'residual',
    setup:
      'A 0.32 kg printer head receives two commands 6.63 ms apart. One controller splits them evenly. The other puts slightly more motion in the first step to compensate for decay.',
    prompt:
      'Does the smaller vibration after a single corner also give the smaller response to a continuing 75 Hz drive?',
    right: 'No. The two checks favor different splits.',
    other: 'Yes. A better stop must damp the repeating ripple too.',
    why: 'The compensated split reduces the free residual below 0.001 mm. The equal split does better on the steady drive. It leaves about 0.00254 mm of periodic motion against 0.01639 mm for the compensated split.',
    follow: {
      title: 'Choose the two step sizes',
      prompt: 'Why give the earlier step more weight when tuning the corner?',
      right: 'Its oscillation decays before the second step arrives.',
      other: 'The later step has already lost more energy.',
      why: 'The second step launches a fresh oscillation. With opposite phases, the two cancel best when their amplitudes agree at the second launch.',
    },
  },
  '08-01': {
    pair: [2, 3],
    track: 'power',
    setup:
      'An 18-tooth pinion at 1200 rpm drives a 54-tooth wheel. The motor supplies 4 N·m. Every external mesh transmits 90% of the power it receives.',
    prompt:
      'Insert a free idler gear. Does the output power stay the same because the speed ratio has the same magnitude?',
    right: 'No. The extra mesh loses power.',
    other: 'Yes. The end gears still have the same tooth counts.',
    why: 'Each layout delivers 400 rpm in magnitude. The idler reverses the direction again. With two meshes in series, only 0.90 × 0.90 = 81% of the input power reaches the wheel.',
    follow: {
      title: 'Account for the second mesh',
      prompt: 'Where is the second 10% loss taken from?',
      right: 'The power leaving the first mesh.',
      other: 'The original motor power.',
      why: 'With 100 W at entry the second mesh receives 90 W. It loses 9 W, so the two losses add to 19 W.',
    },
  },
  '08-02': {
    pair: [0, 1],
    track: 'high',
    setup:
      'A torque wrench reads 24 N·m on a 10 mm bolt. Estimate tension with torque equal to nut factor times diameter times tension. The nominal factor is 0.20.',
    prompt: 'If the nut factor varies by ±25%, is the preload spread symmetric around 12 kN?',
    right: 'No. The upper departure is larger.',
    other: 'Yes. Each limit is 3 kN from nominal.',
    why: 'Tension is inversely proportional to the factor. At 0.15 the preload reaches 16 kN. At 0.25 it falls to 9.6 kN. The departures are +4 and −2.4 kN.',
    follow: {
      title: 'Use a longer bolt',
      prompt: 'If we double the active length without changing this torque model, which estimate doubles?',
      right: 'Elastic bolt stretch at a given force.',
      other: 'Preload at a given nut factor.',
      why: 'Axial extension scales with the length being strained. The torque relation contains the diameter and nut factor but no active length.',
    },
  },
  '08-03': {
    pair: [2, 4],
    track: 'bolt',
    setup:
      'A joint begins with 10 kN of clamp. While closed, its bolt picks up 20% of each extra pull. The faces just lose compression at 12.5 kN.',
    prompt: 'Increase the pull from 12.5 to 15 kN. How much of this increase reaches the bolt?',
    right: 'All 2.5 kN.',
    other: 'Only 0.5 kN.',
    why: 'The faces can push but cannot pull together. Once the compressive contact force reaches zero, the external pull must be carried by the bolt alone.',
    follow: {
      title: 'Reduce the separating load',
      prompt: 'If the load falls below 12.5 kN, does this ideal joint stay open?',
      right: 'No. Contact resumes.',
      other: 'Yes. Separation is permanent.',
      why: 'The model has elastic members with immediate reclosure. Plastic set or a trapped spacer could alter the return path in a real joint.',
    },
  },
  '08-04': {
    pair: [0, 1],
    track: 'weak',
    setup:
      'A cyclic pull rises from 2 to 14 kN and returns. Two bolts start at the low and high preload limits of the same tightening process. Follow each bolt from cycle start to the peak pull.',
    prompt: 'Which tightening gives the larger alternating stress?',
    right: 'The lower preload.',
    other: 'The higher preload.',
    why: 'Half the change at low preload is about 41 MPa. At high preload it is about 26 MPa. The looser joint opens near the top of the cycle, so its bolt takes more of the force change.',
    follow: {
      title: 'Find the highest peak stress',
      prompt: 'Does this larger amplitude identify the bolt with the greatest peak stress?',
      right: 'No. The tighter bolt still reaches the higher peak.',
      other: 'Yes. The larger swing must end higher.',
      why: 'The tighter bolt starts at a much higher tensile stress. Its smaller swing still ends above the peak of the looser bolt. Fatigue checks need both the mean and the amplitude.',
    },
  },
  '09-01': {
    pair: [0, 1],
    track: 'n',
    setup:
      'A piston expands from 1.20 L to 2.40 L at 300 K. One charge is sealed. A regulator keeps the other cylinder at its initial absolute pressure.',
    prompt: 'What must happen to the amount of gas in the regulated cylinder?',
    right: 'It doubles.',
    other: 'It stays fixed like the sealed charge.',
    why: 'At fixed temperature and pressure each mole occupies the same volume. The regulator admits another 0.05 mol. The sealed cylinder keeps 0.05 mol and finishes at half the absolute pressure.',
    follow: {
      title: 'Raise the outside pressure',
      prompt:
        'If the outside pressure then rises by 10 kPa with the internal absolute pressure fixed, what happens to the gauge reading?',
      right: 'It falls by 10 kPa.',
      other: 'It stays fixed.',
      why: 'Gauge pressure subtracts the local reference pressure from absolute pressure. The gas can stay in the same state while that reference changes.',
    },
  },
  '09-02': {
    pair: [0, 2],
    track: 'temperature',
    setup:
      'The same sealed ideal gas starts at 300 K and doubles its volume by pushing a piston. One stroke is isothermal. The other is reversible and insulated.',
    prompt: 'Which charge finishes colder?',
    right: 'The insulated charge.',
    other: 'The isothermal charge.',
    why: 'Both strokes deliver positive work. Heat arriving during the isothermal stroke replaces the energy that leaves as work. With no heat entering, the other charge supplies work from its internal energy.',
    follow: {
      title: 'Reverse the piston stroke',
      prompt: 'Would an insulated compression of this gas also lower its temperature?',
      right: 'No. Work done on the gas raises it.',
      other: 'Yes. Insulation always makes the gas colder.',
      why: 'In a reversible insulated compression the piston supplies energy and no heat escapes. The ideal gas finishes hotter.',
    },
  },
  '09-03': {
    pair: [1, 2],
    track: 'stored',
    setup:
      'Two sealed samples of the same ideal gas follow different paths from 300 K and 1.20 L to 450 K and 1.80 L. The gas amounts match. One expands hot, the other cold.',
    prompt: 'Which total must agree when both runs finish?',
    right: 'The increase in internal energy.',
    other: 'The work delivered by the gas.',
    why: 'The same temperature change fixes the same increase in internal energy. Expansion at 450 K delivers more work than expansion at 300 K. The hotter expansion therefore also needs more heat over the full path.',
    follow: {
      title: 'Check the work sign',
      prompt: 'Which subtraction recovers the change in stored energy when work by the gas is positive?',
      right: 'Heat entering minus work delivered.',
      other: 'Work delivered minus heat entering.',
      why: 'Subtract 75.85 J from about 231.75 J in the first run. The other heat and work readings differ by the same 155.90 J.',
    },
  },
  '09-04': {
    pair: [0, 1],
    track: 'cycle',
    setup:
      'A piston engine runs between reservoirs at 600 K and 300 K. A store can save heat during constant-volume cooling and return it during heating. Keep the gas paths fixed.',
    prompt: 'If the store recovers 80% of this heat, does the cycle deliver more net work?',
    right: 'No. It needs less external heat for the same work.',
    other: 'Yes. Recovered heat adds to the piston work.',
    why: 'The pressure and volume follow the same loop. Its area still gives about 86.45 J of work. The hot reservoir now supplies about 235 J per cycle instead of 485 J, raising the efficiency.',
    follow: {
      title: 'Recover all the stored heat',
      prompt: 'Could perfect internal heat recovery raise the efficiency above 50% here?',
      right: 'No. That is the reversible ceiling.',
      other: 'Yes. Recovery bypasses the reservoir limit.',
      why: 'For two reservoirs the ceiling is 1 − 300/600 = 0.50. Returning heat internally does not remove the need for rejection to the colder reservoir.',
    },
  },
  '10-01': {
    pair: [0, 1],
    track: 'gauge',
    setup:
      'A pressure tap is 1.65 m below the surface of a still liquid. Its density is 930 kg/m³. The gas above it starts 5.5 kPa below room pressure.',
    prompt:
      'When a vent opens to the room without changing the liquid level, what happens to the reading at the tap?',
    right: 'It rises by 5.5 kPa.',
    other: 'It stays fixed because the liquid is still.',
    why: 'The liquid contributes about 15.05 kPa in either trial. Venting removes a negative surface pressure. The gauge reading rises from about 9.55 to 15.05 kPa.',
    follow: {
      title: 'Compare two pressure taps',
      prompt: 'Would the pressure difference between two submerged taps change as well?',
      right: 'No, provided their depths and the density stay fixed.',
      other: 'Yes. The deeper tap receives a larger increase.',
      why: 'The same 5.5 kPa reaches both taps. Subtracting their pressures removes the common surface term.',
    },
  },
  '10-02': {
    pair: [0, 2],
    track: 'a',
    setup:
      'A junction sends 15.5 L/min through two hoses. Hose A has a 12 mm bore and B an 18 mm bore. A valve sets A’s fraction of the total flow.',
    prompt: 'At a 37% share for A, can the smaller stream have the higher mean speed?',
    right: 'Yes. A has less than 37% of the combined area.',
    other: 'No. The faster stream must carry more liters per minute.',
    why: 'A has only 12²/(12² + 18²), about 30.77% of the area. With 37% of the flow its speed exceeds B’s. At 30% it falls slightly behind B.',
    follow: {
      title: 'Double the total flow',
      prompt: 'At the same diameters, what happens to the share for equal speeds if total flow doubles?',
      right: 'The share stays at about 30.77%.',
      other: 'It doubles to about 61.54%.',
      why: 'Equal speeds require volume flows proportional to areas. Twice the flow calls for twice the common velocity and the same split.',
    },
  },
  '10-03': {
    pair: [0, 2],
    track: 'head',
    setup:
      'Two vented water tanks have a level difference of 0.80 m. A pump sends water through 9 m of pipe with an 18 mm bore and several fittings.',
    prompt: 'If the flow falls to zero, which part of the required head remains?',
    right: 'The 0.80 m lift.',
    other: 'None. Head vanishes with hydraulic power.',
    why: 'At 12 L/min the pump must also cover about 0.496 m of pipe loss and 0.157 m of fitting loss. Both vanish at rest. The elevation difference remains.',
    follow: {
      title: 'At zero flow',
      prompt: 'Is hydraulic power delivered to the stream at zero flow?',
      right: 'No. No volume passes through the pump.',
      other: 'Yes. A nonzero head guarantees positive power.',
      why: 'Hydraulic power equals weight flow times head. At zero flow the hydraulic output is zero even if the motor still consumes electrical power.',
    },
  },
  '10-04': {
    pair: [0, 2],
    track: 'flow',
    setup:
      'A pump feeds two coolers in parallel. A bypass connects the same headers. Leave the drive at 90% speed and open the bypass fully.',
    prompt: 'Can the pump meter rise while both coolers receive less water?',
    right: 'Yes. Branch pressure can fall as total flow rises.',
    other: 'No. Every branch must gain flow.',
    why: 'The pump moves from about 9.50 to 11.50 L/min. The lower circuit resistance moves the pump to a lower head. Each cooler slows while the bypass carries the extra flow and part of the former cooler flow.',
    follow: {
      title: 'Hold the header pressure fixed',
      prompt:
        'Would the cooler rates still fall if a controller held the pressure difference across their headers exactly fixed?',
      right: 'No. Each would keep its original rate.',
      other: 'Yes. Bypass flow must come out of the two coolers.',
      why: 'At unchanged resistance and equal header pressure difference, each cooler carries its original flow. The controlled supply would have to provide the additional bypass flow.',
    },
  },
  '11-01': {
    pair: [0, 1],
    track: 'source',
    setup:
      'A 28 W device sits on a pad attached to a 39 °C sink. The contact alone contributes 0.35 K/W. The original pad has a temperature drop of 4.2 K.',
    prompt: 'Will doubling the pad conductivity halve the entire rise above the sink?',
    right: 'No. The contact still accounts for 9.8 K.',
    other: 'Yes. The whole rise follows the pad conductivity.',
    why: 'At fixed heat rate the seam still drops 28 × 0.35 = 9.8 K. The pad drop falls from 4.2 to 2.1 K. The device therefore cools by only 2.1 K.',
    follow: {
      title: 'Find the limit of a better pad',
      prompt: 'With this same contact and 28 W load, could any pad alone hold the device at 47 °C?',
      right: 'No. Even a perfect pad would leave it at 48.8 °C.',
      other: 'Yes. The conductivity just has to be high enough.',
      why: 'An ideal pad can remove its own temperature difference. Adding the 9.8 K contact drop to the 39 °C sink already exceeds the target.',
    },
  },
  '11-02': {
    pair: [1, 0],
    track: 'effective',
    setup:
      'Air cools a 200 cm² base carrying 26 W. Add 650 cm² of fins. Their average temperature rise is 65% of the base rise. Keep the convection coefficient at 28 W/(m²·K).',
    prompt: 'How much cooling area can we credit at the base temperature?',
    right: '622.5 cm²',
    other: '850 cm²',
    why: 'The bare base contributes all its 200 cm². The cooler fins contribute the equivalent of 0.65 × 650 = 422.5 cm² at base temperature. The source rise drops to about 14.92 K.',
    follow: {
      title: 'Reduce the airflow',
      prompt:
        'If airflow then weakens and the coefficient falls to 21 W/(m²·K), does the same effective area ensure the same temperature rise?',
      right: 'No. The rise increases by one third.',
      other: 'Yes. The area alone sets the rise.',
      why: 'With fixed heat and effective area, the rise is inversely proportional to the coefficient. The ratio of new to old rise is 28/21.',
    },
  },
  '11-03': {
    pair: [1, 0],
    track: 'net',
    setup:
      'A gray case at 45 °C faces a large black enclosure at 92 °C. The instrument counts radiation leaving the case as positive.',
    prompt: 'Raise the case emissivity from 0.30 to 0.75. Which way does the net reading move?',
    right: 'More negative. The case gains more heat.',
    other: 'More positive. The case emits more heat.',
    why: 'Emission rises, but absorption rises even more. The fourth power of the hotter wall temperature dominates. The net outward reading moves from about −4.48 W to −11.21 W.',
    follow: {
      title: 'Balance emission and absorption',
      prompt: 'If the enclosure cooled to exactly 45 °C, what would a zero net reading mean?',
      right: 'Emission and absorption balance.',
      other: 'Both surfaces have stopped emitting.',
      why: 'At a common absolute temperature, energy still travels in both directions. The two rates agree, so their difference is zero.',
    },
  },
  '11-04': {
    pair: [2, 4],
    track: 'T',
    setup:
      'A 72 °C enclosure cools in 24 °C air. The heat capacity is 60 J/K and the convective conductance is 1.5 W/K. Radiation is negligible. Compare temperatures after 80 s.',
    prompt: 'With 12 W still being generated, can the enclosure eventually settle at 24 °C?',
    right: 'No. Its steady temperature is 32 °C.',
    other: 'Yes. It approaches the air temperature just as it would with the power off.',
    why: 'The powered enclosure must shed 12 W in steady operation. That needs 8 K above the air. After 80 s the powered case is still above 32 °C. The unpowered one has already cooled below it.',
    follow: {
      title: 'Switch off the heat source',
      prompt: 'Does switching off the 12 W change the time constant in this model?',
      right: 'No. Both have a 40 s time constant.',
      other: 'Yes. Removing the heat source shortens it.',
      why: 'The time constant is heat capacity divided by conductance. Changing the constant internal power shifts the final temperature while leaving that ratio unchanged.',
    },
  },
  '12-01': {
    pair: [0, 1],
    track: 'min',
    setup:
      'At 20 °C a slot measures 40.00 ± 0.02 mm on the drawing and a printed tongue 39.95 ± 0.08 mm. The tongue expands faster. Use positive for clearance.',
    prompt: 'Do the limits guarantee free space at room temperature before we even heat the parts?',
    right: 'No. The largest tongue can exceed the smallest opening.',
    other: 'Yes. The nominal dimensions leave 0.05 mm.',
    why: 'The smallest slot is 39.98 mm and the largest tongue is 40.03 mm. Their gap is −0.05 mm at 20 °C. Heating to 60 °C makes this tight pair bind even more in the free-expansion calculation.',
    follow: {
      title: 'Check the loosest pair',
      prompt: 'Does a negative minimum mean every manufactured pair must bind?',
      right: 'No. It identifies a possible interference.',
      other: 'Yes. All pairs share the same minimum.',
      why: 'The largest opening paired with the smallest tongue still gives positive clearance. These limits describe possibilities. They alone do not predict how often each fit occurs.',
    },
  },
  '12-02': {
    pair: [0, 1],
    track: 'lower',
    setup:
      'An indicator reads 0.12 mm and is known to read 0.01 mm high. The part needs at least 0.10 mm of gap. Compare hard measurement error bounds of ±0.020 and ±0.005 mm.',
    prompt: 'Which measurement establishes that this part clears the minimum?',
    right: 'Only the finer measurement.',
    other: 'Either one, because the corrected estimate is 0.11 mm.',
    why: 'Subtract the high bias before applying the bound. The wider interval reaches 0.09 mm. The narrower interval stops at 0.105 mm, leaving 0.005 mm above the requirement.',
    follow: {
      title: 'Separate inspection from production',
      prompt: 'Does improving this gauge narrow the actual range of parts made by the same process?',
      right: 'No. It narrows uncertainty in the measurement.',
      other: 'Yes. It reduces production variation.',
      why: 'The drawing and process have stayed fixed. A tighter reading on one assembly does not change the extreme dimensions permitted for the next one.',
    },
  },
  '12-03': {
    pair: [0, 2],
    track: 'margin',
    setup:
      'A centered 36.20 mm pocket needs four paths at 0.45 mm pitch on each side. The outer width shrinks by 0.50%, with a further ±0.08 mm size allowance. The carriage also has to slide.',
    prompt:
      'If we widen the CAD body from 39.90 to 40.20 mm, can the walls pass while the tightest fit binds?',
    right: 'Yes. More wall leaves less space for motion.',
    other: 'No. A passing wall guarantees a passing fit.',
    why: 'The minimum material beyond four paths rises from about −0.090 to +0.060 mm per side. The minimum sliding gap falls through zero to −0.099 mm. Each requirement examines a different size extreme.',
    follow: {
      title: 'Change the print pitch',
      prompt:
        'If the print process supports 0.40 mm pitch instead, how much width do four paths save per side?',
      right: '0.20 mm',
      other: '0.05 mm',
      why: 'Each of the four paths saves 0.05 mm. Changing path pitch can restore the wall margin without enlarging the outer dimensions. The process still needs its own qualification.',
    },
  },
  '12-04': {
    pair: [0, 1],
    track: 'error',
    setup:
      'A simulated reference fixture has measured gap changes through 60 °C with a 0.005 mm error bound. Compare one common thermal expansion coefficient against a separate value for the printed part.',
    prompt:
      'Does a smaller error on the fixture guarantee at least 0.10 mm of clearance on the proposed carriage?',
    right: 'No. The improved model may expose a fit problem.',
    other: 'Yes. Agreement on the fixture proves the carriage fits.',
    why: 'The largest fixture discrepancy drops from about 0.091 to 0.0012 mm. Yet the separate coefficients predict only about 0.054 mm of minimum service clearance. Better agreement changes the design decision.',
    follow: {
      title: 'Test the expansion model',
      prompt:
        'If you reduce the proposed width and the fit improves, have you gained independent evidence for the expansion model?',
      right: 'No. The reference observations are unchanged.',
      other: 'Yes. Any improved fit validates the model.',
      why: 'Changing the proposed geometry tests a design option. To investigate the model independently, reserve a new observation at a different temperature or with another fixture.',
    },
  },
}

export function shortStudy(rig: Rig) {
  const study = studies[rig.id]
  const table = readingFor(rig)
  const rows = study.pair.map((i) => table.rows[i]) as [ReadingRow, ReadingRow]
  const column = rows[0].readings.findIndex((x) => x.key === study.track)
  if (column < 0 || rows[1].readings[column].key !== study.track)
    throw Error('Missing trial result for ' + rig.id)
  return { study, rows, column }
}
