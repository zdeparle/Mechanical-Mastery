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
        {text:'4 mm because the reference is multiplied by the sensor gain',feedback:'At zero error the sensor output must equal the reference voltage. Solve the sensor relation for displacement.'},
        {text:'25 mm because zero comparator error requires a 10 V sensor reading',feedback:'The desired 10 mm command should have been converted to 4 V.'},
        {text:'10 mm because zero loop error guarantees the intended engineering units',feedback:'The comparator enforces a voltage equality. Its command conversion determines the underlying physical target.'},
        {text:'0 mm because integral action cancels the reference',feedback:'The integrator acts on the mismatch. It need not drive true displacement to zero.'},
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
      prompt:'A stable reference-to-output transfer has the form shown. Starting at rest, the command steps from zero to +1. Which observation is expected immediately after the step and after settling?',
      math:String.raw`G(s)=\frac{6(1-s/3)}{(s+1)(s+6)}`,
      correct:3,
      options:[
        {text:'The output jumps immediately to −2 and remains there.',feedback:'The transfer is strictly proper. Its negative leading coefficient sets initial slope, not a finite step.'},
        {text:'The output starts upward and settles at −1.',feedback:'The DC gain is positive, and the high-frequency numerator coefficient is negative.'},
        {text:'A positive zero gives an initial fall followed by divergence.',feedback:'The poles at −1 and −6 give a bounded decaying transient. A right-half-plane zero can instead cause inverse motion.'},
        {text:'It starts at zero, moves downward and settles at +1.',feedback:'The initial slope is −2 in the chosen units, while static gain is +1.'},
      ],
      hint:'For a unit step write Y = G/s. Use the initial slope and final value separately.',
      solution:[
        {text:'Strict properness makes y(0⁺) zero. For this step the slope follows from the highest-power terms.',math:String.raw`\dot y(0^+)=\lim_{s\to\infty}sG(s)=-2`},
        {text:'The two poles are stable. The final value is the DC gain.',math:String.raw`y(\infty)=G(0)=1`},
      ],
      check:'An initial movement away from the target can occur even though all poles lie in the open left half-plane.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'For the gain-dependent cubic below, find the positive gain at which a complex conjugate pair first lies on the line Re(s) = −1 as gain increases from zero. All poles start strictly left of that line. Report the boundary gain, not an operating value.',
      math:String.raw`p(s)=(s+2)(s+3)(s+5)+K`,
      label:'Boundary gain', unit:'', value:90, abs:0.02,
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
        {text:'K = 4.5 is excluded because two denominator factors are negative.',feedback:'Two negative denominator factors give a positive product. The numerator is negative at this point.'},
        {text:'K = 0 places the pole because −3 lies between two open-loop poles.',feedback:'At zero gain the roots are 0, −2 and −6.'},
        {text:'K = 4.5 places the pole because the real loop value then equals −1.',feedback:'The negative numerator and positive denominator give the correct sign, and this gain fixes the magnitude.'},
        {text:'The real-axis branch locates the pole independently of the positive gain.',feedback:'A point on a root locus generally fixes a particular gain through magnitude.'},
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
      label:'Added opposing force', unit:'N', value:2, abs:0.002,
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
      prompt:'For a unit step from rest a formal final-value calculation produces one from the transfer shown. Which interpretation is correct?',
      math:String.raw`G(s)=\frac{16}{s^2+16}`,
      correct:0,
      options:[
        {text:'The output oscillates indefinitely around one.',feedback:'The undamped poles leave a nondecaying cosine in the response.'},
        {text:'The output settles to one because G(0) = 1.',feedback:'Check the poles of sY(s) before invoking the final value theorem.'},
        {text:'The output grows linearly because the step adds a pole at zero.',feedback:'A single zero-frequency step pole supplies a constant term. The other terms oscillate at 4 rad/s.'},
        {text:'The response is identically zero because there is no damping.',feedback:'The input drives the undamped oscillator even though no damping force acts.'},
      ],
      hint:'Factor the step transform into constant and oscillatory components.',
      solution:[
        {text:'The product sY(s) has poles at ±4i, so a settling final value is unsupported.',math:String.raw`Y(s)=\frac{16}{s(s^2+16)}=\frac1s-\frac{s}{s^2+16}`},
        {text:'Invert each term to see the persistent motion.',math:String.raw`y(t)=1-\cos(4t)`},
      ],
      check:'The time average over a full period is one. A time average differs from a pointwise limit.',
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
      prompt:'At the only phase crossover, a nominally stable loop has complex response L(iω) = −0.25. Assume increasing positive scalar gain first loses stability at this crossover and changes no pole or zero locations of the open-loop factors. Find gain margin in dB.',
      label:'Gain margin', unit:'dB', value:20*Math.log10(4), abs:0.005,
      slips:[
        {value:4,feedback:'That is the linear multiplier. Convert the amplitude ratio to decibels.'},
        {value:10*Math.log10(4),feedback:'Use the amplitude convention 20 log₁₀ for this transfer magnitude.'},
      ],
      hint:'Find the positive multiplier that moves the measured loop value to −1.',
      solution:[
        {text:'The negative-real-axis point reaches −1 at four times the current gain.',math:String.raw`K_{\rm rel}=1/0.25=4`},
        {text:'Apply the decibel convention for amplitudes.',math:String.raw`GM_{\rm dB}=20\log_{10}(4)=12.041\ \mathrm{dB}`},
      ],
      check:'A gain doubling consumes about 6.02 dB. Two doublings reach the stated boundary.',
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
