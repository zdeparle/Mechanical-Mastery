import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Dynamics · Midterm B', minutes:100,
  description:'Keep signed components throughout. Take counterclockwise as positive in the plane when no other convention is given. Use the stated ideal models for resistance, contact and momentum transfer.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A camera carriage moves along a rail below a fixed sensor. With x the horizontal displacement from the sensor’s vertical line and a fixed height offset of 4 m, the measured range s obeys the relation below. At x = −3 m the measured range decreases at 1.2 m/s and its second time derivative is +0.80 m/s². Find the signed horizontal acceleration.',
      math:String.raw`s^2=x^2+4^2\qquad(x,s\ \mathrm{in\ m})`,
      label:'Horizontal acceleration', unit:'m/s²', value:-0.48, abs:0.0009,
      slips:[
        {value:-4/3,feedback:'The second derivative of s² includes a squared range rate. The same product rule also applies to x².'},
        {value:0.48,feedback:'The horizontal coordinate is negative at this instant. Retain its sign in the differentiated constraint.'},
      ],
      hint:'First use the range rate to find the horizontal speed. Then differentiate both sides of s times its rate equals x times its rate.',
      solution:[
        {text:'The range is 5 m, and its derivative is negative.',math:String.raw`\dot x=\frac{s\dot s}{x}=\frac{5(-1.2)}{-3}=2.00\ \mathrm{m/s}`},
        {text:'The second derivative mixes speeds and accelerations.',math:String.raw`\ddot x=\frac{\dot s^2+s\ddot s-\dot x^2}{x}=\frac{1.44+4.00-4.00}{-3}=-0.480\ \mathrm{m/s^2}`},
      ],
      check:'The carriage moves right but decelerates. Geometry can make the measured range accelerate positively at the same time.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A 5.0 kg follower runs on the inside of a smooth vertical circular guide of radius 2.5 m. Its speed is 4.0 m/s at a point where the inward unit normal is (0.8, −0.6), with y upward. A tangential drive acts, with no radial component. With g = 9.80 m/s², find the compressive normal reaction from the guide.',
      label:'Normal reaction', unit:'N', value:2.6, abs:0.007,
      slips:[
        {value:32,feedback:'This is the net inward force. Gravity supplies a substantial part of that component.'},
        {value:61.4,feedback:'The inward normal has a downward component. Gravity acts partly inward and therefore reduces the needed reaction.'},
      ],
      hint:'Project gravity onto the supplied inward normal. The guide reaction also points inward on the inside surface.',
      solution:[
        {text:'The normal component of weight is positive in the chosen direction.',math:String.raw`\mathbf W\cdot\hat n=(-5\cdot9.80)(-0.6)=29.4\ \mathrm N`},
        {text:'Take inward as positive. At this pose the track can push inward, and weight already supplies most of the required 32 N. The drive contributes only along the tangent.',math:String.raw`N+\mathbf W\cdot\hat n=mv^2/R,\qquad N\ge0`},
        {text:'The net inward force supplies curvature acceleration.',math:String.raw`N=m v^2/R-\mathbf W\cdot\hat n=5(4^2)/2.5-29.4=2.60\ \mathrm N`},
      ],
      check:'The positive result is compatible with one-sided contact. A small drop in speed could bring the required reaction to zero.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A particle moves under a possibly time-dependent central force about a fixed inertial pole. It crosses radius r inward and later crosses 2r outward, with nonzero radial and transverse components on both crossings. What must hold?',
      correct:2,
      options:[
        {text:'The total speed at 2r equals half the speed at r.',feedback:'The angular momentum constraint fixes transverse velocity. The radial contribution to speed may change independently.'},
        {text:'The angular velocity at 2r equals half its value at r.',feedback:'Angular velocity multiplies radius squared in the angular momentum expression.'},
        {text:'Signed transverse velocity halves from r to 2r.',feedback:'Zero moment about the pole preserves mrvθ. Doubling radius halves the transverse component.'},
        {text:'The mechanical energy at 2r equals the energy at r.',feedback:'A time-dependent central field can exchange energy even while exerting no moment about its center.'},
      ],
      hint:'Use a moment balance about the fixed pole. Express angular momentum using both transverse velocity and angular speed.',
      solution:[
        {text:'The central force has zero moment about the pole at every instant.',math:String.raw`H_O=mr^2\dot\theta=mr v_\theta=\mathrm{constant}`},
        {text:'Compare the two radii using that invariant.',math:String.raw`v_{\theta,2}=v_{\theta,1}/2,\qquad\dot\theta_2=\dot\theta_1/4`},
      ],
      check:'The sign of angular momentum cannot change under the assumed force. Radial reversal is compatible with that constraint.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A 6.0 kg slider starts at 5.0 m/s on a straight frictionless level rail. A drive exerts a signed force along the rail which changes from assisting to resisting as shown. No other force acts along the rail. Find the distance from the starting point to the first stop.',
      math:String.raw`F(x)=36-12x\ \mathrm N\qquad(x\ \mathrm{in\ m})`,
      label:'First stopping position', unit:'m', value:3+Math.sqrt(21.5), abs:0.009,
      slips:[
        {value:3,feedback:'The force vanishes there, so speed is maximal. Stopping requires all accumulated kinetic energy to be removed.'},
        {value:6,feedback:'The positive and negative force areas cancel there, leaving the original kinetic energy intact.'},
      ],
      hint:'Write the kinetic energy at x as initial kinetic energy plus the signed area under the force curve. Solve for its first positive zero.',
      solution:[
        {text:'Initial energy is 75 J. Integrating the force gives a concave quadratic energy profile.',math:String.raw`K(x)=75+\int_0^x(36-12s)\,ds=75+36x-6x^2`},
        {text:'Complete the square and select the positive root along the forward path.',math:String.raw`0=129-6(x-3)^2,\quad x=3+\sqrt{129/6}=7.637\ \mathrm m`},
      ],
      check:'At x = 6 m the slider still has its initial speed. The additional resisting region beyond that point absorbs the remaining 75 J.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'Two smooth carts of masses 3 and 6 kg move on a level line. The 3 kg cart on the left moves at +5 m/s and the 6 kg cart ahead at +1 m/s. After a short impact, the lighter cart is at +1.4 m/s. External impulse is negligible. Determine the coefficient of restitution.',
      label:'Restitution coefficient', unit:'', value:0.35, abs:0.0007,
      slips:[
        {value:1.4/5,feedback:'Restitution compares relative normal speeds, rather than one cart’s two laboratory speeds.'},
        {value:0.7,feedback:'This divides the outgoing speed of the heavier cart by the closing speed without subtracting the lighter cart’s motion.'},
      ],
      hint:'Use conservation of momentum to find the missing outgoing velocity. Then compare the post-impact separation speed with the incident closing speed.',
      solution:[
        {text:'The pair has initial momentum of 21 kg·m/s. The lighter cart takes 4.2 kg·m/s away.',math:String.raw`v_B=(21-3(1.4))/6=2.80\ \mathrm{m/s}`},
        {text:'The relative normal speed changes from closing at 4 m/s to opening at 1.4 m/s.',math:String.raw`e=(2.8-1.4)/(5-1)=0.350`},
      ],
      check:'The final speed of the front cart exceeds that of the rear cart, and the inferred coefficient lies within the passive range.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Two tracked points on a rigid planar plate are 0.50 m apart. At one instant each has the same nonzero velocity vector. No acceleration data are available. What follows?',
      correct:1,
      options:[
        {text:'The plate continues in pure translation after the measurement.',feedback:'Equality at one instant places no constraint on angular acceleration thereafter.'},
        {text:'The plate is translating at this instant with no finite rotation center.',feedback:'The velocity difference of separated points vanishes only for zero planar spin. All points then have the same nonzero velocity.'},
        {text:'The rotation center at this instant is halfway between the markers.',feedback:'Rotation about their midpoint would give opposite velocity vectors.'},
        {text:'The parallel velocity normals leave the current rotation rate undetermined.',feedback:'The direct rigid-body velocity difference remains valid when a graphical normal construction becomes singular.'},
      ],
      hint:'Apply the rigid velocity relation to the two distinct points. Consider what zero relative velocity implies for every other point on the plate.',
      solution:[
        {text:'The separation vector is in the plane and nonzero. Rotation through a nonzero angular rate would produce a nonzero relative velocity.',math:String.raw`\mathbf0=\mathbf v_B-\mathbf v_A=\omega\hat k\times\mathbf r_{B/A}\quad\Rightarrow\quad\omega=0`},
        {text:'The remaining velocity field is uniform and nonzero at this instant, so no finite point has zero velocity.'},
      ],
      check:'An angular acceleration could immediately begin changing that field. No acceleration claim follows from this snapshot.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A rotating platform has fixed origin O, angular velocity +2 rad/s and angular acceleration −3 rad/s². At the instant of interest its x,y axes align with the inertial axes. A small carriage has position (0.40, 0.20) m and relative velocity (0.10, −0.60) m/s in the rotating axes. The inertial x acceleration is measured as +0.70 m/s². What x acceleration does an observer fixed to the platform assign to the carriage?',
      label:'Relative x acceleration', unit:'m/s²', value:-0.7, abs:0.002,
      slips:[
        {value:1.7,feedback:'This includes the angular and centripetal terms but misses the x component of Coriolis acceleration.'},
        {value:0.7,feedback:'The inertial acceleration already includes terms from the moving platform. Solve for the part measured relative to it.'},
      ],
      hint:'Resolve the transport equation along x at the stated instant. The angular-acceleration and Coriolis terms use y position and y relative velocity respectively.',
      solution:[
        {text:'Differentiate position in the rotating basis twice. Rotation acts once on the changing relative velocity and once on the transport velocity through the changing position. These two contributions give the factor of two.',math:String.raw`\mathbf a=\mathbf a_r+\boldsymbol\alpha\times\mathbf r+\boldsymbol\omega\times(\boldsymbol\omega\times\mathbf r)+2\boldsymbol\omega\times\mathbf v_r`},
        {text:'At fixed origin the x components of the transport terms are −αy, −ω²x and −2ωvᵣᵧ.',math:String.raw`a_x=a_{r,x}-(-3)(0.20)-2^2(0.40)-2(2)(-0.60)=a_{r,x}+1.40`},
        {text:'Subtract the moving-frame contributions from the measured inertial value.',math:String.raw`a_{r,x}=0.70-1.40=-0.700\ \mathrm{m/s^2}`},
      ],
      check:'The three transport terms sum to the right, so a leftward relative acceleration can coexist with a rightward inertial one.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A sensor on a vehicle following a level curved track measures acceleration magnitude 6.5 m/s² and speed 8 m/s. Independent speed data give dv/ds = −0.3125 s⁻¹ at that point, where s is distance along the track. Infer the local radius of curvature.',
      label:'Radius of curvature', unit:'m', value:64/6, abs:0.018,
      slips:[
        {value:64/6.5,feedback:'This uses the entire acceleration as a normal component. The slowing motion also has tangential acceleration.'},
        {value:16,feedback:'The components are perpendicular. Recover the normal part using squared magnitudes rather than subtraction of magnitudes.'},
      ],
      hint:'Convert speed derivative per meter into acceleration. The tangential and normal components form a right triangle.',
      solution:[
        {text:'By the chain rule the tangential acceleration is negative. Its magnitude removes part of the measured acceleration budget.',math:String.raw`a_t=v\frac{dv}{ds}=8(-0.3125)=-2.50\ \mathrm{m/s^2}`},
        {text:'Use the positive normal magnitude for curvature radius.',math:String.raw`a_n=\sqrt{6.5^2-2.5^2}=6.00\ \mathrm{m/s^2},\qquad \rho=v^2/a_n=10.667\ \mathrm m`},
      ],
      check:'The normal component is smaller than the total acceleration. Treating the sensor magnitude as entirely centripetal would underestimate the radius.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A wagon initially moves along +x with positive speed. Material drains vertically in the wagon frame. No mass enters, there is no external horizontal force and the released material never contacts the wagon again. As mass falls, what happens to the wagon and remaining contents?',
      correct:0,
      options:[
        {text:'At fixed speed, x momentum falls in proportion to mass.',feedback:'Each parcel leaves with the wagon’s horizontal velocity. It carries momentum away without providing relative horizontal thrust.'},
        {text:'Speed rises as mass leaves, keeping x momentum fixed.',feedback:'A closed material system conserves momentum. The wagon alone loses material that carries horizontal momentum.'},
        {text:'Speed falls as the departing material carries away x momentum.',feedback:'Outflow also removes inertia in the same proportion. Zero relative horizontal speed gives no acceleration.'},
        {text:'Speed and x momentum stay fixed during the vertical discharge.',feedback:'The outflow is vertical relative to the wagon. In the ground frame it has the wagon’s horizontal velocity.'},
      ],
      hint:'Compare the ground-frame momentum flux with the velocity of the departing material relative to the wagon.',
      solution:[
        {text:'Take a positive outward mass rate q. The stream has horizontal velocity u = v in the inertial frame.',math:String.raw`\frac{d(mv)}{dt}=-qv,\qquad \frac{dm}{dt}=-q`},
        {text:'Expanding the derivative cancels the mass-loss term, leaving zero acceleration.',math:String.raw`m\dot v-qv=-qv\quad\Rightarrow\quad\dot v=0`},
      ],
      check:'Including all released material restores the constant horizontal momentum of the complete isolated system.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'Two points on a rigid plate have positions A = (0, 0) and B = (0.60, 0.20) m at this instant. Their measured velocities are (1.2, 0.6) and (0.6, 2.4) m/s. Find the x coordinate of the instantaneous center of zero velocity in these axes.',
      label:'Center x coordinate', unit:'m', value:-0.2, abs:0.0004,
      slips:[
        {value:0.2,feedback:'Check the position from the center to A. The positive vertical velocity at A and positive spin put the center to the left.'},
        {value:0.4,feedback:'That coordinate is the y position of the center. The vertical velocity determines its horizontal displacement.'},
      ],
      hint:'Recover the signed spin from the velocity difference. Write A’s velocity as a rotation about the unknown center.',
      solution:[
        {text:'The measured difference fixes the angular velocity independently from either component.',math:String.raw`(-0.6,1.8)=\omega(-0.20,0.60)\quad\Rightarrow\quad\omega=3\ \mathrm{rad/s}`},
        {text:'A is the coordinate origin. Its velocity relative to the center has components (ωyC, −ωxC).',math:String.raw`x_C=-v_{A,y}/\omega=-0.6/3=-0.200\ \mathrm m`},
      ],
      check:'The center is at (−0.20, 0.40) m. Rotating the offset to B at 3 rad/s reproduces both measured components of B’s velocity.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A wheel rolls without slip on a horizontal conveyor moving to the right and accelerating rightward at b > 0. Its center stays at a fixed height. At one instant it has nonzero angular velocity ω. What is the acceleration of the material point on the wheel then touching the conveyor? Use radius R.',
      correct:3,
      options:[
        {text:'Horizontal component b rightward, vertical component zero.',feedback:'The tangential accelerations agree, but the rotating tread point has inward acceleration that the straight belt does not share.'},
        {text:'Horizontal component zero, vertical component zero.',feedback:'A no-slip relation constrains tangential motion. It does not make the material accelerations vanish.'},
        {text:'Horizontal component zero, vertical component Rω² upward.',feedback:'The accelerating conveyor changes the tangential velocity constraint. The contact acceleration along the belt equals b.'},
        {text:'Horizontal component b rightward, vertical component Rω² upward.',feedback:'The no-slip derivative determines the tangential component. The centripetal acceleration of a tread point at the bottom points upward.'},
      ],
      hint:'Differentiate the rolling constraint along the belt. For the vertical component, track the rotation of a particular point of tread.',
      solution:[
        {text:'With counterclockwise spin positive, contact speed along the belt is the center speed plus Rω. The rolling condition holds throughout the motion.',math:String.raw`v_G+R\omega=v_{\rm belt},\qquad a_G+R\alpha=b`},
        {text:'The wheel’s bottom point also has centripetal acceleration toward the center, while the center has no vertical acceleration.',math:String.raw`\mathbf a_P=b\hat{\mathbf i}+R\omega^2\hat{\mathbf j}`},
      ],
      check:'As b tends to zero, the familiar upward-only acceleration for a steady conveyor remains. A different tread point touches the belt at the next instant.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'An 8 kg slider enters a level region at 6 m/s and leaves at 2 m/s. Its only horizontal force during passage is a resistance of magnitude 4 + 2v newtons, with v in m/s. Determine the distance traveled in the region.',
      label:'Distance', unit:'m', value:16-8*Math.log(2), abs:0.014,
      slips:[
        {value:4*Math.log(2),feedback:'This is elapsed time in seconds from integrating m dv/F. For distance, retain the extra speed factor.'},
        {value:16,feedback:'That result omits the constant 4 N part of the resistance.'},
      ],
      hint:'Write m v dv/dx = −(4 + 2v). Change the integration variable from distance to speed and separate the rational integrand.',
      solution:[
        {text:'Use position instead of time as the independent variable while the slider is moving forward. The speed decreases, so the negative resistance gives positive travel as v drops from 6 to 2.',math:String.raw`8\dot v=8v\frac{dv}{dx}=-(4+2v),\qquad dx=-\frac{8v}{4+2v}\,dv`},
        {text:'Reverse the speed limits when removing the minus sign. Split the fraction into a constant and a reciprocal.',math:String.raw`x=\int_2^6\frac{8v}{4+2v}\,dv=4\int_2^6\left(1-\frac{2}{v+2}\right)\,dv`},
        {text:'Integrate over the speed interval. The logarithm takes a dimensionless ratio.',math:String.raw`x=4[4-2\ln(8/4)]=16-8\ln2=10.455\ \mathrm m`},
      ],
      check:'The kinetic energy falls by 128 J. Dividing by the distance gives a mean opposing force of about 12.24 N, between the endpoint values 8 and 16 N.',
    }},
  ],
} satisfies Assessment
