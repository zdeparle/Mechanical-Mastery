import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Feedback control · Midterm B', minutes:100,
  description:'Start from physical balances and compare pole, time-response and frequency evidence. Check every hidden mode and use the stated conventions for signed loop counts.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A stable linear position loop uses y in millimeters and a sensor reading 0.40y in volts. The controller subtracts this sensor voltage from a reference voltage. Integral action makes that voltage error zero in steady operation without saturation. If a motion request of 10 mm is accidentally sent as 10 V, what true final displacement follows from these assumptions?',
      correct:1,
      options:[
        {text:'4 mm',feedback:'At zero error the sensor output must equal the reference voltage. Solve the sensor relation for displacement.'},
        {text:'25 mm',feedback:'The desired 10 mm command should have been converted to 4 V.'},
        {text:'10 mm',feedback:'The comparator enforces a voltage equality. Its command conversion determines the underlying physical target.'},
        {text:'0 mm',feedback:'The integrator acts on the mismatch. It need not drive true displacement to zero.'},
      ],
      hint:'Write the two voltages at the summing junction for the erroneous command.',
      solution:[
        {text:'The integral steady-state condition concerns the signal actually supplied to the controller.',math:String.raw`10-0.40y=0`},
        {text:'Invert the sensor scale to obtain physical motion.',math:String.raw`y=10/0.40=25\ \mathrm{mm}`},
      ],
      check:'A 10 mm physical displacement would generate 4 V, leaving a positive 6 V error under this mistaken command.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A pivoted rigid body with inertia 0.40 kg·m² has a balancing torsion spring of stiffness 6.0 N·m/rad. Gravity destabilizes the upright position with torque +4.8 sin θ N·m. The spring provides torque −6.0θ N·m. A motor applies input torque u and the bearing has viscous coefficient 0.60 N·m·s/rad. About θ = 0, find the constant incremental torque needed per radian for a small steady deflection.',
      label:'Local torque slope', unit:'N·m/rad', value:1.2, abs:0.001,
      slips:[
        {value:10.8,feedback:'The gravitational torque acts with positive displacement and opposes part of the spring restoring torque.'},
        {value:3,feedback:'Dividing stiffness by inertia gives the squared natural frequency. The requested slope is static.'},
      ],
      hint:'Write the motor torque required to hold an arbitrary nearby angle, then take its derivative at zero.',
      solution:[
        {text:'Velocity and acceleration vanish in the holding condition.',math:String.raw`u_{\rm hold}=6.0\theta-4.8\sin\theta`},
        {text:'Differentiate in radians at the upright operating point.',math:String.raw`\left.\frac{du_{\rm hold}}{d\theta}\right|_0=6.0-4.8\cos0=1.20\ \mathrm{N\,m/rad}`},
      ],
      check:'The remaining local stiffness is positive, so the passive terms restore a small displacement in this simplified model.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A unity negative-feedback system has a proportional controller of gain 3 and plant P(s) = 2/(s + 4). A constant sensor bias of +0.40 is added to true output before subtraction. For zero reference, find the signed steady true output shift caused by that bias, assuming linear operation.',
      label:'True output shift', unit:'', value:-0.24, abs:0.0004,
      slips:[
        {value:0.24,feedback:'A positive sensor bias enters the negative side of the comparator and drives the true output down.'},
        {value:-0.16,feedback:'That is the negative sensitivity times bias. The output bias path includes the loop numerator.'},
      ],
      hint:'Set the reference to zero and leave the bias inside the feedback signal.',
      solution:[
        {text:'The controller acts on the negative of measured output. Solve the loop equation for y/b.',math:String.raw`y=-3P(y+b)\quad\Rightarrow\quad y/b=-6/(s+10)`},
        {text:'The pole is stable and the DC gain is −0.60.',math:String.raw`y_\infty=-0.60(0.40)=-0.240`},
      ],
      check:'The measured reading remains +0.16 even after the true output shifts negative. The proportional action requires this residual.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A drive and its sensor have the combined transfer below. Starting from rest, a unit step in command produces position y in normalized units, with time in seconds. Which statement gives the first nonzero derivative at 0⁺ and the eventual position? For a step response Y = G/s, successive initial derivatives can be found from the high-frequency limits shown when all lower initial values vanish.',
      math:String.raw`G(s)=\frac{12(1-s/3)}{(s+1)(s+2)(s+6)},\quad y^{(k)}(0^+)=\lim_{s\to\infty}s^k G(s)`,
      correct:3,
      options:[
        {text:'The initial velocity is −4 and y settles at +1.',feedback:'The high-frequency gain falls as the inverse square of frequency. Multiplying by s once still gives zero in the limit.'},
        {text:'The initial acceleration is +4 and y settles at +1.',feedback:'The numerator has leading term −4s. That sign determines the initial curvature even though the DC gain is positive.'},
        {text:'The initial acceleration is −4 and y settles at −1.',feedback:'The zero in the right half-plane changes the initial direction. At s = 0 the numerator and denominator are both positive.'},
        {text:'The initial acceleration is −4 and y settles at +1.',feedback:'Position and velocity start at zero. The negative quadratic departure precedes recovery to the positive DC response.'},
      ],
      hint:'At large s, count powers after expanding the numerator. For the other end of the response, check the poles before evaluating G at zero.',
      solution:[
        {text:'The numerator grows linearly with s and the denominator grows cubically. The first two initial values vanish. The next limit gives acceleration.',math:String.raw`G(s)\sim-4/s^2,\qquad y(0^+)=\dot y(0^+)=0,\quad\ddot y(0^+)=-4`},
        {text:'All three poles are strictly negative. The final value theorem applies to the step.',math:String.raw`y_\infty=G(0)=12/(1\cdot2\cdot6)=1`},
      ],
      check:'Near the origin the position behaves as −2t². Its slope starts flat, and the trace must later cross zero to reach the positive final value.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'For the gain-dependent cubic below, find the positive gain at which a complex conjugate pair first lies on the line Re(s) = −1 as gain increases from zero. All poles start strictly left of that line. Report the boundary gain, not an operating value.',
      math:String.raw`p(s)=(s+2)(s+3)(s+5)+K`,
      label:'Boundary gain', unit:'', value:90, abs:0, context:'specified limit',
      limitFeedback:{
        below:"All poles are still left of the requested line. Shift the line to the imaginary axis. Which gain first makes a row of the shifted Routh array vanish?",
        above:"The pair has crossed the requested line. Put a pole on that line and set the imaginary part of the cubic to zero to find the crossing frequency."
      },
      slips:[
        {value:8,feedback:'The constant term after translating the pole boundary includes both 8 and K. The crossing condition also uses the other coefficients.'},
        {value:280,feedback:'This tests the imaginary axis of the original polynomial. The required boundary is shifted one unit to the left.'},
      ],
      hint:'Let z = s + 1. The requested line becomes the imaginary axis of a translated polynomial.',
      solution:[
        {text:'Substitute s = z − 1. The characteristic becomes z³ + 7z² + 14z + 8 + K.',math:String.raw`p(z-1)=(z+1)(z+2)(z+4)+K`},
        {text:'In the shifted plane, crossing the line means reaching the imaginary axis. For a nonzero crossing frequency the imaginary part fixes its value independently of gain.',math:String.raw`p(i\omega-1)=(8+K-7\omega^2)+i\omega(14-\omega^2)`},
        {text:'In the shifted cubic the Routh condition is 7·14 > 8 + K. The equality sets the pair on the boundary.',math:String.raw`K=98-8=90`},
      ],
      check:'At the boundary the shifted polynomial factors as (z + 7)(z² + 14). In the original coordinates the poles are −8 and −1 ± i√14.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'The negative-feedback loop below uses nonnegative real gain. An engineer proposes a closed-loop pole at s = −3. Which claim follows from the return-difference equation?',
      math:String.raw`L(s)=\frac{K(s+1)}{s(s+2)(s+6)}`,
      correct:2,
      options:[
        {text:'No nonnegative K places a pole at −3.',feedback:'Two negative denominator factors give a positive product. The numerator is negative at this point.'},
        {text:'K = 0 places a pole at −3.',feedback:'At zero gain the roots are 0, −2 and −6.'},
        {text:'K = 4.5 places a pole at −3.',feedback:'The negative numerator and positive denominator give the correct sign, and this gain fixes the magnitude.'},
        {text:'Every positive K places a pole at −3.',feedback:'A point on a root locus generally fixes a particular gain through magnitude.'},
      ],
      hint:'Substitute the signed test point directly, including every pole and zero factor.',
      solution:[
        {text:'At −3 the product of denominator factors is positive and the zero factor is negative.',math:String.raw`(-3)(-1)(3)=9,\qquad -3+1=-2`},
        {text:'Set the characteristic polynomial to zero.',math:String.raw`9-2K=0\quad\Rightarrow\quad K=4.5`},
      ],
      check:'The full return ratio at this gain is −1. Both magnitude and phase conditions must hold.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'An open loop has one simple pole in the open right half-plane and none on the imaginary axis. A full Nyquist contour mapped through L has one clockwise encirclement of −1 and never passes through −1. Let clockwise encirclements count positively and use N = Z − P. Assume no hidden pole cancellations. How many unstable closed-loop poles are present, counting multiplicity?',
      label:'Unstable pole count', unit:'', value:2, abs:0.01,
      slips:[
        {value:0,feedback:'A counterclockwise encirclement would be needed to stabilize one open-loop unstable pole under this convention.'},
        {value:1,feedback:'The encirclement count measures the difference between closed- and open-loop unstable counts. Add the latter back.'},
      ],
      hint:'Translate the observed sense of winding into the signed N specified in the question.',
      solution:[
        {text:'One clockwise encirclement is N = +1. The open loop has P = 1.',math:String.raw`N=Z-P`},
        {text:'Recover the number of zeros of the return difference in the open right half-plane.',math:String.raw`Z=N+P=1+1=2`},
      ],
      check:'For Z = 0 with P = 1 the required signed count would have been −1. Direction matters.',
    },{count:['pole','poles','root','roots']})},
    {week:'01',task:{
      kind:'number',
      prompt:'A controlled translation must deliver a constant 18 mm/s against a load requiring 14 N at that speed. A motor driver gives 4.0 N/V up to a hard +5.0 V limit in the positive direction. An acceptance rule reserves at least 20% of the driver’s full positive force capability for disturbance rejection. What additional opposing force can be tolerated at that speed while retaining the full required reserve? Treat the force calibration as exact.',
      label:'Added opposing force', unit:'N', value:2, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The driver would retain more disturbance reserve than required. Find the force left for steady duty after reserving the specified share of full output.",
        above:"The added load would leave too little force in reserve. Compare the baseline plus your added force with the permitted fraction of full driver output."
      },
      slips:[
        {value:6,feedback:'That is the available force before reserving the specified fraction of full-scale capability.'},
        {value:4,feedback:'This is the force reserved for rejection. Subtract it and the baseline load from total capability.'},
      ],
      hint:'Translate the voltage limit and required reserve into force units before comparing the load.',
      solution:[
        {text:'The positive limit is 20 N. Holding back 20% leaves 16 N for the commanded duty.',math:String.raw`F_{\rm allowed}=4.0(5.0)(1-0.20)=16\ \mathrm N`},
        {text:'At constant speed there is no inertial contribution. The baseline consumes 14 N.',math:String.raw`F_{\rm added,max}=16-14=2\ \mathrm N`},
      ],
      check:'The resulting command is 4 V, retaining one fifth of the full positive range.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A stage starts at rest at zero. Its reference r steps from 0 to 0.5 at time zero and from 0.5 to 1 at t = π/3 s, then stays at 1. The dynamics below are exact, with time in seconds. What does the output do from the second step onward?',
      math:'\\ddot y+9y=9r',
      options:[
        {text:'It stays at 1 with zero velocity throughout.', feedback:'The first half-step brings the stage to its turning point at 1 exactly when that point becomes the new equilibrium.'},
        {text:'It oscillates about 1 with amplitude 0.5.', feedback:'The first oscillation has amplitude 0.5 about its initial center. Recompute the displacement from the new center at the switch.'},
        {text:'It oscillates about 1 with amplitude 1.', feedback:'A single step to 1 would give this amplitude. The two half-step transients begin half a period apart.'},
        {text:'It oscillates about 0.5 with amplitude 0.5.', feedback:'The mean associated with the first command changes when the second command takes effect.'},
      ],
      correct:0,
      hint:'Find the displacement and velocity at the switching instant before extending either step response.',
      solution:[
        {text:'During the first hold solve about the equilibrium 0.5.', math:'y(t)=\\tfrac12(1-\\cos3t),\\qquad \\dot y(t)=\\tfrac32\\sin3t'},
        {text:'At π/3 s the state is (1,0). A finite reference step preserves that state, which satisfies the new equilibrium equation.', math:'\\ddot y=9(1-y)=0'},
      ],
      check:'An error in the switch time would generally leave a persistent oscillation. This special command does not establish asymptotic stability.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A unity negative-feedback root locus has the following return ratio. At what gain do the two real closed-loop branches starting at −1 and −5 first meet? Ignore hidden dynamics.',
      math:String.raw`L(s)=\frac{K}{(s+1)(s+5)},\qquad K\ge0`,
      label:'Meeting gain', unit:'', value:4, abs:0.002,
      slips:[
        {value:-3,feedback:'That is the meeting location s. Report the corresponding gain.'},
        {value:9,feedback:'Nine is the total constant coefficient at the repeated-root condition. Subtract the plant’s existing constant term.'},
      ],
      hint:'Write the quadratic characteristic in completed-square form.',
      solution:[
        {text:'The closed-loop equation includes the gain in the constant term.',math:String.raw`s^2+6s+5+K=(s+3)^2+K-4=0`},
        {text:'The branches meet when both roots coincide at −3.',math:String.raw`(s+3)^2=4-K=0\quad\Rightarrow\quad K=4`},
      ],
      check:'At K = 0 the formula returns −1 and −5. Above K = 4 the two roots form a conjugate pair.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Before a sensor change, a stable negative-feedback loop has L(iω) = −0.40 at its only phase crossover. Recalibration multiplies the return ratio by 1.60 without changing phase. Increasing positive scalar gain first loses stability at this crossover. Estimate the remaining gain margin in dB from the recalibrated loop to this boundary.',
      label:'Remaining gain margin', unit:'dB', value:3.8764005203222567, abs:0.005,
      slips:[
        {value:7.958800173440752, feedback:'This is the margin relative to the original sensor. The recalibration has already used part of it.'},
        {value:1.9382002601611283, feedback:'The open-loop transfer is an amplitude ratio. Use 20 times the base-ten logarithm.'},
        {value:-3.8764005203222567, feedback:'This is the signed loop level at crossover. The margin is the increase from that level to 0 dB.'},
      ],
      hint:'Which loop magnitude must a further gain multiplier bring to one?',
      solution:[
        {text:'The revised point on the negative real axis remains inside the unit circle.', math:'L_{\\rm new}=1.60(-0.40)=-0.64'},
        {text:'An additional scalar gain of 1.5625 moves it to −1. Express this multiplier as a level increase.', math:'20\\log_{10}(1/0.64)\\simeq3.8764\\ \\mathrm{dB}'},
      ],
      check:'Of the original 7.9588 dB margin, recalibration uses about 4.0824 dB. Any further increase must stay strictly below the exact remaining margin for stability. At 3.88 dB the crossover magnitude would already exceed one.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An inertial stage obeys the supplied force balance with x in meters. About its equilibrium x₀ = 0.10 m, what is the zero-frequency incremental gain δx/δu for a small steady input change? Hold the bias needed at x₀ and apply the incremental force directly to the stage.',
      math:String.raw`2\ddot x+4\dot x+80x+200x^2=u`,
      label:'Incremental gain', unit:'mm/N', value:1000/120, abs:0.005,
      slips:[
        {value:10,feedback:'The static secant through the origin is not the local slope of the nonlinear relation.'},
        {value:12.5,feedback:'The quadratic term contributes to the incremental stiffness at this nonzero operating point.'},
      ],
      hint:'Differentiate the static force requirement about the loaded position.',
      solution:[
        {text:'Subtract the static force at the bias point from that at a neighboring position. Only the squared perturbation disappears in the local approximation.',math:String.raw`u(0.1+h)-u(0.1)=80h+200(0.2h+h^2)`},
        {text:'In steady operation acceleration and velocity vanish. The local force slope is 80 + 400x₀.',math:String.raw`\delta u=(80+400\cdot0.10)\delta x=120\,\delta x`},
        {text:'Invert the local slope and convert meters to millimeters.',math:String.raw`\delta x/\delta u=1000/120=8.333\ \mathrm{mm/N}`},
      ],
      check:'At this position the static force is 10 N. The average compliance from zero is larger than the local compliance because the restraint stiffens with displacement.',
    }},
  ],
} satisfies Assessment
