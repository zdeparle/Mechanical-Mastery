import type { Selection } from './schema'

type Option = readonly [action: string, reason: string]
export type Probe = {
  prompt: string
  correct: Exclude<Selection, ''>
  options: Record<Exclude<Selection, ''>, Option>
}

function test(prompt: string, correct: Probe['correct'], a: Option, b: Option, c: Option): Probe {
  return { prompt, correct, options: { a, b, c } }
}

/** The hypotheses in each pair concern a different intervention or measurement.
 * These tests ask which observation separates two proposed causes. The learner's
 * open-ended validation plan remains available for a person to judge. */
export const probes: Record<string, [Probe, Probe]> = {
  '01-04': [
    test(
      'A technician suspects the panel counts travel in both directions. Which check can separate that fault from a fixed zero offset?',
      'b',
      [
        'Zero the panel and compare one outbound meter with a ruler.',
        'The two channels rise together on the outbound leg. A meter there cannot expose the return sign.',
      ],
      [
        'Record the panel at one floor mark on both passes.',
        'A fixed offset repeats at the mark. A path counter adds the trip to the turn and back.',
      ],
      [
        'Repeat the run and compare both panel values at reversal.',
        'A repeatable path counter can give the same reading at every reversal. Include a return leg.',
      ],
    ),
    test(
      'A catch runs late after the chute rises. How would you separate a slow gate from a longer fall?',
      'c',
      [
        'Measure tray error at contact for ten identical drops.',
        'Repeated misses reveal scatter. Both a slow gate and a longer fall can cause the same mean error.',
      ],
      [
        'Measure tray speed and reversal time with the gate closed.',
        'That checks the tray model but observes neither interval in the drop.',
      ],
      [
        'Record command, first free motion and impact on one clock.',
        'Command to motion isolates gate delay. Motion to impact measures flight time independently.',
      ],
    ),
  ],
  '02-04': [
    test(
      'A real drive reaches the correct endpoint. Which check could reveal a speed spike between commands?',
      'a',
      [
        'Log position much faster than the marker rate and estimate speeds over short windows.',
        'A resolved position history reveals short, steep stretches even when later motion cancels their extra travel.',
      ],
      [
        'Check every marker position against its programmed value.',
        'Between two correct positions a faster interval can be followed by a slower one.',
      ],
      [
        'Measure the mean transit speed over the entire move.',
        'The mean tests integrated travel. It cannot bound the fastest part of the move.',
      ],
    ),
    test(
      'The shorter move finishes a few millimeters short. Which test distinguishes rounded velocity joins from an encoder scale error?',
      'b',
      [
        'Repeat the same endpoint check after re-zeroing the encoder.',
        'Re-zeroing addresses an offset. A scale error and rounded joins can both survive it.',
      ],
      [
        'Compare an independent position trace with the encoder throughout the move and inspect each join.',
        'Scale error separates the two position records. A tracked curve that departs from the command near joins points to the controller.',
      ],
      [
        'Read the velocity table back from the controller memory.',
        'A correct table can still produce rounded ramps. Memory does not check actual motion or encoder calibration.',
      ],
    ),
  ],
  '03-04': [
    test(
      'A falling ramp and a symmetric triangle have the same peak force, duration and impulse. Which measurement distinguishes the pulses?',
      'c',
      [
        'Read the load cell’s largest force magnitude for each pulse.',
        'The peaks match. The total impulse is also the same, but the ramp delivers more of it early.',
      ],
      [
        'Compare the speed just before contact and just after stopping.',
        'Those endpoints fix the impulse for a given mass. They cannot locate it in time.',
      ],
      [
        'Measure speed halfway through each pulse with the same entry conditions.',
        'A symmetric pulse removes half the momentum by halfway. A falling ramp removes three quarters.',
      ],
    ),
    test(
      'The revised sled passes its force check, yet the payload rings. How can you separate a flexible mount response from a high sled input?',
      'a',
      [
        'Record synchronized accelerations on the sled and payload through and after the pulse.',
        'Relative motion and continuing payload vibration reveal excitation of the mount. The sled trace independently checks its input.',
      ],
      [
        'Compare the two payload masses on a calibrated balance.',
        'Mass sets the impulse demand, but the balance measures neither the pulse nor the mount response.',
      ],
      [
        'Measure sled travel to the final stop with a ruler.',
        'A stroke measurement can miss both a narrow force spike and a payload that keeps oscillating.',
      ],
    ),
  ],
  '04-04': [
    test(
      'In the model, what observation distinguishes slip first from lift first, including the case of simultaneous onset?',
      'b',
      [
        'Record the combined normal force under both feet.',
        'The total supports the same weight up to onset. A single sum hides unloading at one foot.',
      ],
      [
        'At the first limit, compare the push with the available friction and read the left normal.',
        'At the friction limit, a positive left normal means slip first. A zero normal with friction to spare means lift first. Reaching both limits together means simultaneous onset.',
      ],
      [
        'Measure only the rightward push at the first visible motion.',
        'A force reading alone cannot confirm which contact condition failed, especially near equal thresholds.',
      ],
    ),
    test(
      'A crew credits the new feet for a change in the limiting mode. The push also moved higher. Which comparison isolates the effect of grip?',
      'c',
      [
        'Compare the original stage directly with the fully revised stage.',
        'Grip and height changed together. Either can alter which threshold comes first.',
      ],
      [
        'Move the lamp farther right with the new feet in place.',
        'That tests the stabilizing arm. The contact pair and its grip stay the same.',
      ],
      [
        'Swap only the feet at the same push height, lamp position and weight.',
        'Only the sliding threshold depends on grip in this model. A difference in lift threshold would challenge the assumptions.',
      ],
    ),
  ],
  '05-04': [
    test(
      'A coupling shows excess lag. Which check separates shaft twist from rotation inside the coupling?',
      'a',
      [
        'Measure rotation at both shaft ends and across the coupling under the same torque.',
        'The two shaft marks give elastic twist. A further angular jump across the coupling identifies interface motion.',
      ],
      [
        'Measure input angle relative to the driven machine only.',
        'That angle contains both shaft twist and relative rotation at each connection.',
      ],
      [
        'Measure the shaft’s outside diameter at several stations.',
        'Diameter affects torsional stiffness but does not measure motion at the joint.',
      ],
    ),
    test(
      'A hollow shaft twists more than expected. Which test locates a thin section and distinguishes it from a uniformly low shear modulus?',
      'c',
      [
        'Weigh the complete shaft and compare with its nominal mass.',
        'Extra material elsewhere can hide a local thin wall in the total mass.',
      ],
      [
        'Measure end-to-end twist at several torque levels.',
        'An elastic thin spot and a uniformly low shear modulus can both produce a linear torque-angle curve.',
      ],
      [
        'Map wall thickness along the bore and measure twist between adjacent marks at fixed torque.',
        'A local loss of polar moment raises twist per unit length there. A uniform modulus error changes the whole slope.',
      ],
    ),
  ],
  '06-04': [
    test(
      'The strong-axis calculation predicts plenty of capacity. Which check can expose an overlooked weak direction?',
      'c',
      [
        'Confirm the area by dividing mass by length and density.',
        'Equal area allows very different principal moments. That measurement cannot identify the weak axis.',
      ],
      [
        'Repeat the strong-axis calculation with more significant digits.',
        'Extra precision leaves the untested bending direction untouched.',
      ],
      [
        'Measure both section dimensions and check both principal moments under the stated restraints.',
        'Both lateral directions are free to bow. The smaller moment sets the lower ideal threshold.',
      ],
    ),
    test(
      'The revised calculation assumes a rigid base. Which bench check would expose base rotation without approaching instability?',
      'a',
      [
        'Under a small lateral load, measure the base angle relative to the support and the tip motion.',
        'A rotation at the attachment violates the fixed-base model. Tip motion alone combines rotation and bending.',
      ],
      [
        'Measure only the free-tip displacement under a small side load.',
        'Either low bending stiffness or rotation at the attachment can increase tip displacement.',
      ],
      [
        'Measure axial shortening under a small centered compression.',
        'Axial compliance primarily tests EA/L. It can miss a joint that resists translation but allows rotation.',
      ],
    ),
  ],

  '07-04': [
    test(
      'The corner looks clean, yet infill still shows regular bands. Which trial tests the separate periodic-force limit?',
      'b',
      [
        'Measure the largest displacement immediately after the second corner command.',
        'That sample tests a transient. The periodic input can sustain motion after the transient decays.',
      ],
      [
        'Drive the filtered 2 N command at 95 Hz, wait for decay and measure peak amplitude about the mean.',
        'A settled sinusoid tests the forced response. Compare its amplitude with 0.025 mm.',
      ],
      [
        'Count the number of free oscillations after an isolated corner.',
        'A free period helps tune delay. It cannot determine the steady output at the drive frequency on its own.',
      ],
    ),
    test(
      'The heavier head shows a persistent 90 Hz line. How can you tell whether it follows the filtered command or a source downstream of the filter?',
      'a',
      [
        'Feed a known 90 Hz command, change only the filter, then repeat with that command muted.',
        'A line that survives with the command muted after transients decay needs another source. The model filters only commanded motion.',
      ],
      [
        'Replace the head and record its new free vibration period.',
        'Changing mass shifts the mechanical response to both possible sources.',
      ],
      [
        'Keep the drive running and read a single steady amplitude.',
        'Different input forces can produce the same amplitude. Vary the command path independently.',
      ],
    ),
  ],
  '08-04': [
    test(
      'Two bolts tightened to the same torque leave different clamping forces under the same pull. Did the initial preload differ, or did one bolt carry a larger fraction of the pull?',
      'c',
      [
        'Read final wrench torque on both mounts.',
        'The same wrench reading can produce different installed tensions when friction differs.',
      ],
      [
        'Measure the bolt force at the top of the cycle only.',
        'One peak can combine a high starting force with a small slope or a low starting force with a large slope.',
      ],
      [
        'Measure bolt tension before loading and its slope against pull while the joint stays closed.',
        'The intercept gives preload. With contact intact, the slope of bolt tension against external force gives C.',
      ],
    ),
    test(
      'The revised mount may separate briefly near peak pull. Which observation distinguishes opening from a larger constant C?',
      'b',
      [
        'Compare the mean clamp force over the entire cycle.',
        'A positive mean permits a short interval of zero clamp. Look near maximum pull.',
      ],
      [
        'Record contact compression and bolt tension against pull near the top of the cycle.',
        'At opening, compression vanishes and bolt tension follows the full pull. A higher closed-joint slope alone cannot show separation.',
      ],
      [
        'Measure free bolt length before and after one cycle.',
        'Elastic opening can close again without changing the unloaded bolt length.',
      ],
    ),
  ],
  '09-04': [
    test(
      'Efficiency improved. Which measurements could show that heat recovery increased while expansion work stayed the same?',
      'a',
      [
        'Compare complete pressure–volume loops and external heat supplied per cycle.',
        'Equal enclosed areas and lower external heat input are consistent with better recovery at unchanged gas states.',
      ],
      [
        'Measure gas pressure at the beginning of expansion alone.',
        'Peak pressure gives only one state. It cannot determine the area or the heat supplied.',
      ],
      [
        'Measure the heat store’s net energy change over one cycle.',
        'The cyclic store ends where it began even when it returns very different amounts of heat.',
      ],
    ),
    test(
      'The revised engine runs with little room below the pressure limit. Which measurement directly tests the modeled peak?',
      'b',
      [
        'Read a gauge during the final cold compression.',
        'The cold gas at minimum volume has lower pressure than the hot gas at the same volume. Gauge and absolute readings also differ.',
      ],
      [
        'Record absolute pressure synchronized with minimum volume at the end of heating.',
        'The gas is hottest at the smallest volume just before expansion. That is where the model places peak absolute pressure.',
      ],
      [
        'Average absolute pressure across a complete loop.',
        'A short excursion above the limit can coexist with a low cycle average.',
      ],
    ),
  ],
  '10-04': [
    test(
      'The total meter reads high. What test determines whether the extra flow actually goes through the coolers?',
      'c',
      [
        'Compare total flow at two bypass settings while holding pump speed.',
        'A bypass can increase total flow while reducing both cooler flows. One total does not reveal the split.',
      ],
      [
        'Measure motor input power before and after the change.',
        'Power depends on both flow and head. It cannot determine which branch received the extra flow.',
      ],
      [
        'At fixed speed, record both cooler flows and the pump total as the bypass opens.',
        'The two readings test the cooler limits directly. Their sum subtracted from the total gives bypass flow.',
      ],
    ),
    test(
      'Cooler B runs short. How can you distinguish a blockage in B from a fall in the common driving head?',
      'a',
      [
        'Measure branch head drop and B flow together, then compare ΔH/Q² with the clean value.',
        'A loss of driving head alone leaves this coefficient unchanged in the model. A larger coefficient indicates extra branch resistance.',
      ],
      [
        'Record flow through cooler B at one pump setting.',
        'Lower head and higher resistance both reduce that one flow.',
      ],
      [
        'Measure pump discharge pressure relative to the room.',
        'One pressure relative to the room omits the return pressure and common line losses. The branch drop remains unknown.',
      ],
    ),
  ],
  '11-04': [
    test(
      'A fitted decay agrees with every sample. What extra evidence separates a mistaken heat capacity from a mistaken convection coefficient?',
      'b',
      [
        'Repeat the same unpowered cooldown from a higher initial temperature.',
        'The normalized decay still depends on hA/C. A new starting excess cannot separate those factors.',
      ],
      [
        'Start in equilibrium with the room and measure the initial slope after a known power step.',
        'At the first instant both modeled losses vanish. The initial slope is P/C, which tests heat capacity independently.',
      ],
      [
        'Collect more points from the same unpowered temperature record.',
        'Denser sampling may sharpen the decay rate, but the ratio hA/C still admits many pairs.',
      ],
    ),
    test(
      'The case passes at 180 s. Which test checks whether the one-temperature model hides a hot interior during longer operation?',
      'c',
      [
        'Repeat the 180 s test using a more precise case thermometer.',
        'The case can be measured very accurately while a large internal temperature difference persists.',
      ],
      [
        'Watch the outside temperature until it stops changing.',
        'A steady surface can still be cooler than the internal source. Measure both locations.',
      ],
      [
        'Log internal and case temperatures together through warm-up and sustained operation.',
        'A persistent difference reveals internal thermal resistance. The longer record also tests the steady-temperature assumption.',
      ],
    ),
  ],
  '12-04': [
    test(
      'The clearance model matches the four fitting points. Which check independently tests the differential expansion assumption?',
      'a',
      [
        'Measure gap changes on a separate pair of known dimensions at new temperatures within the range.',
        'New observations test the predicted slope independently of the four points used to select the coefficient.',
      ],
      [
        'Fit the same four changes again using smaller temperature increments in the model.',
        'Changing the evaluation grid adds no independent observation.',
      ],
      [
        'Measure the original fixture gap more precisely at 20 °C alone.',
        'Both models agree at their reference temperature. That one gap does not test a slope.',
      ],
    ),
    test(
      'Which observation addresses the new risk introduced by extending service to 75 °C?',
      'b',
      [
        'Repeat the original fixture check at 60 °C with a calibrated gauge.',
        'That improves an in-range reading. It cannot reveal a new response above 60 °C.',
      ],
      [
        'Soak an independent tight production pair at 75 °C and measure clearance and sliding force.',
        'This probes hot fit and function beyond the calibration range. Other tolerance combinations still need review.',
      ],
      [
        'Inspect the narrowest printed wall at room temperature.',
        'Wall thickness checks manufacturability. It supplies no new evidence on the hot sliding fit.',
      ],
    ),
  ],
}
