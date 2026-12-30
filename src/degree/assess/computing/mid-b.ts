import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Computing for engineers · Midterm B', minutes:100,
  description:'Use Python 3 semantics, with ordinary scalar arithmetic, lists and zero-based indices. Trace each update from the supplied state. Where a record is incomplete, keep the measured contribution distinct from what must be bounded.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A function accepts positive flow q in L/min and positive inside diameter d in mm. It must return mean speed in m/s for a full circular pipe. With pi from Python’s math module, which expression handles the units and geometry correctly?',
      correct:3,
      options:[
        {text:'(q / 60) / (pi * (d / 2000)**2)',feedback:'This converts minutes to seconds, but liters still need conversion to cubic meters.'},
        {text:'(q / 60000) / (pi * (d / 1000)**2)',feedback:'The length conversion gives the diameter in meters. Halve it before using the circle area formula.'},
        {text:'(q / 60000) / (pi * (d / 2000) * 2)',feedback:'Multiplication by two is different from raising the radius to the second power. This denominator has length units.'},
        {text:'(q / 60000) / (pi * (d / 2000)**2)',feedback:'The flow is in cubic meters per second and the radius is in meters before squaring.'},
      ],
      hint:'Write the required dimensions of the numerator and the denominator separately. Check what doubling the diameter should do.',
      solution:[
        {text:'A liter contributes one thousandth of a cubic meter and a minute contains sixty seconds. Halve the converted diameter to obtain radius.',math:String.raw`Q=q/60000,\qquad r=d/2000`},
        {text:'Speed equals volume per unit time divided by area.',math:String.raw`v=\frac{Q}{\pi r^2}=\frac{q/60000}{\pi(d/2000)^2}\ \mathrm{m/s}`},
        {text:'Check the diameter scaling at a fixed flow.',program:{source:'from math import pi\ndef speed(q, d):\n    return (q / 60000) / (pi * (d / 2000)**2)\n\nprint(round(speed(60, 20) / speed(60, 40), 3))',output:'4.0',explain:'This ratio tests the square. A separate known value in SI units is still needed to check the conversion factor.'}},
      ],
      check:'At the same flow, doubling diameter quadruples area and divides speed by four. A program that halves speed has only one diameter factor.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An encoder samples at 400 Hz for 61 recorded points indexed 0 through 60. A Python report takes x[3:58:6], meaning start at index 3, stop before index 58 and keep every sixth sample. What time separates the first and last retained points?',
      label:'Retained span', unit:'ms', value:135, abs:0.15,
      slips:[
        {value:150,feedback:'Ten retained samples define nine retained intervals. Counting ten gaps adds one interval that the window never observed.'},
        {value:137.5,feedback:'The exclusive stop need not be a retained index. Identify the last step of six actually inside the slice.'},
      ],
      hint:'List the retained indices or find the largest integer k with 3 + 6k < 58. Convert the endpoint index difference to elapsed time.',
      solution:[
        {text:'The admissible k values are 0 through 9, so the retained indices run from 3 to 57.',math:String.raw`i_{\rm last}=3+6(9)=57`},
        {text:'The 54 intervals at the original sample spacing each last 2.5 ms.',math:String.raw`\Delta t=(57-3)/400=0.135\ \mathrm s=135\ \mathrm{ms}`},
        {text:'Use the original indices as a checkable input list.',program:{source:'indices = list(range(61))[3:58:6]\nspan_ms = (indices[-1] - indices[0]) * 1000 / 400\nprint(len(indices), indices[-1], span_ms)',output:'10 57 135.0',explain:'The stop 58 does not appear in the list. Elapsed time uses the two selected endpoints.'}},
      ],
      check:'The retained sample interval is 15 ms. Nine such intervals give the same 135 ms span.',
    }},
    {week:'03',task:discrete({
      kind:'number',
      prompt:'An inspection routine classifies a feature as confirmed outside the inclusive specification [50, 70] μm only if every possible true value is outside it. Otherwise it reports either confirmed within or unresolved. The gauge error bound is ±2 μm. A missing value None gets its own category. How many entries in this list must be classified as confirmed outside?',
      math:String.raw`[47,\ 48,\ 49,\ 52,\ 68,\ 70,\ 71,\ 72,\ 74,\ \mathrm{None}]`,
      label:'Confirmed outside', unit:'', value:2, abs:0,
      slips:[
        {value:4,feedback:'A bound touching 50 or 70 μm still includes one permitted value. Equality does not give confirmed failure.'},
        {value:6,feedback:'Several indicated values outside the nominal band still admit a true value inside it. Test the whole uncertainty interval.'},
      ],
      hint:'For a low reading, test its highest possible true value. For a high reading, test its lowest possible true value.',
      solution:[
        {text:'Separate missing entries before arithmetic. An indicated value x fails only when the possible interval is disjoint from the permitted interval.',math:String.raw`x+2<50\quad\text{or}\quad x-2>70`},
        {text:'Only 47 and 74 qualify. Values 48 and 72 are unresolved because their intervals touch a permitted endpoint.'},
        {text:'Test strict exclusion, preserving the missing marker.',program:{source:'readings = [47, 48, 49, 52, 68, 70, 71, 72, 74, None]\noutside = []\nfor x in readings:\n    if x is None:\n        continue\n    if x + 2 < 50 or x - 2 > 70:\n        outside.append(x)\nprint(outside)',output:'[47, 74]',explain:'The two boundary-touch cases are intentionally absent from the outside list.'}},
      ],
      check:'The list contains two confirmed passes, two confirmed failures, five unresolved readings and one missing reading. These counts account for all ten entries.',
    },{count:['entry','entries','reading','readings']})},
    {week:'04',task:{
      kind:'number',
      prompt:'A pressure controller starts at 50 kPa. At each update, a command would remove half of the remaining gap to the 92 kPa target, but one update may add no more than 12 kPa. Before each update the controller stops if the gap is at most 3 kPa. What pressure is held when the controller first stops? Assume exact arithmetic and a cap of 20 updates.',
      label:'Held pressure', unit:'kPa', value:89.75, abs:0.035,
      slips:[
        {value:89.375,feedback:'This is the result of halving the gap without the step cap. Limit the first two pressure increments.'},
        {value:90.875,feedback:'That includes one extra update. Recheck the gap immediately after the first accepted state.'},
      ],
      hint:'Update from the old pressure each time. Compare the requested increment against the cap, then reevaluate the gap.',
      solution:[
        {text:'Initially half the gap is 21 kPa, and after the first move it is 15 kPa. Both exceed the cap.',math:String.raw`50\to62\to74\quad(\mathrm{kPa})`},
        {text:'Track the remaining gap. A gap larger than 24 kPa activates the cap. At 74 kPa the gap has fallen to 18 kPa, so each further update halves it until the pre-update test succeeds.',math:String.raw`g=92-p,\qquad g_{\rm next}=g-\min(12,g/2)`},
        {text:'The next three increments are 9, 4.50 and 2.25 kPa. The first state within 3 kPa of the target is 89.75 kPa.',math:String.raw`74\to83\to87.5\to89.75`},
        {text:'Trace the capped update and print the stopping residual.',program:{source:'p = 50.0\nmoves = 0\nwhile 92 - p > 3 and moves < 20:\n    p += min(12, (92 - p) / 2)\n    moves += 1\nprint(moves, p, 92 - p)',output:'5 89.75 2.25',explain:'The cap limits the change, while the residual controls acceptance. Their values have different roles.'}},
      ],
      check:'The prior state had a gap of 4.5 kPa. The final gap is 2.25 kPa, so the stop occurred at the first eligible state.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A function must return a new list of corrected positions in millimeters while leaving the original list intact for an audit. Each position x needs the same offset b added. Which implementation strategy satisfies this contract for any finite input list, including an empty list?',
      correct:1,
      options:[
        {text:'Set result = values. Add b to each result entry in place. Return result.',feedback:'Both names refer to the same list. Changing an element through result also changes values.'},
        {text:'Start with an empty list. Append x + b per pass. Return the list after the loop.',feedback:'The output has its own storage and a return after the loop handles an empty list correctly.'},
        {text:'Start with an empty list. Append x + b per pass. Return the list inside the loop.',feedback:'This stops after one sample. An empty list would also skip the return and yield None.'},
        {text:'Print x + b on each pass. Return the original list after the loop.',feedback:'The caller needs a corrected list as a value. Printed messages do not replace a return value.'},
      ],
      hint:'Trace the function on two readings, then on no readings. Inspect both the returned list and the original after the call.',
      solution:[
        {text:'The contract has two observable results. The returned sequence must contain all corrected values, and the caller’s original list must remain unchanged.'},
        {text:'Creating a new list before the loop avoids aliasing. Returning after the loop ensures that even an empty input produces a list.'},
        {text:'Compare the original, the return value and the empty case.',program:{source:'def correct(values, b):\n    result = []\n    for x in values:\n        result.append(x + b)\n    return result\n\nraw = [6, 9]\nfixed = correct(raw, -2)\nprint(raw, fixed, correct([], -2))',output:'[6, 9] [4, 7] []',explain:'The raw observations survive the calculation unchanged and can be checked again.'}},
      ],
      check:'Using a nonzero offset on two unequal readings catches early return and accidental mutation. An empty input checks that every legal path returns a list.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A cooling table gives steady outlet temperatures at four exact flow settings. The software interpolates linearly on adjacent rows. An independent check at 4 L/min measures 60.0 °C. Find the signed discrepancy, defined as measured temperature minus table prediction. Report a temperature difference.',
      math:String.raw`\begin{array}{c|rrrr}q\ (\mathrm{L/min})&1&3&7&10\\T\ ({}^\circ\mathrm C)&81&66&50&44\end{array}`,
      label:'Signed discrepancy', unit:'ΔK', value:-2, abs:0.003,
      slips:[
        {value:2,feedback:'The specified residual is measurement minus prediction. The measured outlet is cooler.'},
        {value:-6,feedback:'This compares with the lower-flow table row before interpolation. The measurement lies inside a segment.'},
      ],
      hint:'Use the two rows surrounding 4 L/min. Treat the check measurement as separate evidence when calculating the residual.',
      solution:[
        {text:'The check lies one quarter of the way from 3 to 7 L/min. The predicted temperature is one quarter of the 16-degree drop below 66 °C.',math:String.raw`T_{\rm pred}=66+\frac{4-3}{7-3}(50-66)=62^\circ\mathrm C`},
        {text:'The difference is signed. A Celsius interval has the same numerical size as a kelvin interval.',math:String.raw`r=60-62=-2.00\ \mathrm K`},
      ],
      check:'Adding the discrepancy back to the prediction gives the measured temperature. No absolute temperature offset belongs in this subtraction.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Two sensors start together on one exact clock and should report at integer multiples of 10 ms. Their separate files contain times A = [0, 10, 20, 40] and B = [0, 10, 30, 40] in milliseconds. A calculation needs simultaneous observed pairs. No interpolated values are permitted. What should the import routine do?',
      correct:2,
      options:[
        {text:'Match all four rows by position, pairing A at 20 ms with B at 30 ms.',feedback:'The third pair would match 20 ms to 30 ms, combining states from different instants.'},
        {text:'Pair 0 and 10 ms, then stop when the two timestamp lists diverge.',feedback:'The clock was shared and did not reset. The observed rows at 40 ms still align.'},
        {text:'Pair 0, 10 and 40 ms, leaving 20 and 30 ms unmatched.',feedback:'Exact timestamp matching retains every observed pair without silently inventing the absent readings.'},
        {text:'Pair all five times, counting the previous value at each gap as observed.',feedback:'A held value is a model of missing data. The calculation permits observed pairs only.'},
      ],
      hint:'Write the times side by side in increasing order and mark where both files contain an observation at exactly the same instant.',
      solution:[
        {text:'The shared start and common clock allow matching by the actual acquisition timestamp. The complete pairs occur only at 0, 10 and 40 ms.'},
        {text:'Keep the two unmatched observations in the raw record. The paired product can omit them and record why their companions were unavailable.'},
        {text:'Use a direct membership check for this short, unique timestamp list.',program:{source:'a = [0, 10, 20, 40]\nb = [0, 10, 30, 40]\npaired = [t for t in a if t in b]\nprint(paired)',output:'[0, 10, 40]',explain:'This trace assumes unique times within each file. Repeated timestamps would require a separate pairing rule.'}},
      ],
      check:'The overlap contains three pairs and two unpaired data points. Counting observations gives 2 × 3 + 2 = 8, matching the two input files.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A test rotor has mass moment of inertia 0.0800 kg·m². Its speed falls from 1800 rpm to 1200 rpm without reversing. A script reports the positive amount of rotational kinetic energy released. Find that amount using angular velocities in rad/s.',
      math:String.raw`E=\tfrac12 I\omega^2`,
      label:'Energy released', unit:'J', value:80*Math.PI**2, abs:0.85,
      slips:[
        {value:16*Math.PI**2,feedback:'This uses the square of the speed difference. Subtract the two squared speeds.'},
        {value:20,feedback:'The numerical frequencies are in revolutions per second. Include 2π radians per turn before squaring.'},
      ],
      hint:'Convert each speed to radians per second and evaluate both states independently. The release is the decrease in stored energy.',
      solution:[
        {text:'Divide the rpm readings by 60 to obtain 30 and 20 turns per second. Convert both angular speeds.',math:String.raw`\omega_1=60\pi,\qquad \omega_2=40\pi\quad(\mathrm{rad/s})`},
        {text:'The decrease in kinetic energy releases about 789.57 J. Keeping π in both angular speeds avoids rounding two large terms before subtracting.',math:String.raw`\Delta E_{\rm released}=0.0400[(60\pi)^2-(40\pi)^2]=80\pi^2\ \mathrm J`},
      ],
      check:'The speed ratio is 2/3, so the rotor retains 4/9 of its original kinetic energy. The released amount is the remaining 5/9.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A sampled signal toggles between active and idle. The state at each timestamp applies from that time until the next timestamp. For the complete interval 0 ≤ t < 45 ms, find the total active duration. A value of 1 means active. The final column marks the end of observation.',
      math:String.raw`\begin{array}{c|rrrrrr}t\ (\mathrm{ms})&0&4&15&20&38&45\\s&0&1&0&1&1&0\end{array}`,
      label:'Active duration', unit:'ms', value:36, abs:0.05,
      slips:[
        {value:27,feedback:'Twenty-seven milliseconds can result from equal weighting or assigning each gap to the right endpoint. Use actual widths and left states together.'},
        {value:29,feedback:'The final 7 ms interval begins in the active state. The last zero marks the end of observation.'},
      ],
      hint:'Pair each interval width with the state at its left endpoint. Do not add a duration for the endpoint itself.',
      solution:[
        {text:'The timestamp differences in milliseconds are 4, 11, 5, 18 and 7. Active intervals begin at 4, 20 and 38 ms.',math:String.raw`D=0(4)+1(11)+0(5)+1(18)+1(7)=36\ \mathrm{ms}`},
        {text:'The final recorded zero is outside any interval of positive observed duration. It contributes nothing.'},
        {text:'Use one fewer step than the number of timestamps.',program:{source:'time = [0, 4, 15, 20, 38, 45]\nstate = [0, 1, 0, 1, 1, 0]\nactive = 0\nfor i in range(len(time) - 1):\n    active += state[i] * (time[i+1] - time[i])\nprint(active)',output:'36',explain:'Using state[i+1] would assign the state at the right to the preceding interval.'}},
      ],
      check:'The idle intervals total 4 + 5 = 9 ms. Their sum with active time recovers all 45 ms.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A loop corrects a pressure estimate using p_new = p + α(target − p) with fixed target, exact arithmetic and nonzero initial error. The gain α equals 1.25. If the signed initial error is target − p = +16 kPa, what describes its subsequent behavior?',
      correct:0,
      options:[
        {text:'Each update reverses the error sign and quarters its magnitude.',feedback:'Subtract the update from the old error. The multiplier 1 − 1.25 is −0.25.'},
        {text:'Each update preserves the positive sign and quarters the error magnitude.',feedback:'A gain above one overshoots the target on every update.'},
        {text:'Each update increases the error magnitude by a factor of 1.25.',feedback:'The gain multiplies the correction added to p. The remaining error has a different multiplier.'},
        {text:'Each update reverses the error sign and keeps its 16 kPa magnitude.',feedback:'That pattern requires a multiplier of −1, corresponding to gain two.'},
      ],
      hint:'Write target − p_new in terms of target − p. Inspect the sign and magnitude of the multiplier separately.',
      solution:[
        {text:'The new error is the old error less the correction.',math:String.raw`e_{n+1}=e_n-\alpha e_n=-0.25e_n`},
        {text:'The ratio has magnitude below one and negative sign, so the sequence converges by alternating around the target.',math:String.raw`16,\quad-4,\quad1,\quad-0.25,\quad0.0625\quad(\mathrm{kPa})`},
      ],
      check:'The sign sequence alone cannot distinguish growth from decay. Compare successive magnitudes.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A pure helper advance(x_mm, pitch_mm, turns) returns the new position x_mm + pitch_mm × turns and never changes the caller’s inputs. A program starts with base = 12 mm. It saves a = advance(base, 2.5, 4), evaluates advance(a, 2.5, −2) without saving the return, then sets b = advance(a, 2.5, 1). What value is stored in b?',
      label:'Final stored position', unit:'mm', value:24.5, abs:0.02,
      slips:[
        {value:19.5,feedback:'That would follow if the reverse move were assigned back to a. The helper returns a new number and the middle result is discarded.'},
        {value:14.5,feedback:'The last call starts from the stored value of a. Use the result of the first move.'},
      ],
      hint:'List the names assigned after each call. A calculation that returns a scalar has no effect on a prior name unless the caller uses that result.',
      solution:[
        {text:'The first assignment stores the position after four turns. The next call computes a separate number.',math:String.raw`a=12+2.5(4)=22,\qquad 22+2.5(-2)=17`},
        {text:'The middle return has no destination. The last call therefore reads 22 as its input.',math:String.raw`b=22+2.5(1)=24.5\ \mathrm{mm}`},
        {text:'Trace the stored values rather than every intermediate result.',program:{source:'def advance(x_mm, pitch_mm, turns):\n    return x_mm + pitch_mm * turns\n\nbase = 12\na = advance(base, 2.5, 4)\nadvance(a, 2.5, -2)\nb = advance(a, 2.5, 1)\nprint(base, a, b)',output:'12 22.0 24.5',explain:'The helper returns a number. The unassigned call computes a value that is immediately discarded.'}},
      ],
      check:'The base, first stored result and last stored result remain separately available. Saving the second result back into a would change b by −5 mm.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A position file has valid readings of 2 mm at 100 ms and 8 mm at 140 ms. All intermediate samples are missing. The stage is known to satisfy |v| ≤ 250 mm/s on every motion segment. There is no acceleration limit and motion may reverse. Find the greatest possible total travel over the gap, consistent with the two endpoints. Allow piecewise constant velocity with instantaneous reversals.',
      label:'Maximum gap travel', unit:'mm', value:10, abs:0, context:'length limit',
      limitFeedback:{
        below:"A reversal can cover more distance. At the speed cap throughout, solve for two nonnegative leg lengths whose difference is the recorded displacement.",
        above:"Divide this distance by the speed cap. Even without time lost to reversals, the required duration exceeds the timestamp gap."
      },
      slips:[
        {value:6,feedback:'Six millimeters is the observed displacement and the minimum possible travel. A reversal could add travel.'},
        {value:16,feedback:'The speed bound limits total travel for the whole gap. It cannot be added on top of the displacement.'},
      ],
      hint:'The speed cap bounds the integral of speed over elapsed time. Demonstrate that a forward leg and a backward leg can reach this bound and still match the endpoint.',
      solution:[
        {text:'The gap lasts 0.040 s. The speed bound caps the path length.',math:String.raw`D\le250(0.040)=10\ \mathrm{mm}`},
        {text:'Check that reaching the speed bound throughout can also produce the required displacement. Call the forward and backward distances f and b. Travel adds them while the change in position subtracts them.',math:String.raw`f+b=10,\quad f-b=8-2=6\quad\Rightarrow\quad f=8,\ b=2\ \mathrm{mm}`},
        {text:'Take the stage 8 mm forward and then 2 mm back at the allowed speed. These legs require 32 and 8 ms.',math:String.raw`\Delta x=8-2=6\ \mathrm{mm},\qquad D=8+2=10\ \mathrm{mm}`},
      ],
      check:'The maximum is achievable only under the stated reversal model. A finite acceleration bound could require time below the speed cap.',
    }},
  ],
} satisfies Assessment
