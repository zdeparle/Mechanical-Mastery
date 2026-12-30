import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Computing for engineers · Midterm A', minutes:100,
  description:'Trace Python 3 expressions on paper. List indices start at zero and a slice excludes its stop. Keep full precision through physical calculations. The problems state how missing data, hard bounds and equality at a limit affect each decision.',
  questions:[
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A parts script starts from a 0.500 kg stock allowance. Each finished shim is a solid 40 mm by 30 mm rectangle, 1.50 mm thick. Its material density is 7800 kg/m³. One part is reserved for inspection and is included in the stock allowance. Ignoring scrap and cut width, how many other complete shims can ship?',
      label:'Shims available to ship', unit:'', value:34, abs:0,
      slips:[
        {value:35,feedback:'That is the total number of complete shims. The inspection piece also consumes stock.'},
        {value:36,feedback:'Rounding the stock-to-part ratio up can consume material that does not exist. Use whole parts and account for inspection.'},
      ],
      hint:'Convert all three dimensions to one length unit before finding the part mass. Division leaves a remainder that cannot make a whole part.',
      solution:[
        {text:'Every millimeter dimension contributes a factor of one thousandth to the product.',math:String.raw`m=7800(0.040)(0.030)(0.00150)=0.01404\ \mathrm{kg}`},
        {text:'Check the last whole-piece boundary using grams. The allowance covers 35 pieces but would fall short for a 36th. The inspection piece occupies one slot in that total.',math:String.raw`35(14.04)=491.40\ \mathrm g,\qquad36(14.04)=505.44\ \mathrm g`},
        {text:'Divide the available mass by mass per part and retain only complete pieces before reserving one.',math:String.raw`n=\left\lfloor0.500/0.01404\right\rfloor-1=35-1=34`},
        {text:'Use integer milligrams for the final stock count.',program:{source:'stock_mg = 500000\npart_mg = 14040\nprint(stock_mg // part_mg - 1)',output:'34',explain:'The whole-number quotient counts complete parts. Integer units also avoid rounding at a stock boundary.'}},
      ],
      check:'The 35 pieces together need 491.4 g. A thirty-sixth would raise demand to 505.44 g, beyond the allowance.',
    },{count:['shim','shims','part','parts']})},
    {week:'02',task:{
      kind:'number',
      prompt:'A position log in millimeters is x = [12, 7, 3, 9, 5, 2, 8]. The corresponding times in milliseconds are t = [0, 10, 25, 40, 60, 90, 100]. A Python report uses x[1:6] and t[1:6]. What signed mean velocity does that window imply? Use only the first and last retained observations.',
      label:'Window velocity', unit:'m/s', value:-0.0625, abs:0.00007,
      slips:[
        {value:0.011111111,feedback:'This treats index 6 as included. The slice stop is excluded.'},
        {value:-0.05,feedback:'The selected window starts at 10 ms and ends at 90 ms. Divide by their difference rather than the complete file duration.'},
      ],
      hint:'Write the indices retained by each slice. Subtract the two retained timestamps directly.',
      solution:[
        {text:'Indices 1 through 5 remain. The position changes from 7 to 2 mm during the interval from 10 to 90 ms.',math:String.raw`\Delta x=-5\ \mathrm{mm},\qquad\Delta t=80\ \mathrm{ms}`},
        {text:'A millimeter per millisecond is a meter per second. Direction matters for signed velocity.',math:String.raw`\bar v=-5/80=-0.0625\ \mathrm{m/s}`},
        {text:'Trace the two matching slices.',program:{source:'x = [12, 7, 3, 9, 5, 2, 8][1:6]\nt = [0, 10, 25, 40, 60, 90, 100][1:6]\nprint(len(x), (x[-1] - x[0]) / (t[-1] - t[0]))',output:'5 -0.0625',explain:'Five selected points define four intervals. Their elapsed times are uneven.'}},
      ],
      check:'The reversal inside the window increases travel but cannot change the signed endpoint difference.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A logger supplies a finite signed velocity, None for a missing reading or a nonfinite real for an instrument fault. An inspection branch must flag both kinds of invalid input before testing the velocity limits. It must accept negative velocities and zero as valid data. With isfinite imported from math, which Python condition safely selects exactly the invalid readings?',
      correct:0,
      options:[
        {text:'v is None or not isfinite(v)',feedback:'Python stops after a true first condition. Only numeric values reach isfinite, which rejects infinities and NaN.'},
        {text:'not isfinite(v) or v is None',feedback:'The first call attempts to interpret None as a number before the missing marker can be recognized.'},
        {text:'not v or not isfinite(v)',feedback:'The truth test catches zero along with None. A stationary machine would be flagged as faulty.'},
        {text:'v is None and not isfinite(v)',feedback:'When v is None the second operand is evaluated and fails. Nonfinite numeric readings also bypass it.'},
      ],
      hint:'Trace expression evaluation from left to right for None, 0.0, a negative finite speed and positive infinity.',
      solution:[
        {text:'A safe condition first isolates the nonnumeric marker. A true left operand of or skips the right operand, so None never reaches the numeric function.'},
        {text:'Trace zero as well as a missing value. For zero the left test is false and the right test becomes false because zero is finite. A truthiness test would incorrectly flag a stationary sensor.'},
        {text:'For all remaining values, isfinite distinguishes valid signed data from NaN and infinities. Negating it selects the invalid cases.'},
        {text:'Check the branch on five representative inputs.',program:{source:'from math import isfinite\nvalues = [None, 0.0, -3.0, float("inf"), float("nan")]\nbad = []\nfor v in values:\n    bad.append(v is None or not isfinite(v))\nprint(bad)',output:'[True, False, False, True, True]',explain:'The first and last two entries are invalid. Both real speeds pass this initial screen.'}},
      ],
      check:'Testing a valid zero alongside a missing reading catches the common error of relying on truthiness for instrument status.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A positioning loop starts at x = 0 mm with a signed force residual r = 98 − 8x N, using x in millimeters. At the top of the loop, stop if |r| ≤ 2.25 N. Otherwise add r/16 to x in millimeters, limiting the increment to the interval [−2, 2] mm, then recompute the residual. Use exact arithmetic here. How many updates are completed before the loop stops?',
      label:'Completed updates', unit:'', value:8, abs:0, discrete:{"count":["update","updates","iteration","iterations"]},
      slips:[
        {value:6, feedback:'Without the travel limit, each update halves the residual from the beginning. The first several requested moves exceed 2 mm.'},
        {value:9, feedback:'The loop permits equality at 2.25 N. It makes no further move after reaching that value.'},
        {value:5, feedback:'This counts the saturated moves only. The residual is still 18 N after the fifth move.'},
      ],
      hint:'Find the residual at which the proposed step first fits inside the travel limit. Treat the initial state as a test before any move.',
      solution:[
        {text:'While r exceeds 32 N the requested motion exceeds 2 mm. Each limited update removes 16 N of residual.', math:'98\\to82\\to66\\to50\\to34\\to18'},
        {text:'The residual then halves per move. Three more updates after the first five attain the inclusive limit.', math:'18\\to9\\to4.5\\to2.25'},
        {text:'Trace each residual at the top of the loop. The last line is a test of the stopping rule, with no additional update.', program:{"source":"x = 0.0\nupdates = 0\nwhile updates <= 20:\n    residual = 98 - 8*x\n    print(updates, f\"{residual:.2f}\")\n    if abs(residual) <= 2.25 or updates == 20:\n        break\n    x += max(-2.0, min(2.0, residual/16))\n    updates += 1","output":"0 98.00\n1 82.00\n2 66.00\n3 50.00\n4 34.00\n5 18.00\n6 9.00\n7 4.50\n8 2.25","explain":"The first five updates each reduce the residual by 16 N. Each later move halves it until the loop exits at equality."}},
      ],
      check:'At termination x = 11.96875 mm. Recomputing 98 − 8x gives 2.25 N.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A helper called rate(volume_l, time_s) must return mean flow in L/min using only its two arguments. Both arguments are finite numbers. Volume must be nonnegative and elapsed time must be positive. Invalid inputs must raise ValueError. Which suite of tests best distinguishes the intended behavior from a missing time conversion, an accidental ban on zero volume and acceptance of an invalid time?',
      correct:2,
      options:[
        {text:'Require zero flow and normal return at (0, 30) and (0, 60).',feedback:'Zero volume cannot expose a factor-of-sixty error and these tests never exercise invalid time.'},
        {text:'Require 1 L/min and normal return at (1, 60) and (2, 120).',feedback:'These valid cases check time conversion. Neither tests the zero-volume boundary or invalid duration.'},
        {text:'Require (3, 30) → 6, (0, 30) → 0 and the specified exception at (3, 0) and (3, −1).',feedback:'A nonzero rate exposes conversion, the zero case protects the allowed boundary and both invalid times test rejection.'},
        {text:'Require an exception of any type at (0, 0) and positive flow at (1, 1).',feedback:'An accidental division by zero would satisfy the first check. A positive rate in the wrong units would satisfy the second.'},
      ],
      hint:'Choose examples where a missing conversion changes the result, where zero is legal and where the requested exception is the only correct outcome.',
      solution:[
        {text:'A nonzero input in a fraction of a minute distinguishes per second from per minute.',math:String.raw`q=60V/t,\qquad q(3,30)=6\ \mathrm{L/min}`},
        {text:'A positive duration with zero volume must return zero. Zero or negative duration violates the contract and must raise the declared exception before division.'},
      ],
      check:'A separate negative-volume case would extend coverage of the complete input contract. The questions about time conversion and zero behavior are resolved by this suite.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An encoder lookup table lists travel in millimeters and increasing voltage in volts. The controller uses straight segments between successive rows. A reading of 2.30 V lies inside the table. Find the inferred travel. Voltage is monotone throughout the calibration range.',
      math:String.raw`\begin{array}{c|rrrr}x\ (\mathrm{mm})&0&4&9&15\\V\ (\mathrm V)&0.20&1.40&2.90&5.30\end{array}`,
      label:'Travel', unit:'mm', value:7, abs:0.008,
      slips:[
        {value:(2.30-.20)/(5.30-.20)*15,feedback:'This result uses the two ends of the entire table. Interpolate on the adjacent rows that contain 2.30 V.'},
        {value:3,feedback:'This is the distance from the lower bracket. Add the lower row’s travel to get the coordinate from zero.'},
      ],
      hint:'Locate the two adjacent voltage entries around the reading. Move the same fraction between their travel entries.',
      solution:[
        {text:'The relevant segment runs from (4, 1.40) to (9, 2.90). Compute the fraction using voltage differences.',math:String.raw`u=(2.30-1.40)/(2.90-1.40)=0.60`},
        {text:'Scale the travel interval and add the initial coordinate.',math:String.raw`x=4+0.60(9-4)=7.00\ \mathrm{mm}`},
      ],
      check:'Forward interpolation at 7 mm returns 2.30 V exactly. A nonmonotone voltage table could admit several answers.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A motor test logs four consecutive constant-power intervals, one average power per interval. The middle logger reports one missing value. Each interval duration is exact. The missing value is known only to lie from −30 to +80 W, inclusive. Find the smallest net energy compatible with the file. A negative power means energy returned to the source.',
      math:String.raw`\begin{array}{c|rrrr}\Delta t\ (\mathrm{ms})&100&200&50&150\\P\ (\mathrm W)&40&\text{missing}&-20&60\end{array}`,
      label:'Lower bound on energy', unit:'J', value:6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Even the strongest allowed return of energy leaves a larger net total. Use the missing interval’s lowest power and its own duration in seconds.",
        above:"This lower bound excludes a possible file. Put the missing power at its most negative allowed value and keep the signed contributions of all other intervals."
      },
      slips:[
        {value:12,feedback:'This is the verified subtotal. The missing interval can return energy and lower the net result.'},
        {value:28,feedback:'This uses the largest possible power during the missing interval. The question asks for the lower bound.'},
      ],
      hint:'Each value is already an interval average. Multiply it by its own duration and bound the missing contribution separately.',
      solution:[
        {text:'The observed durations convert to seconds. The signed subtotal includes the measured return.',math:String.raw`E_{\rm known}=40(0.100)-20(0.050)+60(0.150)=12\ \mathrm J`},
        {text:'The missing interval contributes at least −30 W for 0.200 s. The lower endpoint is attainable.',math:String.raw`E_{\min}=12+(-30)(0.200)=6\ \mathrm J`},
        {text:'Keep the missing row and accumulate both bounds.',program:{source:'duration_ms = [100, 200, 50, 150]\npower = [40, None, -20, 60]\nlow = high = 0.0\nfor ms, p in zip(duration_ms, power):\n    low += ms * (-30 if p is None else p) / 1000\n    high += ms * (80 if p is None else p) / 1000\nprint(low, high)',output:'6.0 28.0',explain:'Both lists are known to have four rows. When reading a real file, verify equal lengths before pairing columns.'}},
      ],
      check:'The full compatible range is 6 to 28 J. Its width equals the missing interval duration times the 110 W uncertainty span.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A Python list x contains n ≥ 2 positions. To obtain adjacent signed increments an engineer evaluates x[i] - x[i-1] for i in range(n). The code returns n values with no exception. What does this output represent?',
      correct:3,
      options:[
        {text:'Each value is a recorded interval since every sample index is visited.',feedback:'There are only n − 1 chronological intervals between n ordinary samples. The first evaluation needs inspection.'},
        {text:'The final increment subtracts the last position from itself, giving zero.',feedback:'At i = n − 1 the previous index is n − 2. Those are two distinct samples.'},
        {text:'The first subtraction uses an implicit zero before the start of the list.',feedback:'Python negative indices count back from the end of a nonempty list. No initial value is supplied.'},
        {text:'The first increment runs from the last sample back to the first.',feedback:'At i = 0, x[-1] is the final sample. Start at i = 1 to form the n − 1 observed increments.'},
      ],
      hint:'Evaluate the first subtraction by hand for three unequal positions. Compare the sum of increments with the measured endpoint change.',
      solution:[
        {text:'At i = 0 the left operand is the first sample and the right operand is the last. This artificial interval closes the record into a loop.'},
        {text:'The remaining n − 1 differences telescope to the intended endpoint change.',math:String.raw`\sum_{i=1}^{n-1}(x_i-x_{i-1})=x_{n-1}-x_0`},
        {text:'Compare both index ranges on an open path.',program:{source:'x = [5, 9, 6]\nwrong = [x[i] - x[i-1] for i in range(len(x))]\nright = [x[i] - x[i-1] for i in range(1, len(x))]\nprint(wrong, right)',output:'[-1, 4, -3] [4, -3]',explain:'The extra −1 closes the record. All three numbers are valid Python results, even though the first interval is fictitious.'}},
      ],
      check:'For a nonreturning trajectory the faulty list sums to zero. The correct list sums to the nonzero net displacement.',
    }},
    {week:'03',task:discrete({
      kind:'number',
      prompt:'A simulated interlock grants motion exactly when the true difference A − B between two position readings lies strictly above 10 μm and at or below 30 μm. The readings are integers in micrometers. Unknown errors in A and B are bounded in magnitude by 3 μm and 2 μm and can have opposite signs. How many distinct integer readings of the difference guarantee permission under the stated rule?',
      label:'Accepted integer differences', unit:'', value:10, abs:0,
      slips:[
        {value:11,feedback:'The lower physical boundary is strict. An indicated difference of 15 μm can correspond to exactly 10 μm and is excluded.'},
        {value:20,feedback:'This count uses the nominal limits directly. Reserve room on both sides for the possible difference error.'},
      ],
      hint:'Bound the error in the difference first. Require both endpoints of that interval to satisfy their respective comparison operators.',
      solution:[
        {text:'Opposite errors can change the difference by 5 μm. For indicated difference d the whole interval must fit.',math:String.raw`d-5>10,\qquad d+5\le30`},
        {text:'Check both boundaries explicitly. An indication of 15 could mean a true difference of 10, which fails. An indication of 25 could mean 30, which passes because the upper limit is inclusive.',math:String.raw`d>15,\qquad d\le25`},
        {text:'Thus d must be one of the integers from 16 through 25 inclusive.',math:String.raw`25-16+1=10`},
      ],
      check:'At d = 25 μm the upper endpoint equals the permitted 30 μm. At d = 15 μm the lower endpoint merely touches the forbidden lower limit.',
    },{count:['reading','readings','difference','differences']})},
    {week:'04',task:{
      kind:'choice',
      prompt:'An iteration seeks a force balance within 0.10 N. The update formula is x_new = x + α r(x), where r is the force residual. A tiny positive α yields a displacement change below 0.001 mm on the first update, but the new force residual is 28 N. How should the program classify this state?',
      correct:1,
      options:[
        {text:'Converged. The step is smaller than the displacement display can resolve.',feedback:'Display resolution is not the specified force tolerance. A tiny gain can hide a large imbalance.'},
        {text:'Unresolved. The step size masks a force error above tolerance.',feedback:'The new force imbalance is far above the stated limit. A small step alone does not certify a solution.'},
        {text:'Divergent. The first update leaves a force imbalance.',feedback:'A large remaining residual after one step alone does not establish a diverging sequence. Compare successive values.'},
        {text:'Converged once a smaller gain makes the displayed step zero.',feedback:'That can freeze the state while the original force equation remains unsatisfied.'},
      ],
      hint:'Name the quantity the specification bounds and compare its units with the units of the update test.',
      solution:[
        {text:'The allowed force imbalance is 0.10 N. The reported state exceeds that tolerance by a factor of 280.',math:String.raw`28/0.10=280`},
        {text:'A displacement update can be arbitrarily small when the gain is small. Keep an explicit force check and report stalled or capped runs separately from solved runs.'},
      ],
      check:'A direct substitution into the unmodified force law provides an independent check even when two successive displayed positions agree.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A pump model has a helper that returns hydraulic power in watts from pressure rise in kPa and volume flow in L/min. A second helper returns electrical input in watts for a stated output-to-input efficiency. For a rise of 240 kPa at 18.0 L/min and efficiency 0.750, find the electrical input. Assume steady operation and no other losses outside that efficiency.',
      label:'Electrical power', unit:'W', value:96, abs:0.1,
      slips:[
        {value:54,feedback:'This multiplies hydraulic power by efficiency. The input must supply hydraulic output plus losses.'},
        {value:5760,feedback:'The pressure and liter prefixes cancel, but the flow still needs conversion from minutes to seconds.'},
      ],
      hint:'Evaluate the hydraulic output first. Check the meaning of the efficiency ratio before calling the second helper.',
      solution:[
        {text:'One kilopascal times one liter is one joule. Convert the time denominator to seconds.',math:String.raw`P_{\rm hyd}=240(18)/60=72\ \mathrm W`},
        {text:'Efficiency is delivered power divided by electrical input.',math:String.raw`P_{\rm in}=P_{\rm hyd}/\eta=72/0.750=96\ \mathrm W`},
        {text:'Trace the two return values for these valid inputs.',program:{source:'def hydraulic_w(rise_kpa, flow_l_min):\n    return rise_kpa * flow_l_min / 60\n\ndef input_w(output_w, efficiency):\n    if not 0 < efficiency <= 1:\n        raise ValueError("efficiency")\n    return output_w / efficiency\n\np = hydraulic_w(240, 18)\nprint(p, input_w(p, 0.75))',output:'72.0 96.0',explain:'Each function returns a quantity in watts. The second helper receives the first result directly.'}},
      ],
      check:'The difference is 24 W of losses. Setting efficiency to one would make the second helper return exactly its first argument.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A lookup interpolates a pressure at flow 3 L/min from adjacent rows at 2 and 6 L/min. Every recorded endpoint pressure can be wrong by at most 0.30 kPa. The true pressure curve is twice differentiable with second derivative bounded in magnitude by 0.400 kPa per (L/min)². Using the pointwise linear interpolation bound shown, find the combined worst-case error allowance for this prediction. Flow coordinates are exact.',
      math:String.raw`|p(q)-p_{\rm exact\ line}(q)|\le\tfrac12M|(q-a)(q-b)|`,
      label:'Pressure allowance', unit:'kPa', value:0.9, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The endpoint errors can point the same way as the curvature error. Add the weighted data allowance to the curvature term at the requested flow.",
        above:"This is more allowance than the stated bound requires. Use the two actual distances from the query to the endpoints and check that the endpoint weights add to one."
      },
      slips:[
        {value:0.6,feedback:'This is the pointwise curvature allowance. Also account for movement of the interpolated line due to measurement error.'},
        {value:1.1,feedback:'That uses the midpoint curvature allowance. Here the query is only one quarter of the way across the interval.'},
      ],
      hint:'The endpoint errors enter through the interpolation weights. Their worst signed combination can reinforce the departure from the true line.',
      solution:[
        {text:'The point lies one quarter of the way from 2 to 6. The interpolation forms the same weighted average of the endpoint errors. Because both weights are positive and sum to one, equal endpoint bounds survive unchanged.',math:String.raw`\delta p_{\rm line}=\tfrac34\delta p_2+\tfrac14\delta p_6`},
        {text:'At q = 3 the two weights are 0.75 and 0.25. Both endpoint errors may point the same way.',math:String.raw`E_{\rm data}\le0.75(0.30)+0.25(0.30)=0.30\ \mathrm{kPa}`},
        {text:'Use the actual distances from the query to the endpoints. Add the absolute allowances because their signs could agree.',math:String.raw`E\le0.30+\tfrac12(0.400)(1)(3)=0.90\ \mathrm{kPa}`},
      ],
      check:'At an endpoint the curvature part vanishes but the 0.30 kPa data allowance remains. At the midpoint the total allowance reaches 1.10 kPa.',
    }},
  ],
} satisfies Assessment
