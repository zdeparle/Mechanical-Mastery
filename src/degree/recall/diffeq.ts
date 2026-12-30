import figures03 from '../figures/returns/diffeq/03'
import figures07 from '../figures/returns/diffeq/07'
import figures11 from '../figures/returns/diffeq/11'
import figures12 from '../figures/returns/diffeq/12'
import figures13 from '../figures/returns/diffeq/13'
import figures14 from '../figures/returns/diffeq/14'
import {numerical,decide,text} from '../instruction'
import type {RecallPair} from './types'

export default [
  {
    week:"01", anchor:3, objective:"Advance a state using the rate at the start of each explicit time step.",
    checks:[
      numerical("A pressure sensor follows dp/dt = (20 − p)/0.5 in kPa/s with p in kPa. It starts at 4 kPa. A logger updates every 0.10 s using the slope at the start of each step. What pressure does it predict at 0.20 s?",
        "Pressure", "kPa", 9.76, .005,
        "The initial pressure gap changes after the first step.", [
          text("The initial slope is 32 kPa/s. After 0.10 s the predicted pressure is 4 + 3.2 = 7.2 kPa."),
          text("The new slope is 25.6 kPa/s. Another 0.10 s adds 2.56 kPa, giving 9.76 kPa."),
        ], "Each step closes one fifth of the remaining gap. After two steps the gap is 16 × 0.8² = 10.24 kPa.",
        [[10.4, "This extends the first slope across both steps. Recalculate the slope after the first update."]]),
      decide("An integrator advances the dimensionless law y′ = t + y from y(0) = 1. Its first line is y₁ = 1 + h. Which next line uses the same left-end slope rule for a second step of length h?", [
          ["y₂ = y₁ + h(h + y₁)","Time and state at the second step’s start are h and y₁."],
          ["y₂ = y₁ + h(2h + y₁)","This uses the new time at the far end with the old state."],
          ["y₂ = y₁ + h(h + 1)","This advances time but reuses the starting value of y."],
        ], 0, "List the two arguments of the slope function when step one ends.", [
          text("Both arguments have advanced. The next slope is h + y₁ = 1 + 2h."),
          text("The update gives y₂ = 1 + 2h + 2h²."),
        ], "With h = 0.1 the two step increments should be 0.10 and 0.12."),
    ]
  },
  {
    week:"02", anchor:4, objective:"Use the sign of an autonomous rate to predict motion near an equilibrium without losing constant solutions.",
    checks:[
      decide("For y′ = −(y − 4)² in dimensionless time, what happens to trajectories that start just above and just below 4?", [
          ["Both approach 4.","A state below 4 also has negative slope and initially travels farther down."],
          ["Both move away from 4.","A state above 4 decreases toward the equilibrium."],
          ["The upper one approaches 4 and the lower one moves away.","The derivative is negative on both sides. The starting side determines what decreasing means."],
        ], 2, "Place arrows on the number line at 3.9 and 4.1.", [
          text("The right-hand side is zero only at 4 and negative elsewhere. The constant trajectory y = 4 is an equilibrium."),
          text("A trajectory above 4 falls toward it. A trajectory below 4 falls farther away. Smoothness prevents crossing the equilibrium while a solution exists."),
        ], "Substitution of y = 4 gives zero directly. Dividing by the squared factor would omit this trajectory."),
      numerical("A normalized gap obeys y′ = −(y − 2)² and starts at y = 5. How much dimensionless time elapses before it reaches 3?",
        "Elapsed time", "", 2/3, .0005,
        "Take the derivative of the reciprocal gap above equilibrium.", [
          text("For y > 2 the reciprocal 1/(y − 2) grows at rate one, since y′ is the negative square of the gap."),
          text("The reciprocal increases from 1/3 to 1, so elapsed time is 2/3 ≈ 0.667."),
        ], "Stopping at y = 2 would require an infinite reciprocal and infinite time.",
        [[1, "The target reciprocal is one. The clock started with reciprocal 1/3 already accumulated."]]),
    ]
  },
  {
    drawings:figures03,
    week:"03", anchor:3, objective:"Balance incoming and outgoing solute at fixed volume and identify the approach to a new equilibrium.",
    checks:[
      numerical("A perfectly mixed 30 L tank initially contains 1.2 kg of dissolved material. Solution enters at 3 L/min and 0.10 kg/L. Mixture leaves at 3 L/min with no reaction. How much material is present after 10 min?",
        "Dissolved mass", "kg", 3-1.8/Math.E, .001,
        "What mass would make the outgoing concentration equal the incoming one?", [
          text("Mass m in kilograms satisfies m′ = 0.30 − 0.10m per minute. The steady mass is 3 kg."),
          text("The initial deficit 1.8 kg decays by exp(−0.10t). At 10 min the mass is 3 − 1.8/e ≈ 2.338 kg."),
        ], "The equilibrium value exceeds the prediction. A constant inlet concentration is approached gradually.",
        [[4.2, "Adding 3 kg to the initial inventory ignores dissolved material leaving the stirred tank."]]),
      decide("A perfectly mixed vessel of fixed volume receives and discharges equal positive flow rates. Its feed concentration steps up to a new constant value. No reaction occurs. How does doubling both flows affect the response?", [
          ["The final concentration doubles and settling time stays fixed.","The steady inlet and outlet concentrations must still match."],
          ["The final concentration is unchanged and the time constant halves.","The new feed replaces a given fraction of the inventory twice as quickly."],
          ["The final concentration and time constant both halve.","The final concentration is set by the feed concentration, independent of common flow."],
        ], 1, "Divide the solute balance by the fixed liquid volume.", [
          text("The rate of concentration change is Q/V times the difference between incoming and vessel concentrations."),
          text("Equal concentrations make the derivative zero for either flow. The exponential time constant V/Q halves when Q doubles."),
        ], "At identical initial conditions, the faster vessel has twice the initial slope."),
    ]
  },
  {
    week:"04", anchor:5, objective:"Apply both initial conditions to the repeated-root free response.",
    checks:[
      decide("A free stage obeys x″ + 6x′ + 9x = 0, with time in seconds. Its displacement starts at zero and velocity at +2 m/s. Which displacement in meters meets both conditions and the equation?", [
          ["2 exp(−3t)","The decaying mode starts at 2 m rather than at the origin."],
          ["2t exp(−3t)","The t factor gives zero initial position and a nonzero initial slope at the repeated root."],
          ["2t exp(−6t)","This starts correctly, but −6 is not the repeated characteristic root."],
        ], 1, "Factor the characteristic polynomial and retain both independent solutions.", [
          text("The polynomial is (r + 3)². The general form is x = (A + Bt) exp(−3t)."),
          text("The initial displacement gives A = 0. The velocity condition gives B − 3A = 2, so B = 2."),
        ], "The stage moves outward at first and reaches a maximum at t = 1/3 s before returning toward zero."),
      numerical("A critically damped sensor displacement in millimeters is x = (A + Bt) exp(−4t) for t in seconds, with x positive upward. It starts 3 mm above equilibrium with zero velocity. What is x at 0.25 s?",
        "Displacement", "mm", 6/Math.E, .005,
        "Differentiate both factors before setting t to zero.", [
          text("The starting displacement fixes A = 3 mm. From x′(0) = B − 4A = 0, obtain B = 12 mm/s."),
          text("At one quarter second the displacement is (3 + 12 × 0.25)/e = 6/e ≈ 2.21 mm."),
        ], "The initial slope vanishes and the displacement then decreases. A positive value below 3 mm is consistent.",
        [[3/Math.E, "The exponential alone starts with velocity −12 mm/s. The linear factor restores the specified zero initial velocity."]]),
    ]
  },
  {
    week:"05", anchor:1, objective:"Correct a forced-response trial when the drive overlaps a homogeneous mode.",
    checks:[
      decide("A normalized linear equation is y″ + 4y = 3 sin(2t). Which candidate can serve as a particular solution?", [
          ["−(3/4)t cos(2t)","The extra factor of t moves the trial outside the free-solution space."],
          ["(3/4) sin(2t)","The operator annihilates this free oscillation."],
          ["(3/4)t sin(2t)","This trial produces a cosine drive with the wrong phase."],
        ], 0, "Differentiate t cos(2t) twice, retaining the product terms.", [
          text("Both bare trigonometric terms solve the homogeneous equation. Multiplication by t introduces the needed product derivatives."),
          text("The operator applied to t cos(2t) gives −4 sin(2t), so the multiplier is −3/4."),
        ], "The growing envelope is consistent with persistent forcing at an undamped natural frequency."),
      numerical("A dimensionless system obeys y″ + 6y′ + 9y = 10 exp(−3t). A proposed particular response is A t² exp(−3t). What value of A gives the stated input?",
        "Coefficient", "", 5, .001,
        "Write y = exp(−3t)u and simplify before differentiating t².", [
          text("For this repeated root, the terms containing u and u′ cancel.", String.raw`y''+6y'+9y=e^{-3t}u''`),
          text("With u = At² the second derivative is 2A. Thus 2A = 10 and A = 5."),
        ], "At zero the trial and its first derivative vanish. Its second derivative is 10, exactly the input there.",
        [[10, "The second derivative of t² is two. A coefficient of ten would generate twice the intended input."]]),
    ]
  },
  {
    week:"06", anchor:2, objective:"Represent a delayed input using elapsed time since the switch, preserving any initial step.",
    checks:[
      numerical("A normalized actuator command is zero until t = 3, then follows 2t + 1. Write it as a delayed ramp plus a delayed step. What constant must accompany 2(t − 3) inside the switched expression?",
        "Step height", "", 7, .001,
        "Evaluate the command just after the switch.", [
          text("Writing the new clock as u = t − 3 gives 2(u + 3) + 1 = 2u + 7."),
          text("The step height is 7. Multiplying the whole expression by the delayed unit step keeps the earlier command zero."),
        ], "At t = 4 the new expression gives 2 + 7 = 9, matching the original command.",
        [[1, "The intercept 1 belongs to the unshifted clock. The command has already climbed by six when the gate opens."]]),
      decide("A command starts at zero at t = 2 and rises thereafter with unit slope. It is zero before t = 2. Which transform describes the full command in normalized time?", [
          ["exp(−2s)/s","This is a delayed step of height one."],
          ["1/s²","The slope begins at time zero in this transform."],
          ["exp(−2s)/s²","A two-unit delay multiplies the transform of the unit ramp by exp(−2s)."],
        ], 2, "Measure the ramp from the opening time.", [
          text("The command after the gate is t − 2. Substitute u = t − 2 in the transform integral."),
          text("The exponential kernel contributes exp(−2s), leaving the integral of u exp(−su) from zero to infinity, equal to 1/s²."),
        ], "At large positive s the delay strongly suppresses the transform, unlike a ramp starting at zero time.", String.raw`s>0`),
    ]
  },
  {
    drawings:figures07,
    week:"07", anchor:4, objective:"Evaluate causal convolution over the actual overlap between an input and the impulse response.",
    checks:[
      decide("A normalized linear time-invariant system is causal and initially at rest. Its impulse response is supported on ages from 0 to 3. The input is supported on times from 2 to 4. Which input interval contributes at time 5?", [
          ["0 to 3","This is the age range of the response, not the input time range."],
          ["2 to 4","Those inputs have ages between 1 and 3, inside the response window."],
          ["3 to 5","This includes input after the drive has stopped and discards part of the pulse."],
        ], 1, "At input time τ, how old is the response at observation time 5?", [
          text("The kernel is evaluated at 5 − τ. It can contribute for 0 ≤ 5 − τ ≤ 3, giving 2 ≤ τ ≤ 5."),
          text("Intersect this with the input support [2, 4] to get [2, 4]."),
        ], "At observation times later than 7 even the last input is too old to contribute."),
      numerical("A dimensionless, causal, linear time-invariant system initially at rest has impulse response h(a) = 2 − a for ages 0 ≤ a ≤ 2 and zero elsewhere. The input rises as u(t) = t for 0 ≤ t ≤ 3 and is zero outside that interval. What is the output at time 4?",
        "Output", "", 4/3, .0005,
        "Only inputs still inside the response’s two-unit memory can contribute.", [
          text("At time 4 the age of input at τ is 4 − τ. The response admits τ from 2 to 4, while the input ends at 3. Their common interval is [2, 3]."),
          text("On this interval the response is τ − 2. Integrate its product with the input.", String.raw`y(4)=\int_2^3 \tau(\tau-2)\,d\tau=\frac43\approx1.3333`),
        ], "Throughout the interval the input lies between 2 and 3. Multiplying those limits by the triangular response area 1/2 brackets the result between 1 and 1.5.",
        [[2/3, "Using age a itself as the input during the overlap gives the wrong weighting. At age a the input was applied at time 4 − a."]]),
    ]
  },
  {
    week:"08", anchor:4, objective:"Shift a constant-forcing system to its equilibrium before propagating a free deviation.",
    checks:[
      numerical("Two normalized readings follow x′ = −3x + y + 2 and y′ = x − 3y + 4. They start at x = 3 and y = 4. What is their sum at t = 0.5?",
        "Sum", "", 3+4/Math.E, .001,
        "Add both equations and find the steady value of the sum.", [
          text("The sum s obeys s′ = −2s + 6. Its steady value is 3. The deviation s − 3 starts at 4 and decays exponentially at rate two."),
          text("After 0.5 time units its value is 4/e. Returning to the original variable gives 3 + 4/e ≈ 4.472."),
        ], "The sum must approach 3 from above, and it starts at 7.",
        [[4/Math.E, "This is the deviation from equilibrium. Add the equilibrium value to recover the original reading."]]),
      decide("Two trajectories of z′ = Az + b begin at different states under the same drive. Which equation for their difference d holds for every constant matrix A and constant vector b?", [
          ["d′ = Ad","The identical forcing cancels on subtraction."],
          ["d′ = Ad + b","This would keep the drive on just one of the two trajectories."],
          ["d′ = b","The difference still evolves through the state matrix even with a shared drive."],
        ], 0, "Subtract the two state equations at the same time.", [
          text("Write d = z₁ − z₂. Both equations contain the same added b."),
          text("The result is d′ = A(z₁ − z₂) = Ad. No inverse of A is required."),
        ], "If the initial states coincide, d must remain zero. A residual nonzero drive would violate that check."),
    ]
  },
  {
    week:"09", anchor:2, objective:"Evaluate the Jacobian at the stated equilibrium and use its eigenvalues only where the local test is decisive.",
    checks:[
      decide("The response in x follows x′ = −2x in two models. Their other equations are y′ = −y³ for P and y′ = y³ for Q. How do their equilibria at the origin compare?", [
          ["Both attract nearby states because x contracts.", "The x component decays in both models, but a small positive y grows in Q."],
          ["Neither attracts nearby states because the Jacobian has a zero eigenvalue.", "The zero eigenvalue makes the linear test inconclusive. It does not rule out slower nonlinear decay."],
          ["P attracts nearby states, while Q is unstable.", "The sign of y′ opposes y in P and reinforces y in Q."],
        ], 2, "Compare the derivative of y² in the two systems. The linearized y equation is identical.", [
          text("Both Jacobians at the origin have eigenvalues −2 and 0. The x component decays in both. The linear test leaves y unresolved."),
          text("In P the derivative of y² is −2y⁴, so every nonzero y moves toward zero. In Q it is +2y⁴. A small positive y grows and eventually leaves any small neighborhood."),
        ],
        "For nonzero initial y the reciprocal 1/y² grows at rate 2 in P and shrinks at rate 2 in Q. This distinguishes decay from growth."),
      numerical("A normalized model follows x′ = y and y′ = 4 − x² − 5y. At the equilibrium (2, 0), find the larger of the two real eigenvalues of the linearization.",
        "Larger eigenvalue", "", -1, .001,
        "Differentiate −x² before inserting x = 2.", [
          text("The Jacobian has rows (0, 1) and (−4, −5). Its characteristic polynomial is λ² + 5λ + 4."),
          text("The roots are −1 and −4. The larger is −1, corresponding to slower local decay."),
        ], "Their sum equals the trace −5 and their product equals the determinant 4. Both eigenvalues are negative at this equilibrium.",
        [[-4, "This is the faster mode and the smaller signed eigenvalue."]]),
    ]
  },
  {
    week:"10", anchor:3, objective:"Recover a series coefficient by matching equal powers, including the derivative factors.",
    checks:[
      numerical("A dimensionless response obeys y″ + xy = 0 with y(0) = 6 and y′(0) = 2. Find the coefficient of x³ in its power series about zero.",
        "Cubic coefficient", "", -1, .0001,
        "Which power in y″ contains the cubic coefficient?", [
          text("The x term in y″ is 6a₃x. The x term in xy comes from the constant coefficient, so it is 6x."),
          text("Their sum must vanish. This gives 6a₃ + 6 = 0 and a₃ = −1."),
        ], "Differentiating the equation gives y‴(0) = −6. Dividing by 3! reproduces the coefficient.",
        [[-6, "This is the third derivative at zero. The series coefficient divides it by 3!."]]),
      decide("A series solution has y = a₀ + a₁x + a₂x² + … near zero. In y″ + 2xy′ + y = 0, which condition comes from the constant term?", [
          ["2a₂ + a₀ = 0","The derivative term multiplied by x cannot contribute a constant."],
          ["2a₂ + 2a₁ + a₀ = 0","The leading part of 2xy′ is 2a₁x, of degree one."],
          ["a₂ + a₀ = 0","Differentiating the quadratic twice gives twice its coefficient."],
        ], 0, "Evaluate the original equation at x = 0.", [
          text("At zero the product 2xy′ vanishes. The remaining relation is y″(0) + y(0) = 0."),
          text("Since y″(0) = 2a₂ and y(0) = a₀, the coefficients must satisfy 2a₂ + a₀ = 0."),
        ], "With a₀ = 2 and any initial slope, the quadratic coefficient must be −1."),
    ]
  },
  {
    drawings:figures11,
    week:"11", anchor:4, objective:"Select allowed modes by imposing both value and derivative conditions at their proper endpoints.",
    checks:[
      decide("On 0 ≤ x ≤ L a mode satisfies X′(0) = 0 and X(L) = 0. Which nonzero shape satisfies both?", [
          ["sin(πx/L)","This vanishes at L, but the initial slope is π/L."],
          ["cos(πx/(2L))","Its slope vanishes at zero and its value vanishes at L."],
          ["cos(πx/L)","The slope vanishes at zero, but the final value is −1."],
        ], 1, "Check the derivative only where the boundary calls for it.", [
          text("For a cosine shape the slope at zero is automatically zero. Its first zero occurs when the argument reaches π/2."),
          text("The argument must reach π/2 at L for the lowest mode, giving cos(πx/(2L))."),
        ], "A nonzero constant could meet the slope requirement but would violate the end value."),
      numerical("On a 3 m span, −X″ = λX with X(0) = 0 and X′(3) = 0. Find the smallest positive eigenvalue λ, taking x in meters.",
        "Eigenvalue", "m⁻²", Math.PI**2/36, .0005,
        "For positive λ write the oscillatory shape using wavenumber k = √λ.", [
          text("The zero value at the left leaves X proportional to sin(kx). Zero slope at the right requires cos(3k) = 0."),
          text("The smallest positive k is π/6 per meter. Squaring gives λ = π²/36 ≈ 0.274 m⁻²."),
        ], "The span holds one quarter wavelength of the fundamental. Two fixed values would require a half wavelength.",
        [[Math.PI/6, "This is the wavenumber in inverse meters. The eigenvalue is its square."]]),
    ]
  },
  {
    drawings:figures12,
    week:"12", anchor:1, objective:"Identify the constant Fourier contribution by integrating a periodic signal over a complete period.",
    checks:[
      numerical("A periodic force rises linearly from −2 N to +10 N over the first 3 s of a 5 s cycle. It then holds at −2 N for 2 s before the cycle repeats. In the convention with constant term a₀/2 plus harmonics, find a₀.",
        "Coefficient", "N", 3.2, .005,
        "Compute the signed mean first. Check the exact factor in the requested coefficient.", [
          text("The rising segment has mean 4 N, contributing 12 N·s. The low segment contributes −4 N·s."),
          text("The cycle mean is 8/5 = 1.6 N. Since that is a₀/2, the requested coefficient is 3.2 N."),
        ], "Integrating the reconstructed constant term over 5 s gives 8 N·s. Every nonzero harmonic adds zero net impulse per cycle.",
        [[1.6, "This is the mean and equals a₀/2 in the convention used here."]]),
      decide("A periodic signal with nonzero mean is shifted later by one third of its period. No clipping or scaling occurs. What happens to the constant term in its Fourier representation?", [
          ["It becomes zero.","Only a change in the mean could remove a nonzero constant component."],
          ["It falls to one third of the original.","Delay changes where the period begins, not how much of it is integrated."],
          ["It stays unchanged.","A full-period integral covers the same signal values after a time shift."],
        ], 2, "Compare averages over any two complete periods.", [
          text("The constant term is the integral over one period divided by that period."),
          text("A time shift moves the integration limits. By periodicity the portion lost at one end returns at the other, so the integral is unchanged."),
        ], "The individual sine and cosine coefficients can change even while the constant stays fixed."),
    ]
  },
  {
    drawings:figures13,
    week:"13", anchor:3, objective:"Use the squared spatial wavenumber in the decay rate of a diffusion mode.",
    checks:[
      decide("A uniform rod follows the one-dimensional heat equation with both ends held at zero, no internal sources and no lateral loss. Its first and third sine modes initially have nonzero amplitudes. How do their half-times compare?", [
          ["The third mode takes one ninth as long.","The decay exponent scales with the square of the mode number."],
          ["The third mode takes one third as long.","This would use the wavenumber to the first power instead of its square."],
          ["The two half-times are identical.","The material is the same, but the two temperature shapes have different curvature."],
        ], 0, "Differentiate a sine mode twice in space.", [
          text("A mode of index n has wavenumber nπ/L. Its temperature amplitude falls as exp[−α(nπ/L)²t]."),
          text("The third mode decays at nine times the rate, so its half-time is one ninth of the first mode’s."),
        ], "High spatial frequencies smooth out faster, eventually leaving the lowest excited mode dominant."),
      numerical("A 0.40 m rod with both ends fixed at the same temperature has diffusivity 2.0 × 10⁻⁵ m²/s. Assume one-dimensional diffusion with no heat sources or lateral loss. The initial excess temperature is a nonzero second sine mode alone. How long until its amplitude is 1/e of its starting value?",
        "Decay time", "s", 2000/Math.PI**2, .1,
        "The second sine mode spans one full wavelength in the rod.", [
          text("Its wavenumber is 2π/0.40 = 5π per meter. The heat equation gives the amplitude derivative as −αk² times the amplitude."),
          text("Set the magnitude of the exponent to one. The time is 1/[2.0 × 10⁻⁵(5π)²] ≈ 202.6 s."),
        ], "The first mode on this rod would take four times as long.",
        [[8000/Math.PI**2, "This time uses the first sine mode. The second mode doubles wavenumber and quadruples the decay rate."]]),
    ]
  },
  {
    drawings:figures14,
    week:"14", anchor:4, objective:"Translate a standing mode’s initial velocity into its sine-in-time amplitude with the correct sign.",
    checks:[
      numerical("A string of length L vibrates in the single mode shown. Displacement is in millimeters and time in seconds. At release t = 0 the signed transverse velocity at x = 7L/12 is +75 mm/s. What is the signed coefficient B?",
        "Mode coefficient", "mm", -7.5, 0.001,
        "Evaluate the spatial sine at the sensor before converting a local velocity to a modal coefficient.", [
          text("The spatial factor is sin(7π/6) = −1/2. Differentiate the time factor to obtain 20 cos(20t), which equals 20 at release."),
          text("At the sensor the release velocity is therefore −10B in mm/s with B in millimeters. Solving −10B = 75 gives B = −7.5 mm."),
        ],
        "At x = L/4 the spatial factor is +1, so the initial velocity is −150 mm/s. The sensor in the opposite lobe moves the other way at half that speed.",
        [[3.75, "This divides the observed speed by angular frequency. It gives the local time-sine coefficient before correcting for the spatial factor."]], String.raw`y(x,t)=B\sin(2\pi x/L)\sin(20t)`),
      decide("A uniform ideal string with fixed ends starts straight at equilibrium. Its nonzero initial transverse velocity is proportional to the second spatial sine mode. Assume small unforced motion, constant tension and no damping. Which response satisfies these data?", [
          ["A second spatial mode with cosine time dependence only","A nonzero cosine coefficient gives nonzero displacement at release."],
          ["A second spatial mode with sine time dependence only","Sine starts at zero and its derivative supplies the prescribed initial velocity."],
          ["Equal first and second spatial mode amplitudes","The initial data contain no first-mode displacement or velocity."],
        ], 1, "Apply the displacement and velocity conditions independently.", [
          text("Every time-cosine coefficient vanishes because the initial displacement is zero. The velocity determines the time-sine coefficients."),
          text("Only the second spatial mode is present in the velocity, so only its sine-in-time coefficient is nonzero."),
        ], "The string midpoint remains a node of the second spatial mode throughout."),
    ]
  },
] satisfies RecallPair[]
