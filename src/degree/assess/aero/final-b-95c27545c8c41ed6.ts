import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Applied aerodynamics · Final B', minutes:160,
  description:'Test an aerodynamic model against its measured range. Compare finite-wing corrections, pressure reduction and trim with independent evidence from simulated sweeps.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'For a zero-pressure-gradient plate assume the local friction coefficient follows the law below from the leading edge to L. Dynamic pressure and width are constant. Which fraction of the integrated friction force occurs over the first quarter of the plate length?',
      math:String.raw`c_f(x)=Kx^{-1/2},\qquad K>0`,
      correct:3,
      options:[
        {text:'One quarter, because the area fraction is one quarter.',feedback:'Local wall shear is larger near the leading edge, so an area fraction alone cannot give force.'},
        {text:'Three quarters, because friction always decreases in proportion to the remaining length.',feedback:'The stated inverse-square-root dependence integrates to a square-root growth of cumulative force.'},
        {text:'All of it, because the leading-edge value is infinite.',feedback:'The singularity is integrable. The remainder of the plate still carries positive friction.'},
        {text:'One half, because cumulative drag up to x is proportional to √x.',feedback:'The ratio of the cumulative forces is √(L/4)/√L = 0.5.'},
      ],
      hint:'Integrate from a small positive lower endpoint, then let that endpoint tend to zero.',
      solution:[
        {text:'The shape of the cumulative force is',math:String.raw`D(0,x)=qbK\int_0^x s^{-1/2}\,ds=2qbK\sqrt{x}`},
        {text:'All common constants cancel, giving a first-quarter fraction of one half.'},
      ],
      check:'The second half of total friction is spread over the remaining three quarters of the length in this ideal model.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A measured boundary-layer profile is approximated by u/Uₑ = 2η − η² from the wall to thickness δ = 6 mm, with η = y/δ. Beyond that distance the velocity equals Uₑ. Find momentum thickness in millimeters.',
      math:String.raw`\theta=\int_0^\infty\frac{u}{U_e}\left(1-\frac{u}{U_e}\right)dy`,
      label:'Momentum thickness', unit:'mm', value:0.8, abs:0.001,
      slips:[
        {value:2,feedback:'This is displacement thickness, the integral of the deficit alone. Momentum thickness also weights by local velocity.'},
        {value:2/15,feedback:'That is the normalized integral. Multiply by the physical thickness from dy = δ dη.'},
      ],
      hint:'Write the local deficit as (1 − η)². Multiply by the local velocity ratio before integrating.',
      solution:[
        {text:'Use z = 1 − η so the product is z² − z⁴.',math:String.raw`\theta=\delta\int_0^1(z^2-z^4)\,dz`},
        {text:'Integrate and apply the length scale.',math:String.raw`\theta=6(1/3-1/5)=0.80\ \mathrm{mm}`},
      ],
      check:'The result is less than the 2 mm displacement thickness, because the local velocity ratio is between zero and one.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A scale model has reference area 0.20 m², chord 0.40 m and dynamic pressure 250 Pa. The balance reports a nose-up-positive moment coefficient of −0.030 about the quarter chord and normal coefficient +0.50. Find the signed dimensional moment about the leading edge. Use the supplied reference transfer with h measured aft as a fraction of chord.',
      math:String.raw`C_{m,2}=C_{m,1}+(h_2-h_1)C_N`,
      label:'Leading-edge moment', unit:'N·m', value:-3.1, abs:0.002,
      slips:[
        {value:-0.6,feedback:'That is the dimensional moment at the quarter chord. Transfer to the leading edge before reporting it.'},
        {value:1.9,feedback:'Moving forward changes h by −0.25. The positive normal load contributes a negative moment shift.'},
      ],
      hint:'Apply the chordwise transfer in coefficient form, then restore the force and length scales.',
      solution:[
        {text:'The leading-edge coefficient is',math:String.raw`C_{m,\rm LE}=-0.030-0.25(0.50)=-0.155`},
        {text:'Multiply by qSc.',math:String.raw`M_{\rm LE}=-0.155(250)(0.20)(0.40)=-3.10\ \mathrm{N\,m}`},
      ],
      check:'A 25 N normal force acting through the 0.10 m reference shift changes the moment by −2.5 N·m.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A pressure-recovered two-dimensional wake is surveyed at 25 m/s upstream and density 1.2 kg/m³. Only two uniform strips differ from the upstream speed. One spans 30 mm at 20 m/s and the other spans 50 mm at 23 m/s. Find the drag per span from streamwise momentum deficit, neglecting unresolved stresses.',
      label:'Drag per span', unit:'N/m', value:6.36, abs:0.005,
      slips:[
        {value:7.5,feedback:'That estimate uses upstream speed in the mass-flux factor. Use each strip’s actual wake speed.'},
        {value:3.6,feedback:'This includes the slower 30 mm strip alone. The wider low-deficit strip also contributes.'},
      ],
      hint:'Use each strip’s local mass rate per span times its velocity shortfall.',
      solution:[
        {text:'Convert widths to meters.',math:String.raw`D'_1=1.2(0.030)(20)(25-20)=3.60\ \mathrm{N/m}`},
        {text:'Include the second strip without a pressure term at recovered pressure.',math:String.raw`D'_2=1.2(0.050)(23)(25-23)=2.76,\quad D'=6.36\ \mathrm{N/m}`},
      ],
      check:'Both deficits are positive and the sum is smaller than the estimate using full freestream mass flux throughout.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A calorically perfect gas tunnel record supplies static temperature T, total temperature Tₜ and speed U. The flow is adiabatically brought to rest without shaft work or a change in elevation. Which relation tests the temperature measurements against the speed without assuming the static and stagnation pressures are equal?',
      correct:1,
      options:[
        {text:'cₚ(T − Tₜ) = U²/2',feedback:'A loss of stream kinetic energy during stagnation raises the static enthalpy. The final temperature is higher.'},
        {text:'cₚ(Tₜ − T) = U²/2',feedback:'The upstream kinetic energy per mass becomes an enthalpy rise during adiabatic deceleration.'},
        {text:'cᵥ(Tₜ − T) = U²/2',feedback:'This is a steady-flow enthalpy balance. For a calorically perfect gas use the constant-pressure heat capacity.'},
        {text:'Tₜ = T at all subsonic speeds',feedback:'The temperature rise can be small at low speed but is positive for any nonzero speed in the stated model.'},
      ],
      hint:'Follow the steady total enthalpy of a stream brought to rest.',
      solution:[
        {text:'With no external heat, work or potential energy change,',math:String.raw`h+U^2/2=h_t`},
        {text:'For a calorically perfect gas with constant cₚ, the difference hₜ − h equals cₚ(Tₜ − T). This energy test requires no pressure equality.'},
      ],
      check:'An isentropic pressure-ratio relation would require a separate reversibility assumption.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A low-speed comparison needs Re = 600 000 based on model chord. Kinematic viscosity is 1.5 × 10⁻⁵ m²/s and sound speed is 340 m/s. The facility requires Mach number no higher than 0.15. Find the smallest model chord that can satisfy both conditions at some available speed from zero to the Mach limit.',
      label:'Minimum chord', unit:'mm', value:9000/51, abs:0.1,
      slips:[
        {value:300,feedback:'This would reach the Reynolds target at 30 m/s, but the supplied Mach cap permits a faster stream and smaller chord.'},
        {value:9000/340,feedback:'This uses the sound speed itself as the allowed tunnel speed. Apply the Mach limit.'},
      ],
      hint:'At fixed Reynolds number, a higher speed permits a smaller chord. Find the maximum admissible speed first.',
      solution:[
        {text:'The Mach bound caps the stream at 51 m/s.',math:String.raw`U_{\max}=0.15(340)=51\ \mathrm{m/s}`},
        {text:'Solve the Reynolds definition for length.',math:String.raw`c_{\min}=600000(1.5\cdot10^{-5})/51=0.17647\ \mathrm m`},
      ],
      check:'A 176.47 mm chord at 51 m/s meets both modeled constraints at equality, before practical margins.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A low-speed tunnel polar is modeled as C_D = C_D0 + kC_L². Two matched records give (C_L,C_D) = (0.30,0.0245) and (0.70,0.0445). Fit these points and predict drag coefficient at C_L = 0.50. Assume the quadratic holds in this interval.',
      label:'Predicted drag coefficient', unit:'', value:0.0325, abs:0.00005,
      slips:[
        {value:0.0345,feedback:'A straight interpolation in lift coefficient ignores the specified quadratic relation. Interpolate in its square.'},
        {value:0.0125,feedback:'This is the quadratic contribution alone. The fitted intercept is nonzero.'},
      ],
      hint:'Use the difference of the two rows to eliminate the intercept before solving for k.',
      solution:[
        {text:'Fit the slope in squared lift coefficient.',math:String.raw`k=(0.0445-0.0245)/(0.70^2-0.30^2)=0.050`},
        {text:'Use the lower point to find the intercept, then interpolate.',math:String.raw`C_{D0}=0.0245-0.050(0.09)=0.020,\quad C_D(0.50)=0.0325`},
      ],
      check:'The result lies between the two measured drag coefficients. An independent third test could challenge the assumed quadratic shape.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Flush pressure taps cover a thin section at zero incidence. The report integrates the lower-minus-upper pressure jump along the chord and calls the result total drag. What quantity is actually represented by that integral after the usual pressure and chord normalization?',
      correct:0,
      options:[
        {text:'The pressure contribution to the normal coefficient. Total drag also requires streamwise pressure projections and wall shear.',feedback:'The pressure jump over chordwise projected width gives force normal to the chord.'},
        {text:'The total drag coefficient because zero incidence removes every pressure contribution to lift.',feedback:'A cambered or asymmetrically loaded section can carry normal force at zero incidence.'},
        {text:'The wall shear coefficient because the taps are flush.',feedback:'Static pressure and tangential stress are different traction components. Flush pressure taps alone do not measure shear.'},
        {text:'The complete pitching moment coefficient because the chord is the reference length.',feedback:'A moment needs a signed lever arm for each panel relative to a declared reference.'},
      ],
      hint:'Determine the direction associated with a pressure difference multiplied by projected chordwise width.',
      solution:[
        {text:'For that projection the normalized integral is',math:String.raw`C_{N,p}=\int_0^1(C_{p,l}-C_{p,u})\,d(x/c)`},
        {text:'At zero incidence this is a pressure contribution to lift. Obtaining drag needs the geometry-dependent streamwise pressure component and tangential stresses or an independent force measurement.'},
      ],
      check:'Two tests could have equal integrated normal loading while differing in transition, shear and drag.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A wind-tunnel model at fixed control setting has the local relation shown, with α in radians and positive moment nose-up. Find the trim angle in degrees. The measured linear range is 0 to 8°. Check that the inferred trim is inside it.',
      math:String.raw`C_m=0.042-0.70\alpha`,
      label:'Trim incidence', unit:'°', value:.06*180/Math.PI, abs:0.003,
      slips:[
        {value:0.06,feedback:'The ratio is in radians. Convert to degrees or supply the radian unit explicitly.'},
        {value:-.06*180/Math.PI,feedback:'A positive initial moment and a negative slope require a positive incidence to reach zero.'},
      ],
      hint:'Locate the root of the moment curve and then convert the horizontal-axis units.',
      solution:[
        {text:'At trim, the pitching moment vanishes.',math:String.raw`\alpha_t=0.042/0.70=0.060\ \mathrm{rad}`},
        {text:'Convert to the units of the measured interval.',math:String.raw`\alpha_t=0.060(180/\pi)=3.438^\circ`},
      ],
      check:'This lies between 0° and 8°. The negative slope provides a restoring tendency about that trim point under fixed controls.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A tunnel team changes model surface roughness halfway through a sweep. A drag difference is larger than the instrument repeatability and the lower readings occur after the change. What can isolate a roughness effect most directly?',
      correct:3,
      options:[
        {text:'Attribute the full difference to roughness because it exceeds repeatability.',feedback:'A repeatability estimate does not exclude time drift or a simultaneous change of operating condition.'},
        {text:'Pool all readings and fit the smallest residual curve.',feedback:'Pooling hides the change in configuration and cannot distinguish roughness from chronology.'},
        {text:'Remove the earlier results because the later setup is preferred.',feedback:'Discarding the comparison condition destroys evidence needed to attribute a difference.'},
        {text:'Repeat matched conditions with both surface states in interleaved order and independently track zero and flow conditions.',feedback:'Controlled repetition can separate a surface effect from drift and condition changes.'},
      ],
      hint:'List what else could vary in the same order as the changed surface.',
      solution:[
        {text:'A before-and-after split aligns surface state with clock time. Incidence, Reynolds number and instrument drift can therefore be confounded.'},
        {text:'Use paired or blocked repeats with controlled conditions and documented uncertainty. Preserve all raw and corrected readings for both configurations.'},
      ],
      check:'A large difference relative to repeatability justifies investigation. It does not identify its cause by itself.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A planar potential flow has the velocity potential below in coherent SI units. At the point (2,−1) m, determine the signed vertical velocity. Use velocity equal to the gradient of the potential.',
      math:String.raw`\phi=6x+2(x^2-y^2)+3xy`,
      label:'Vertical velocity', unit:'m/s', value:10, abs:0.005,
      slips:[
        {value:11,feedback:'This is the horizontal component at that point. Differentiate with respect to y for the vertical component.'},
        {value:4,feedback:'This differentiates only the y-squared term. The mixed term also contributes.'},
      ],
      hint:'Take the partial derivative with respect to y, treating x as fixed.',
      solution:[
        {text:'The potential gradient is',math:String.raw`u=6+4x+3y,\qquad v=-4y+3x`},
        {text:'Use the signed y coordinate.',math:String.raw`v=-4(-1)+3(2)=+10\ \mathrm{m/s}`},
      ],
      check:'The two pure second derivatives sum to 4 − 4 = 0. The field satisfies the incompressible potential equation.',
    }},
    {week:'08',task:{
      kind:'number',
      prompt:'A screening model for one face of a 1.0 m flat plate has local friction coefficient 0.002/√s before transition and 0.006 after transition, with s = x/L and transition at s = 0.25. Width is 0.50 m and dynamic pressure 400 Pa. Apply the given piecewise laws directly and find the drag of this face.',
      label:'One-face friction', unit:'N', value:1.3, abs:0.002,
      slips:[
        {value:1.2,feedback:'This applies the turbulent value to the full plate. Integrate the supplied upstream law over its own region.'},
        {value:0.9,feedback:'This includes only the downstream portion after the transition. The upstream inverse-square-root integral is finite.'},
      ],
      hint:'Integrate in normalized length and include both fractions of the wetted area.',
      solution:[
        {text:'The integrated coefficient contributions are',math:String.raw`I_1=0.004\sqrt{0.25}=0.002,\qquad I_2=0.006(1-0.25)=0.0045`},
        {text:'Multiply by the pressure-area scale of one face.',math:String.raw`D=400(0.50)(1.0)(0.0065)=1.30\ \mathrm N`},
      ],
      check:'Under these synthetic local rules the front quarter contributes 0.40 N and the last three quarters contribute 0.90 N.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'In a fluid-only annulus outside an excluded circular body, velocity is purely tangential with uθ = K/r for nonzero constant K. A reviewer measures nonzero circulation around a loop enclosing the body. What is the relation to local vorticity in the annulus?',
      correct:1,
      options:[
        {text:'Nonzero circulation requires the same nonzero vorticity at every exterior point.',feedback:'The loop encloses an excluded region, so a disk spanning it is not entirely inside the specified fluid domain.'},
        {text:'Local vorticity vanishes throughout the annulus even though the loop circulation is 2πK.',feedback:'The radial derivative of r times tangential speed vanishes while the line integral around the excluded body is finite.'},
        {text:'Circulation must increase in proportion to loop radius while vorticity stays zero.',feedback:'The local speed falls inversely with radius, canceling the growing circumference.'},
        {text:'Both circulation and vorticity vanish because every flow line is closed.',feedback:'A nonzero tangential velocity contributes to the integral along each circle.'},
      ],
      hint:'Calculate the line integral and the local curl as distinct operations in the available domain.',
      solution:[
        {text:'For a circle in the annulus the circumference cancels the inverse radius.',math:String.raw`\Gamma=2\pi r(K/r)=2\pi K`},
        {text:'For the purely tangential field at positive radius,',math:String.raw`\omega_z=\frac1r\frac{d(ru_\theta)}{dr}=\frac1r\frac{dK}{dr}=0`},
      ],
      check:'The circle cannot be shrunk to a point while remaining in the fluid region. No statement about flow inside the excluded body is needed.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A two-dimensional wake momentum survey gives 8.6 N/m of drag from velocity deficit alone. A separately corrected balance gives 9.8 N/m. Assume the only omitted term is a uniform static pressure difference over 0.15 m of the exit traverse and zero difference outside. Find the signed pressure difference p∞ − p needed to reconcile the two.',
      label:'Static pressure deficit', unit:'Pa', value:8, abs:0.01,
      slips:[
        {value:-8,feedback:'The velocity estimate is lower than the balance. A positive pressure deficit must add drag.'},
        {value:1.2,feedback:'This is the missing force per span. Divide by the width of the pressure-deficit region.'},
      ],
      hint:'Use the force-per-span contribution of a uniform pressure difference before assigning the sign.',
      solution:[
        {text:'The missing projected force is',math:String.raw`\Delta D'=9.8-8.6=1.2\ \mathrm{N/m}`},
        {text:'Solve for the uniform difference.',math:String.raw`p_\infty-p=1.2/0.15=8.0\ \mathrm{Pa}`},
      ],
      check:'A static tap at the wake plane could test this explanation. The balance discrepancy alone does not prove the assumed cause.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A thin section’s camber slope in the usual mapped coordinate is m(θ) = 0.040 cos θ + 0.020 cos 2θ. At incidence α = 0.050 rad, find the attached linear lift coefficient using the relations below. Assume the ideal two-dimensional model.',
      math:String.raw`A_0=\alpha-\pi^{-1}\int_0^\pi m\,d\theta,\qquad A_1=\frac{2}{\pi}\int_0^\pi m\cos\theta\,d\theta,\qquad c_l=2\pi(A_0+A_1/2)`,
      label:'Lift coefficient', unit:'', value:2*Math.PI*.07, abs:0.0005,
      slips:[
        {value:2*Math.PI*.05,feedback:'The mean camber slope vanishes but its first cosine coefficient still contributes to lift.'},
        {value:2*Math.PI*.08,feedback:'The second harmonic is orthogonal to the first under this projection. Do not add it to A₁.'},
      ],
      hint:'Use the integral of a cosine over 0 to π and the orthogonality of distinct cosine harmonics.',
      solution:[
        {text:'Both cosine terms have zero mean. Only the first survives the projection onto cos θ.',math:String.raw`A_0=0.050,\qquad A_1=0.040`},
        {text:'Compute lift from the two retained terms.',math:String.raw`c_l=2\pi(0.050+0.040/2)=0.43982`},
      ],
      check:'The second harmonic can still affect the quarter-chord moment. Its absence from this lift expression does not make it physically irrelevant.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'Within one validated positive-speed interval, drag is D(V) = AV² + B/V² with positive A and B. Both unconstrained optima lie inside the interval. Which relation holds between the minimum mechanical power speed and the minimum drag speed?',
      correct:2,
      options:[
        {text:'They are equal because both use the same drag law.',feedback:'Power multiplies drag by speed, so the stationarity conditions differ.'},
        {text:'The minimum power speed is larger by a factor of 3 to the one-quarter power.',feedback:'The derivative of AV³ increases the weight of the high-speed term. The power minimum moves to a lower speed.'},
        {text:'The minimum power speed equals the minimum drag speed divided by 3 to the one-quarter power.',feedback:'The minima satisfy V_D⁴ = B/A and V_P⁴ = B/(3A).'},
        {text:'The minimum power speed is one third of the minimum drag speed.',feedback:'The factor of three relates fourth powers rather than speeds directly.'},
      ],
      hint:'Differentiate drag and drag times speed separately over positive speed.',
      solution:[
        {text:'Stationarity gives two different balances.',math:String.raw`2AV-2B/V^3=0,\qquad 3AV^2-B/V^2=0`},
        {text:'Divide the fourth powers and take their positive fourth root.',math:String.raw`V_P/V_D=3^{-1/4}`},
      ],
      check:'The positive second derivatives establish minima under this model. A limited measured range could force a constrained selection at a boundary.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A constant downwash speed of 1.8 m/s is estimated at a tunnel wing in a 30 m/s stream. Geometric incidence is +6° and the section zero-lift angle is −1°. Use the exact induced angle atan(w/U) and a linear section slope of 5.5 per radian. Find the predicted lift coefficient.',
      label:'Lift coefficient', unit:'', value:5.5*(7*Math.PI/180-Math.atan(.06)), abs:0.0002,
      slips:[
        {value:5.5*7*Math.PI/180,feedback:'This uses geometric incidence without reducing it for downwash.'},
        {value:5.5*(7*Math.PI/180+Math.atan(.06)),feedback:'A downward induced velocity reduces the effective incidence under the stated convention.'},
      ],
      hint:'Form geometric incidence relative to zero lift and subtract the induced angle in consistent units.',
      solution:[
        {text:'The geometrical difference is 7°. The induced angle is in radians.',math:String.raw`\alpha_{\rm eff}-\alpha_{L=0}=7\pi/180-\arctan(1.8/30)`},
        {text:'Multiply by the section slope.',math:String.raw`C_L=5.5[7\pi/180-\arctan(0.06)]\approx0.34235`},
      ],
      check:'The effective angle above zero lift remains positive but is just over half the uncorrected seven degrees.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'An upper-surface record shows rising outer pressure in the downstream direction over several taps. The local wall shear stays positive within the reported uncertainty at all measured points. What does this establish?',
      correct:0,
      options:[
        {text:'An adverse pressure gradient is present. Reversal at the measured wall stations has not been demonstrated.',feedback:'A pressure rise decelerates the outer flow, while the wall measurements still show forward near-wall gradients.'},
        {text:'Separation must begin at the first tap where pressure rises.',feedback:'An attached layer can withstand some adverse pressure gradient before wall shear approaches zero.'},
        {text:'The positive wall shear proves there is no possible separation anywhere downstream.',feedback:'The finite station record does not bound unsampled regions or later flow development.'},
        {text:'The observed pressure rise is a favorable pressure gradient because shear stays positive.',feedback:'The sign of the streamwise pressure derivative sets the adverse or favorable classification for forward flow.'},
      ],
      hint:'Separate the pressure-gradient forcing from the observed response close to the wall.',
      solution:[
        {text:'For forward inviscid outer flow,',math:String.raw`dp_e/ds=-\rho U_e\,dU_e/ds>0`},
        {text:'The edge flow decelerates. Positive wall shear still indicates a forward wall velocity gradient at each sampled point. Additional spatial observations would be needed to locate separation.'},
      ],
      check:'Neither pressure rise nor local shear measurements alone identify the incidence of maximum integrated lift.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A subsonic perfect-gas test has Mach number 0.50 and γ = 1.4. A student uses impact pressure pₜ − p as if it were the dynamic pressure q. Under the given isentropic law, find the positive percentage by which impact pressure exceeds q, relative to q.',
      math:String.raw`p_t/p=(1+0.2M^2)^{3.5},\qquad q/p=0.7M^2`,
      label:'Excess pressure', unit:'%', value:100*((1+.2*.5**2)**3.5-1)/(.7*.25)-100, abs:0.005,
      slips:[
        {value:6.25,feedback:'The leading low-Mach correction is close but the full supplied pressure law is needed at this precision.'},
        {value:106.407,feedback:'This is impact pressure expressed as a percent of q. Remove the original 100% to report the excess.'},
      ],
      hint:'Form a ratio in which the unknown static pressure cancels. Subtract the reference before multiplying by 100.',
      solution:[
        {text:'Normalize both pressure definitions by p.',math:String.raw`(p_t-p)/p=(1.05)^{3.5}-1,\qquad q/p=0.175`},
        {text:'Compute the relative excess.',math:String.raw`100\left[\frac{(1.05)^{3.5}-1}{0.175}-1\right]=6.407\%`},
      ],
      check:'The first correction M²/4 predicts 6.25%, providing a check on the sign and approximate size.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'A tunnel acceptance rule requires C_D ≤ 0.0500 at the requested incidence. The corrected drag reading is 1.44 N with a hard instrument bound of ±0.03 N. Incidence may differ from the requested value by 0.05°. Over that interval assume a linear drag sensitivity of 0.24 N per degree. Reference area is exactly 0.10 m² and dynamic pressure is 300 ± 4 Pa. All adverse limits may coincide. Find signed margin, defined as the allowed ceiling minus the largest compatible coefficient. Give at least five decimal places.',
      label:'Coefficient margin', unit:'', value:.05-1.482/29.6, abs:0.000006,
      slips:[
        {value:.05-1.47/29.6,feedback:'This bound covers force and pressure uncertainty at the indicated incidence. Include the angle correction to the requested incidence.'},
        {value:.05-1.482/30.4,feedback:'At fixed positive drag a larger denominator reduces the coefficient. Use the smallest compatible pressure.'},
      ],
      hint:'Convert incidence uncertainty into force using the local sensitivity. Then maximize the ratio before evaluating margin.',
      solution:[
        {text:'The angle error can add 0.012 N on top of the adverse instrument error.',math:String.raw`D_{\max}=1.44+0.03+0.24(0.05)=1.482\ \mathrm N`},
        {text:'Use the lowest dynamic pressure and retain the sign of the difference.',math:String.raw`m=0.0500-1.482/(296\cdot0.10)=-0.00006757`},
      ],
      check:'Without the incidence uncertainty the point would pass the bound. The complete bound cannot certify the ceiling, even though it does not establish that the true drag exceeds it.',
    }},
  ],
} satisfies Assessment
