import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Computing for engineers · Final A', minutes:160,
  description:'Use Python 3 scalar semantics and the stated physical units. Check the order of operations and write down intermediate states before rounding. A software tolerance, an instrument error bound and a physical requirement play different roles.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A regression test compares a positive predicted force p against 400 N with the rule shown. It uses relative tolerance 0.005 and absolute tolerance 1.50 N. Treat the comparison as a mathematical inequality on real numbers. Find the greatest prediction that passes, to the nearest 0.001 N.',
      math:String.raw`|p-400|\le\max\!\left(0.005\max(|p|,400),1.50\right)`,
      label:'Upper passing value', unit:'N', value:400/.995, abs:0.0006,
      slips:[
        {value:402,feedback:'The relative allowance uses the larger magnitude. Above 400 N the prediction itself sets the scale.'},
        {value:401.5,feedback:'The absolute allowance is only one candidate. Compare it with the relative allowance at 400 N.'},
      ],
      hint:'The upper edge has p ≥ 400. Resolve both maxima in that part of the number line before solving for p.',
      solution:[
        {text:'For p at least 400 N the relative allowance is at least 2 N. It controls over the absolute allowance.',math:String.raw`p-400\le0.005p`},
        {text:'At the upper endpoint, p itself sets the scale for the relative test. Collect terms in p before solving. Replacing p by 400 in the allowance would impose a tighter comparison.',math:String.raw`p-0.005p\le400\quad\Rightarrow\quad0.995p\le400`},
        {text:'The threshold appears on both sides of the inequality.',math:String.raw`p\le\frac{400}{0.995}=402.010050\ldots\ \mathrm N`},
        {text:'Test the two neighboring millinewton values.',program:{source:'from math import isclose\nfor_test = [402.010, 402.011]\nprint([isclose(p, 400, rel_tol=0.005, abs_tol=1.50) for p in for_test])',output:'[True, False]',explain:'These points lie on opposite sides of the real threshold. Neither relies on exact representation of the boundary itself.'}},
      ],
      check:'A prediction of 402.010 N passes, while 402.011 N fails. This numerical regression rule says nothing about a product’s allowable force.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A rigid platform has two ideal load cells under it at x = 0 and x = 0.60 m. They can push upward only. The software returns a solution of the following system for the force vector, ordered left then right. What should a trustworthy report say about the support model? The first row has units N and the second N·m.',
      math:String.raw`\begin{bmatrix}1&1\\0&0.60\end{bmatrix}\begin{bmatrix}L\\R\end{bmatrix}=\begin{bmatrix}200\\150\end{bmatrix}`,
      correct:2,
      options:[
        {text:'The two equations balance, so the support arrangement is feasible.',feedback:'Zero algebraic residual does not guarantee that each contact can deliver its required direction.'},
        {text:'The zero in the moment row makes the support equations singular.',feedback:'The diagonal entries are both nonzero. The second row determines R before the first determines L.'},
        {text:'The equations require the left support to pull down on the platform.',feedback:'The moment row requires 250 N at the right. The left force would have to pull down with 50 N.'},
        {text:'The negative reaction can be clipped to zero while retaining the other force.',feedback:'Clipping one reaction without changing the model violates vertical force balance. Reconsider contact or restraint.'},
      ],
      hint:'Solve the moment row first. Then test each recovered reaction against the unilateral contact restriction.',
      solution:[
        {text:'The matrix is invertible. The moment row fixes the right force and the force row fixes the left.',math:String.raw`R=150/0.60=250\ \mathrm N,\qquad L=200-250=-50\ \mathrm N`},
        {text:'The computed negative reaction requires a downward hold at the left cell. The model excludes that action. Reassess the load position or restraint before predicting a static state.'},
      ],
      check:'The implied line of action is at 150/200 = 0.75 m. It lies beyond the support interval, confirming the contact failure.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A flow calculation accepts 18.0 L/min of a liquid with density 850 kg/m³ and specific heat 2.10 kJ/(kg·K). The liquid gains 8.00 K at steady flow. Estimate the thermal power absorbed in watts. Assume no phase change and constant properties.',
      math:String.raw`\dot Q=\dot m c_p\Delta T`,
      label:'Thermal power', unit:'W', value:4284, abs:4,
      slips:[
        {value:4.284,feedback:'This is the numerical value in kilowatts. Convert the heat capacity from kilojoules if reporting bare watts.'},
        {value:257040,feedback:'The flow meter reports per minute. Divide the mass throughput by sixty to obtain kilograms per second.'},
      ],
      hint:'Separate conversion of volume rate to mass rate from conversion of heat capacity to joules per kilogram per kelvin.',
      solution:[
        {text:'Multiply the volumetric flow in cubic meters per second by density.',math:String.raw`\dot m=850\frac{18(10^{-3})}{60}=0.255\ \mathrm{kg/s}`},
        {text:'The heat capacity is 2100 J/(kg·K). Temperature rise is an interval.',math:String.raw`\dot Q=0.255(2100)(8.00)=4284\ \mathrm W`},
      ],
      check:'Each kilogram absorbs 16.8 kJ. Just over one quarter of a kilogram per second therefore absorbs just over 4.2 kW.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A bracket solver starts with [1, 4] mm and the continuous force residual shown, with x entered in millimeters. It tests a midpoint and retains the half whose endpoints have opposite signs. After exactly three such updates it returns the center of the remaining bracket. Find that returned value.',
      math:String.raw`r(x)=45-2x-3x^2\quad(\mathrm N)`,
      label:'Returned displacement', unit:'mm', value:3.4375, abs:0.0004,
      slips:[
        {value:3.625,feedback:'This is the last tested midpoint. After the third update that point is a bracket endpoint.'},
        {value:3.25,feedback:'This is the lower endpoint after three updates. The solver returns the center of the retained interval.'},
      ],
      hint:'Keep the left and right endpoint values after every sign test. The returned midpoint is calculated after the third pair has been stored.',
      solution:[
        {text:'The residual decreases for x positive. The first two probes have positive residuals, and the third has negative residual.',math:String.raw`[1,4]\to[2.5,4]\to[3.25,4]\to[3.25,3.625]`},
        {text:'Average the final endpoints.',math:String.raw`x_{\rm out}=(3.25+3.625)/2=3.4375\ \mathrm{mm}`},
        {text:'Use the known residual ordering for this bracket.',program:{source:'def residual(x):\n    return 45 - 2*x - 3*x*x\n\na, b = 1.0, 4.0\nfor _ in range(3):\n    m = (a + b) / 2\n    if residual(m) > 0:\n        a = m\n    else:\n        b = m\nprint(a, b, (a + b) / 2)',output:'3.25 3.625 3.4375',explain:'A general solver would check both initial endpoint signs and stop immediately on an exact root.'}},
      ],
      check:'The interval width is 3/8 mm, so the returned estimate is within 0.1875 mm of the root. The exact positive root lies near 3.554 mm.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A scanner samples a perfectly quadratic position law x(t) = 2t² + t meters at t = 0, 0.08 and 0.20 s. An implementation calls the slope between the outer points the velocity at the middle observation. How should an independent test interpret that result?',
      correct:0,
      options:[
        {text:'The secant gives v(0.10 s), which is 0.08 m/s above v(0.08 s).',feedback:'The outer secant is centered at the midpoint of its times. A quadratic has an exactly linear velocity.'},
        {text:'The secant gives v(0.08 s), midway through the sample list.',feedback:'Equal counts of observations on each side do not establish symmetric timing.'},
        {text:'The secant gives v(0.20 s), the speed at the final observation.',feedback:'That would assign an interval average to the endpoint of an accelerating trajectory.'},
        {text:'The secant falls below v(0.08 s), pulled down by the early slow motion.',feedback:'Secant bias depends on time placement and curvature. Here the center of the used interval occurs later.'},
      ],
      hint:'Compute the secant explicitly, then compare it with the exact derivative at the middle observation and at the time midpoint.',
      solution:[
        {text:'The outer points differ by 0.280 m over 0.200 s.',math:String.raw`v_{\rm sec}=0.280/0.200=1.40\ \mathrm{m/s}`},
        {text:'Compare this with v(t) = 4t + 1. The two candidate times have different velocities.',math:String.raw`v(0.10)=1.40,\qquad v(0.08)=1.32\ \mathrm{m/s}`},
      ],
      check:'Retaining only file indices would hide the 0.02 s timing offset. A quadratic test is enough to expose the error.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A tank level h starts at 0.500 m. The model gives a level rate of 1 − h/4 in m/s when h is entered in meters. Integrate with forward Euler at a 1.00 s step. Estimate when the numerical level first reaches 2.00 m by drawing a straight line between the two Euler states that bracket the event.',
      label:'Euler event time', unit:'s', value:1+20/21, abs:0.002,
      slips:[
        {value:2,feedback:'The state first exceeds the threshold at this sample. Interpolate between the two states to estimate the event time.'},
        {value:1.5/.875,feedback:'The initial rate decreases as the level rises. Use a new rate at the start of the second interval.'},
      ],
      hint:'Compute one Euler state at a time using the old level. On the crossing step, divide the level still needed by that step’s level change.',
      solution:[
        {text:'The first sample after launch is below 2 m. The next sample lies above it.',math:String.raw`h_1=0.500+0.875=1.375,\qquad h_2=1.375+0.65625=2.03125\ \mathrm m`},
        {text:'Interpolate the crossing within the second one-second interval.',math:String.raw`t_*=1+\frac{2.000-1.375}{2.03125-1.375}(1)=1+\frac{20}{21}\approx1.95238\ \mathrm s`},
        {text:'Separate the state update from the interpolation.',program:{source:'h, t, dt = 0.5, 0.0, 1.0\nfor _ in range(10):\n    new = h + dt * (1 - h/4)\n    if h < 2 <= new:\n        event = t + dt * (2 - h) / (new - h)\n        break\n    h, t = new, t + dt\nprint(round(event, 5))',output:'1.95238',explain:'The bracket retains the old state and its time until the event fraction is known.'}},
      ],
      check:'The reported time lies strictly between 1 and 2 s. It is an event estimate on the computed path, and a step refinement can move it.',
    }},
    {week:'02',task:discrete({
      kind:'number',
      prompt:'A binary input log is [1, 1, 0, 1, 0, 0, 1, 1, 0, 1]. Count rising edges using only recorded pairs. A high first sample carries no information about the pre-record state. A high level lasting several rows counts only once when entered.',
      label:'Observed rising edges', unit:'', value:3, abs:0,
      slips:[
        {value:4,feedback:'This includes the initial high segment. A rising edge requires a preceding recorded zero.'},
        {value:6,feedback:'This counts the high samples. Only a change from low to high constitutes a rising edge.'},
      ],
      hint:'Begin the scan at the second recorded sample. Establish both the previous and current value for each candidate transition.',
      solution:[
        {text:'The first high pair has no recorded low before it. At zero-based indices 3, 6 and 9 the previous entry is 0 and the current entry is 1.'},
        {text:'An indicator for each observed transition gives the count.',math:String.raw`N=\sum_{i=1}^{9}\mathbf1\{s_{i-1}=0,\ s_i=1\}=3`},
        {text:'Print the event indices as well as the count.',program:{source:'state = [1, 1, 0, 1, 0, 0, 1, 1, 0, 1]\nhits = []\nfor i in range(1, len(state)):\n    if state[i-1] == 0 and state[i] == 1:\n        hits.append(i)\nprint(hits, len(hits))',output:'[3, 6, 9] 3',explain:'The recorded pairs alone establish these events. A transition before the file began is unobserved.'}},
      ],
      check:'The signal begins and ends high. The three rising edges match the three observed falling edges.',
    },{count:['edge','edges','rising edges']})},
    {week:'13',task:{
      kind:'choice',
      prompt:'A load-cell calibration was fitted to twelve reference levels. A separate complete sweep was held back. After inspecting the held-back residuals the analyst used those values to choose one of five polynomial orders. What is the most defensible next step before quoting an independent error estimate for the chosen model?',
      correct:3,
      options:[
        {text:'Use the sweep that selected the order to report the winning error.',feedback:'Those observations affected model selection. The chosen order depends on the errors observed on that sweep.'},
        {text:'Use the pooled records to refit the model and report the minimum error.',feedback:'An in-sample error can improve by fitting fluctuations that will not repeat in new data.'},
        {text:'Use the selection sweep to remove mean bias and report residual scatter.',feedback:'Using that sweep to adjust the offset gives it another role in model development and removes a possible systematic error.'},
        {text:'Use a fresh sweep to evaluate the fixed model by a prespecified metric.',feedback:'The previous sweep served as validation for the order. A new independent run can assess the frozen choice.'},
      ],
      hint:'Ask whether any decision about the final predictor depended on the observations being advertised as an independent check.',
      solution:[
        {text:'Choosing the order after seeing those residuals transfers information from the held-back sweep into the final model, even when the fit coefficients used different observations.'},
        {text:'Record the selected order, coefficients, valid range and metric before collecting or unsealing the next check. Evaluate the frozen model once on that check and report any systematic residual pattern.'},
      ],
      check:'A repeat sweep should cover the intended operating range. Withholding one row from each cluster of near-duplicate readings tests a weaker form of generalization.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A quality screen accepts a flow ratio q_out/q_in only when every value consistent with the hard error bounds is at least 0.92. The inlet reads 50.0 L/min with error bounded by ±0.50 L/min. The outlet reading has error bounded by ±0.25 L/min. Both rates are positive and the errors may vary independently. What is the least indicated outlet reading that guarantees acceptance? Treat readings as continuous.',
      label:'Required outlet reading', unit:'L/min', value:46.71, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The actual outlet could be below its indication while the inlet exceeds its own. Check the ratio at that corner of the error bounds.",
        above:"This indication leaves margin even for the lowest outlet and highest inlet. Reduce it until the worst ratio just meets the criterion."
      },
      slips:[
        {value:46,feedback:'This ratio uses only the indicated values and leaves no allowance for either error.'},
        {value:46.21,feedback:'This subtracts the outlet error when solving for the required indication. Ensure its lowest possible true value meets the ratio.'},
      ],
      hint:'Minimize the possible ratio for a fixed display by choosing the adverse endpoint of each interval.',
      solution:[
        {text:'The ratio decreases with a smaller numerator and larger positive denominator. Write the requirement for indicated outlet q.',math:String.raw`\frac{q-0.25}{50+0.50}\ge0.92`},
        {text:'Solve for the display value. The inclusive limit admits equality.',math:String.raw`q\ge0.92(50.50)+0.25=46.71\ \mathrm{L/min}`},
      ],
      check:'At the boundary the lowest outlet is 46.46 L/min and the highest inlet is 50.50 L/min. Their ratio is exactly 0.92.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'An actuator completes a cycle with no net change in stored energy. Each column gives duration and interval-average power. Electrical power is positive into the actuator. Mechanical power is positive out to the load. Both channels use the same timebase. Find net mechanical work delivered divided by net electrical energy imported, expressed as a percentage. Preserve the return interval with its sign.',
      math:String.raw`\begin{array}{c|rrr}\Delta t\ (\mathrm s)&3&2&2\\P_{\rm elec}\ (\mathrm W)&300&100&-50\\P_{\rm mech}\ (\mathrm W)&220&75&-80\end{array}`,
      label:'Net cycle ratio', unit:'%', value:65, abs:0.06,
      slips:[
        {value:810/1100*100,feedback:'This compares the two forward operating segments only. Include the interval of reverse energy transfer in both signed totals.'},
        {value:81,feedback:'This gives credit for returned electrical energy while ignoring mechanical energy supplied back to the actuator.'},
      ],
      hint:'Compute each port’s signed energy separately using the interval durations. Then form one ratio of the totals.',
      solution:[
        {text:'Electrical return reduces total import. Mechanical input from the load reduces net delivered work.',math:String.raw`E_e=300(3)+100(2)-50(2)=1000\ \mathrm J,\qquad W_m=220(3)+75(2)-80(2)=650\ \mathrm J`},
        {text:'Both net totals remain positive, so the specified directional ratio is defined.',math:'\\frac{W_m}{E_e}=\\frac{650}{1000}=0.650=65.0\\%'},
        {text:'Accumulate both ports over the same intervals.',program:{source:'dt = [3, 2, 2]\nelec = [300, 100, -50]\nmech = [220, 75, -80]\n\ndef energy(power, duration):\n    if len(power) != len(duration):\n        raise ValueError("unaligned")\n    return sum(p*t for p, t in zip(power, duration))\n\ne, w = energy(elec, dt), energy(mech, dt)\nprint(e, w, round(100*w/e, 1))',output:'1000 650 65.0',explain:'The sign convention is the same for every row. Duration multiplies power before any ratio is computed.'}},
      ],
      check:'The cycle balance leaves 350 J after net mechanical output. The interval differences of 240, 50 and 60 J add to that total. Any one interval could also change the energy stored in the actuator.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A solver may perform at most 20 updates. The first 19 states after updating all fail the residual test. Update 20 produces a residual exactly equal to the allowed inclusive limit. One implementation declares failure whenever its counter equals 20. What should a corrected implementation report for this run?',
      correct:1,
      options:[
        {text:'Failure after 20 updates. The cap has been reached.',feedback:'The cap permits the twentieth update. There is no reason to discard an acceptable result from it.'},
        {text:'Success after 20 updates. The last state qualifies.',feedback:'The final updated state satisfies the inclusive limit. Checking that state distinguishes a valid last step from a capped failure.'},
        {text:'Success after 19 updates. Check before incrementing the count.',feedback:'The nineteenth updated state was explicitly outside the allowed tolerance. Count completed state changes.'},
        {text:'Undecided after 20 updates. Another improvement is required.',feedback:'Equality meets the stated condition and an extra update would exceed the allowed work.'},
      ],
      hint:'Separate permission for another update from acceptance of the state already reached. Check the comparison at equality.',
      solution:[
        {text:'The counter controls whether another change is permitted. Acceptance is determined by the finite residual at the final state.'},
        {text:'The twentieth update is allowed and its result meets the physical criterion.',math:String.raw`n=20,\qquad |r_{20}|=r_{\rm tol}\ \Rightarrow\ |r_{20}|\le r_{\rm tol}`},
      ],
      check:'A companion test with the same counter and a residual just above the bound should report unresolved. It guards against the opposite mistake.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A cable of straight run L has a small transverse offset h. Assume 0 < h ≪ L and that all products are representable in the working floating-point range. Which expression is algebraically exact and avoids subtracting nearly equal quantities?',
      math:String.raw`\Delta=\sqrt{L^2+h^2}-L`,
      correct:0,
      options:[
        {text:'h² divided by (√(L² + h²) + L)',feedback:'Multiplying by the conjugate reduces the numerator exactly to h². The denominator is a sum of positive lengths.'},
        {text:'hL divided by (√(L² + h²) + L)',feedback:'The exact squared-length difference is h². Substituting hL would change the small-offset scaling.'},
        {text:'h² divided by 2L',feedback:'This is the leading small-offset approximation. It omits higher-order terms for nonzero h.'},
        {text:'((L² + h²) − L²) divided by (√(L² + h²) + L)',feedback:'The numerator now subtracts nearly equal squares. When h² is small enough to vanish on addition to L², this path returns zero.'},
      ],
      hint:'Multiply the expression by a fraction equal to one so that the difference of two lengths becomes a difference of squares.',
      solution:[
        {text:'Use the positive conjugate in the numerator and denominator.',math:String.raw`\Delta=\frac{(\sqrt{L^2+h^2}-L)(\sqrt{L^2+h^2}+L)}{\sqrt{L^2+h^2}+L}`},
        {text:'The numerator simplifies symbolically before evaluation.',math:String.raw`\Delta=\frac{h^2}{\sqrt{L^2+h^2}+L}`},
        {text:'Try an intentionally extreme numerical case with ordinary Python floating point.',program:{source:'from math import sqrt\nL, h = 1e8, 1.0\ns = sqrt(L*L + h*h)\nprint(s - L, h*h / (s + L))',output:'0.0 5e-09',explain:'The direct expression has rounded to zero. Evaluating the positive numerator separately preserves the first nonzero term.'}},
      ],
      check:'For a very small offset the result scales approximately with h². A doubled offset should produce about four times the extra length.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A helper net(tau, bias, limit) first subtracts bias from the input torque tau, then clips the signed result to the closed interval [−limit, limit]. All three arguments are in N·m and limit is positive. A second helper multiplies net torque by the angular velocity in rad/s. Find the signed power returned from tau = −16, bias = +2, limit = 15 and angular velocity −3.00 rad/s.',
      label:'Signed power', unit:'W', value:45, abs:0.05,
      slips:[
        {value:-45,feedback:'The limited torque and the angular velocity are both negative. Their product is positive.'},
        {value:54,feedback:'This uses the bias-corrected torque before enforcing the limit. Return the clipped value to the power calculation.'},
      ],
      hint:'Write down the value returned from the first helper. The second helper receives that value even though the earlier intermediate is different.',
      solution:[
        {text:'Bias correction moves the negative input farther from zero. The specified interval clips it at the lower endpoint.',math:String.raw`-16-2=-18,\qquad \tau_{\rm net}=\max(-15,\min(15,-18))=-15\ \mathrm{N\,m}`},
        {text:'Use signed torque and signed angular velocity.',math:String.raw`P=\tau_{\rm net}\omega=(-15)(-3.00)=45\ \mathrm W`},
        {text:'Trace the return through both helpers.',program:{source:'def net(tau, bias, limit):\n    if limit <= 0:\n        raise ValueError("limit")\n    return max(-limit, min(limit, tau - bias))\n\ndef power(torque, omega):\n    return torque * omega\n\nprint(power(net(-16, 2, 15), -3.0))',output:'45.0',explain:'Clipping before subtracting bias would break the specified order and could return torque outside the declared interval.'}},
      ],
      check:'The torque magnitude cannot exceed 15 N·m. At this speed, 45 W is the largest possible power magnitude returned by the second helper.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An insulated steady mixer combines water from two lines at 20 °C and 65 °C. The outlet must deliver 2.40 kg/s at 35 °C. Assume identical constant specific heat, complete mixing, no phase change and no other energy transfer. The matrix uses unknown order [cold, hot]. Find the hot mass flow.',
      math:String.raw`\begin{bmatrix}1&1\\20&65\end{bmatrix}\begin{bmatrix}\dot m_c\\\dot m_h\end{bmatrix}=\begin{bmatrix}2.40\\2.40(35)\end{bmatrix}`,
      label:'Hot flow', unit:'kg/s', value:0.8, abs:0.0007,
      slips:[
        {value:1.6,feedback:'This is the cold-line mass flow. Read the second component of the ordered solution.'},
        {value:1.2,feedback:'Equal flows yield the midpoint temperature of 42.5 °C, warmer than the target.'},
      ],
      hint:'Subtract twenty times the mass row from the temperature-weighted row. Then check both balances using the original matrix.',
      solution:[
        {text:'The energy equation uses a common reference and cancels the common heat capacity. Eliminate the cold flow.',math:String.raw`(65-20)\dot m_h=2.40(35-20)=36`},
        {text:'Divide by the inlet temperature difference.',math:String.raw`\dot m_h=36/45=0.800\ \mathrm{kg/s},\qquad \dot m_c=1.600\ \mathrm{kg/s}`},
      ],
      check:'The weighted outlet temperature is (20 × 1.6 + 65 × 0.8)/2.4 = 35 °C, and both flows are positive.',
    }},
    {week:'10',task:{
      kind:'choice',
      prompt:'A controller reports a signed residual of −2 N for x < 3 mm and +1 N for x ≥ 3 mm. Bisection begins at [0, 5] mm. The bracket narrows rapidly and keeps opposite signs at its ends. What result is justified for this exact model?',
      correct:3,
      options:[
        {text:'The limiting bracket identifies a root at 3 mm.',feedback:'At 3 mm the stated residual is +1 N. Check whether any input actually returns zero.'},
        {text:'The midpoint residual tends to zero as the interval shrinks.',feedback:'The residual magnitude never falls below one anywhere in this model.'},
        {text:'Higher numerical precision will produce a zero residual.',feedback:'Finite precision is not the cause of this gap in the range. The model is discontinuous.'},
        {text:'The limiting bracket locates the jump past zero at 3 mm.',feedback:'A sign bracket establishes a root for a continuous residual. Here the two branches leave a jump over zero.'},
      ],
      hint:'List the set of possible residual values. Compare the assumptions of the sign-change argument with the actual branch definition.',
      solution:[
        {text:'The function has only two possible numerical output values. Neither is zero.',math:String.raw`r([0,5])=\{-2,1\}\ \mathrm N`},
        {text:'Each sign test retains the discontinuity, so a narrow interval locates the switching threshold. The continuity argument for an equilibrium does not apply.'},
      ],
      check:'A residual requirement below 1 N would fail at every candidate. Report a threshold interval separately if the switch location is useful.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A centered difference uses positions at t − h and t + h. Each position can be wrong by 0.008 mm, with no assumed cancellation. For the smooth underlying motion, assume a truncation error bounded by Mh²/6 with M = 3000 mm/s³. The available half-spacings are 10, 20 and 40 ms. Find the smallest combined absolute error bound among them, in mm/s.',
      label:'Smallest speed error bound', unit:'mm/s', value:0.6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"No offered half-spacing has a combined bound this small. Opposite position errors reinforce in the difference. Add that allowance to the truncation term at each spacing.",
        above:"A smaller bound is available. Compare the sum of both error terms for each permitted spacing, using seconds in the truncation calculation."
      },
      slips:[
        {value:0.4,feedback:'This is only the measurement term at h = 20 ms. Add the truncation allowance at that same spacing.'},
        {value:0.2,feedback:'The smallest single contribution is insufficient. The two errors can reinforce each other.'},
      ],
      hint:'Use the full two-sided time span in the difference. Worst-case endpoint errors add, and truncation grows with the square of h.',
      solution:[
        {text:'Place one reading at its positive error limit and the other at its negative limit. Their difference can shift by twice the instrument bound. Shortening the time span amplifies this error while reducing the smooth-model error.',math:String.raw`|\delta D|\le\frac{0.008+0.008}{2h}\quad(\mathrm{mm/s},\ h\text{ in s})`},
        {text:'At half-spacing h seconds the measurement allowance is 0.016 divided by 2h. Add the smooth truncation bound.',math:String.raw`B(h)=0.008/h+500h^2\quad(\mathrm{mm/s})`},
        {text:'Evaluate all three allowed choices before selecting the minimum.',math:String.raw`B(0.010)=0.85,\qquad B(0.020)=0.60,\qquad B(0.040)=1.00`},
        {text:'Print the bounds in the stated order.',program:{source:'bounds = []\nfor h_ms in [10, 20, 40]:\n    h = h_ms / 1000\n    bounds.append(round(0.008/h + 500*h*h, 3))\nprint(bounds)',output:'[0.85, 0.6, 1.0]',explain:'Each value is an upper bound. An individual measured error could be much smaller.'}},
      ],
      check:'The smallest spacing suffers most from measurement uncertainty. The largest pays the highest truncation penalty. The best stated bound belongs to the intermediate choice.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A calibration table gives separate sensor voltages when increasing and decreasing applied force. At 40 and 80 N the rising-load voltages are 1.10 and 2.30 V. At those same forces the falling-load voltages are 1.30 and 2.70 V. A reading of 2.00 V was taken on the falling branch. Interpolate each branch linearly. By how many newtons would selecting the rising branch overestimate the inferred force?',
      label:'Excess inferred force', unit:'N', value:10, abs:0.012,
      slips:[
        {value:70,feedback:'This is the force inferred with the wrong branch. Subtract the value inferred from the actual loading history.'},
        {value:-10,feedback:'The requested overestimate is the rising-branch estimate minus the falling-branch estimate.'},
      ],
      hint:'Use voltage as the interpolation coordinate within each monotone branch separately. Keep the exact same query for the comparison.',
      solution:[
        {text:'On the falling branch 2.00 V is midway between its two voltages.',math:String.raw`F_{\rm fall}=40+40(2.00-1.30)/(2.70-1.30)=60\ \mathrm N`},
        {text:'The rising branch places the same voltage three quarters of the way across the force interval.',math:String.raw`F_{\rm rise}=40+40(2.00-1.10)/(2.30-1.10)=70\ \mathrm N,\qquad \Delta F=10\ \mathrm N`},
      ],
      check:'The falling voltage at a fixed force is larger. For the same measured voltage the falling branch must give the smaller inferred force.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A machine records interval energy in joules for each one-second interval. One corrupted field becomes None. The file still has its original timestamps. During the gap the drive might export or import energy. No bound on the interval power is provided. Which result can the analyst reproduce without introducing a new physical assumption?',
      correct:2,
      options:[
        {text:'Report the recorded sum as the file total, taking the gap as zero.',feedback:'Zero imposes a no-transfer assumption for the missing interval. The record supplies no such observation.'},
        {text:'Report the recorded sum as a lower bound on the file total.',feedback:'The missing interval might have negative energy, which could reduce the total below that subtotal.'},
        {text:'Report the signed sum for observed intervals and flag the missing second.',feedback:'The measured contribution remains reproducible. A complete total needs more evidence about the missing interval.'},
        {text:'Report an upper bound using the larger neighboring power for the gap.',feedback:'Past neighboring readings do not establish a hard maximum for the unobserved interval.'},
      ],
      hint:'Separate a subtotal over the observed domain from the desired total over the complete domain. Determine what limits the missing contribution.',
      solution:[
        {text:'Write the desired quantity as two terms with different evidentiary status.',math:String.raw`E_{\rm all}=E_{\rm observed}+E_{\rm gap}`},
        {text:'The data determine the signed first term only. The gap may have either sign and no numerical limit is supplied. Retain the missing timestamp and the verified subtotal.'},
      ],
      check:'An independent power bound would turn the missing interval into an energy range. An interpolated value would be an estimate requiring its own label.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A position x in meters and velocity v in m/s obey the displayed model with time in seconds. Starting from x = 0, v = 1, use three forward Euler steps of length 0.100 s. Both state updates must evaluate their rates at the old state. Report the final position.',
      math:String.raw`\dot x=v,\qquad\dot v=5-2v-4x`,
      label:'Euler position', unit:'m', value:0.38, abs:0.0004,
      slips:[
        {value:0.23,feedback:'The second step ends at 0.230 m. Advance once more with the velocity at that state.'},
        {value:0.39,feedback:'This result uses a fixed acceleration of 3 m/s². The acceleration changes with both state variables.'},
      ],
      hint:'Write a row for each state. Calculate both new entries from the same row before overwriting either one.',
      solution:[
        {text:'Save both old values before assigning either new one. If the acceleration sees an already updated position, the two rates no longer describe the same instant.',math:String.raw`(x_{k+1},v_{k+1})=(x_k+hv_k,\ v_k+h(5-2v_k-4x_k))`},
        {text:'Initially the acceleration is 3 m/s². At the first updated state it falls to 2 m/s².',math:String.raw`(x_1,v_1)=(0.100,1.300),\qquad(x_2,v_2)=(0.230,1.500)`},
        {text:'Use the velocity from the second state in the last position update.',math:String.raw`x_3=0.230+0.100(1.500)=0.380\ \mathrm m`},
        {text:'Compute the two rates before updating either state.',program:{source:'x, v = 0.0, 1.0\nh = 0.1\nfor _ in range(3):\n    a = 5 - 2*v - 4*x\n    x, v = x + h*v, v + h*a\nprint(round(x, 3), round(v, 3))',output:'0.38 1.608',explain:'Python evaluates both expressions on the right-hand side before assigning the new x and v.'}},
      ],
      check:'The velocity after the third update is 1.608 m/s. Using that value in the third position update would change the method.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'Fit the unweighted least-squares line F = a + bx to the four training rows below. The intercept is free. A fifth row at 3.00 mm with measured force 7.10 N was reserved for validation. Compute its signed residual, measured minus fitted force. Keep the validation row out of the fit.',
      math:String.raw`\begin{array}{c|rrrr}x\ (\mathrm{mm})&0&1&2&4\\F\ (\mathrm N)&1&4&4&10\end{array}`,
      label:'Validation residual', unit:'N', value:7.1-52/7, abs:0.0004,
      slips:[
        {value:52/7-7.1,feedback:'The sign is reversed. Subtract the prediction from the measurement.'},
        {value:52/7,feedback:'This is the validation prediction. Compare it with 7.10 N to obtain the signed residual.'},
      ],
      hint:'Compute the two means and centered sums with the four training rows only. Use the reserved point after the slope and intercept are fixed.',
      solution:[
        {text:'Keep the validation row aside. With a free intercept, the fitted line passes through the training means. Center the four pairs before forming the ratio that gives the slope.',math:String.raw`b=\frac{\sum(x_i-\bar x)(F_i-\bar F)}{\sum(x_i-\bar x)^2},\qquad a=\bar F-b\bar x`},
        {text:'The training means are 1.75 mm and 4.75 N. The centered cross sum and square sum determine the slope.',math:String.raw`b=\frac{52-4(1.75)(4.75)}{21-4(1.75)^2}=\frac{15}{7}\ \mathrm{N/mm},\qquad a=4.75-1.75b=1\ \mathrm N`},
        {text:'Predict at 3 mm, then subtract the prediction from the held-out observation.',math:String.raw`r=7.10-(1+3b)=7.10-\frac{52}7\approx-0.32857\ \mathrm N`},
        {text:'Retain the fifth observation outside both training lists.',program:{source:'x = [0, 1, 2, 4]\ny = [1, 4, 4, 10]\nxb, yb = sum(x)/len(x), sum(y)/len(y)\nsxy = sum((u-xb)*(v-yb) for u, v in zip(x, y))\nb = sxy / sum((u-xb)**2 for u in x)\na = yb - b*xb\nprint(round(a, 3), round(b, 5), round(7.10 - (a + 3*b), 5))',output:'1.0 2.14286 -0.32857',explain:'The rounded numbers are for display only. The residual uses the full stored coefficients.'}},
      ],
      check:'The four training residuals sum to zero because the fit includes an intercept. A held-out residual need not satisfy that identity.',
    }},
  ],
} satisfies Assessment
