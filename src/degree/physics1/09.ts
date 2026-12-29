import type {Week} from '../types'

export default {
  id:'09', title:'Rolling and angular momentum',
  question:'If a spool is pulled to the right, can friction also point to the right?',
  goals:[
    'Relate the velocity of a contact point to center motion and spin with a consistent sign convention.',
    'Predict the onset of rolling and the friction needed to maintain it.',
    'Choose a reference point for an angular impulse balance and test whether angular momentum is conserved.',
    'Track kinetic energy when a moving system changes shape or captures another body.',
  ],
  needs:['Signed torque about an axis and mass moment of inertia','Impulse, momentum and external interactions','Static and kinetic friction models'],
  workshop:'07-01',
  sections:[
    {title:'Watch the point that touches the ground',steps:[
      {text:'Take x to the right, y upward and positive angular velocity counterclockwise. A wheel center C moves right with velocity V. The rim point at the bottom also moves relative to C. Its rotational velocity is to the right for positive spin.',math:String.raw`v_{\rm bottom}=V+R\omega,\qquad v_{\rm top}=V-R\omega`},
      {text:'Rolling without slip on a fixed floor imposes zero bottom velocity. For rightward motion this requires clockwise spin, so ω is negative. Differentiate the relation over an interval of rolling to obtain the tangential acceleration constraint.',math:String.raw`V=-R\omega,\qquad a_C=-R\alpha`},
      {text:'At each instant a different material point touches the floor. The point now touching has zero instantaneous velocity but can have nonzero acceleration. At constant rolling speed its acceleration points upward toward the center with magnitude V²/R.'},
      {text:'On a moving belt the bottom point must instead match the belt velocity. In either case friction adjusts to meet the constraint if sufficient, and the direction depends on the tendency to slip.'},
    ]},
    {title:'Separate translation from spin',steps:[
      {text:'For planar rigid motion, write a force equation for the center of mass and a torque equation about that center. For a round body of mass M define β as the dimensionless inertia ratio.',math:String.raw`\sum F_x=Ma_C,\quad\sum\tau_C=I_C\alpha,\quad\beta=\frac{I_C}{MR^2}`},
      {text:'Summing the kinetic energies of the particles gives a center translation term and a spin term. Their cross term vanishes because the mass-weighted relative velocities sum to zero. In pure rolling the two terms have a fixed ratio.',math:String.raw`K=\tfrac12 MV^2+\tfrac12 I_C\omega^2=\tfrac12 M(1+\beta)V^2`},
      {text:'On a fixed rigid floor, static friction at the instantaneously stationary contact does zero net work on an ideal rolling body. It can still affect how the kinetic energy divides between translation and rotation. During slip, calculate the contact velocity before deciding the friction direction.'},
    ]},
    {title:'Choose the point before balancing angular momentum',steps:[
      {text:'A particle traveling in a straight line can carry angular momentum about a point off its path. Use its position relative to a fixed point O and its momentum in the inertial frame. In planar motion the signed perpendicular component is enough.',math:String.raw`\mathbf L_O=\mathbf r_O\times\mathbf p,\qquad L_{O,z}=xp_y-yp_x`},
      {text:'Differentiate the cross product. The term involving velocity crossed with momentum vanishes because these vectors are parallel. For a system of particles, sum the contributions and cancel ordinary internal force pairs. Integrating gives angular impulse about the same fixed point.',math:String.raw`\frac{d\mathbf L_O}{dt}=\boldsymbol\tau_{O,\rm ext},\qquad \Delta\mathbf L_O=\int\boldsymbol\tau_{O,\rm ext}\,dt`},
      {text:'For a planar rigid body, add the angular momentum of the center moving about O to the spin about the center. In this scalar equation the subscript z denotes the axis perpendicular to the plane.',math:String.raw`L_{O,z}=(\mathbf r_C\times M\mathbf V_C)_z+I_C\omega`},
      {text:'The center of mass is another valid point for a spin balance even when it accelerates. For an arbitrary moving point A with positions measured from A and momenta measured in the inertial frame, differentiation adds −vₐ × P to the torque. Avoid shifting to a moving point without checking this term.'},
    ]},
    {title:'Conservation still leaves an energy question',steps:[
      {text:'If angular impulse about the chosen axis vanishes over an event, that angular momentum component is unchanged across the event. A large force passing through a fixed hinge can change linear momentum while contributing zero moment about the hinge.'},
      {text:'A rotating assembly that changes shape internally can also conserve axial angular momentum. Compare initial and final states with all parts co-rotating. For the same nonzero L, a smaller inertia gives more rotational kinetic energy.',math:String.raw`\omega=\frac{L}{I},\qquad K_{\rm spin}=\frac{L^2}{2I}`},
      {text:'That increase can come from internal actuators doing work. Conversely, a friction clutch can conserve total axial angular momentum and remove rotational kinetic energy. Identify the interactions before predicting how much energy survives.'},
    ]},
  ],
  worked:[
    {title:'Find the friction needed on a slope',prompt:'A uniform solid cylinder rolls from rest down a fixed incline of angle θ. Its inertia is MR²/2. Determine its acceleration and the least static friction coefficient for rolling. Check θ = 30° and g = 9.80 m/s².',steps:[
      {text:'Use downhill as positive and let f be the uphill friction magnitude. Weight acts through the center, so friction must generate the spin. Use magnitudes for spin in the rolling direction here.',math:String.raw`Ma=Mg\sin\theta-f,\qquad fR=I_Ca/R`},
      {text:'The torque relation gives f = Ma/2. Substitution yields an acceleration of two thirds of g sin θ. The normal reaction is Mg cos θ.',math:String.raw`a=\tfrac23g\sin\theta,\qquad \mu_{s,\min}=\frac{f}{N}=\tfrac13\tan\theta`},
      {text:'At 30° the acceleration is 3.267 m/s² and the required coefficient is about 0.1925. If the available value falls below it, solve the slipping problem separately.'},
    ],check:'As the incline becomes level, both the required friction and acceleration fall to zero.'},
    {title:'Catch the transition from sliding to rolling',prompt:'A 3.0 kg uniform solid disk of radius 0.200 m slides upright on level ground at +6.00 m/s with zero initial spin. Assume it remains upright. The kinetic friction coefficient is 0.200 and g = 9.80 m/s². Find the time to rolling, the rolling speed and the energy loss.',steps:[
      {text:'Initially the bottom point slides right. Leftward friction slows the center and spins the disk clockwise. Use I = MR²/2.',math:String.raw`V=6-\mu_kgt,\qquad \omega=-2\mu_kgt/R`},
      {text:'Set V + Rω to zero to find the first rolling instant. The slip speed falls three times as quickly as the center speed.',math:String.raw`t_*=\frac{6}{3\mu_k g}\approx1.0204\,\mathrm s`},
      {text:'At that instant V = 4.00 m/s and ω = −20.0 rad/s. Kinetic energy drops from 54 J to 24 J of translation plus 12 J of spin, a loss of 18 J. With no other horizontal load, rolling continues without a friction demand.'},
    ],check:'Slip distance is the triangular area under contact speed, about 3.061 m. Multiplication by the 5.88 N friction force gives the same 18 J loss.'},
    {title:'Capture a mass at the end of a hinged bar',prompt:'A stationary uniform 1.50 kg bar hangs vertically from a fixed pivot. A 0.250 kg lump moving right at 4.00 m/s sticks to the lower tip, 0.800 m below the pivot. Neglect gravitational angular impulse during the short impact and hinge friction. Find the angular velocity just after capture.',steps:[
      {text:'The hinge can exchange linear impulse with the system. About that hinge the impulse has no moment. The incident angular momentum is positive since y is negative and momentum points right.',math:String.raw`L_i=-yp_x=0.800\,\mathrm{kg\,m^2/s}`},
      {text:'After capture the bar and lump spin together. Add the bar inertia about its end to the point-mass inertia.',math:String.raw`I=(1.50/3+0.250)(0.800)^2\,\mathrm{kg\,m^2}=0.480\,\mathrm{kg\,m^2}`},
      {text:'Dividing angular momentum by the combined inertia gives +1.667 rad/s. The lower tip moves to the right immediately after impact.'},
    ],check:'Kinetic energy falls from 2.00 to about 0.667 J. A sticking impact can dissipate energy while angular momentum about the pivot is conserved.'},
  ],
  practice:[
    {kind:'number',label:'Center speed',unit:'m/s',value:Math.sqrt(9.8),abs:0.01,
      prompt:'A solid sphere rolls from rest through a vertical drop of 0.700 m without slipping on a fixed track. With I = 2MR²/5 and g = 9.80 m/s², what is its center speed? Ignore losses.',
      hint:'Use the rolling constraint inside the spin energy. What multiple of the center kinetic energy is stored in spin?',
      slips:[{value:Math.sqrt(13.72),feedback:'That result allocates every joule to translation. Include the energy of the rotating sphere.'}],
      solution:[
        {text:'The spin term is 2/5 of the translation term. Equate the full kinetic energy to the decrease in gravitational potential.',math:String.raw`Mgh=\tfrac12 M(1+2/5)V^2`},
        {text:'Cancel mass and solve for speed. The square is 9.80 m²/s², giving 3.13 m/s.'},
      ],check:'A sliding point mass without friction would be faster. A rolling hoop with the same drop would be slower.'},
    {kind:'number',label:'Required horizontal impulse, right positive',unit:'N·s',value:-3,abs:0.01,
      prompt:'A particle initially carries +1.80 kg·m²/s of angular momentum about a fixed point O. A brief horizontal impulse acts when the particle is 0.600 m below O. What signed horizontal impulse cancels that angular momentum? Take positive rotation counterclockwise and neglect position change during the pulse.',
      hint:'Use the vertical coordinate with its sign in the angular impulse −yJₓ.',
      slips:[{value:3,feedback:'A rightward impulse below O adds counterclockwise angular momentum. The desired angular change is clockwise.'}],
      solution:[
        {text:'The required angular impulse is −1.80 kg·m²/s. The moment of the horizontal impulse is −(−0.600 m) times the horizontal impulse.'},
        {text:'Dividing by the positive arm gives −3.00 N·s, a leftward impulse.'},
      ],check:'The horizontal coordinate does not matter for a horizontal impulse. Zero final angular momentum still allows radial motion.'},
    {kind:'choice',prompt:'A wheel rolls without slip on a stationary level floor. Its center moves right at constant speed V. At one instant, what are the velocity and acceleration of the material point touching the floor?',
      options:[
        {text:'Zero velocity and upward acceleration of magnitude V²/R',feedback:'The translational velocity cancels the spin contribution. The radial acceleration points toward the center above the contact.'},
        {text:'Zero velocity and zero acceleration',feedback:'Instantaneous rest does not keep the same material point on the floor. The radius to that point continues to turn.'},
        {text:'Rightward velocity V and zero acceleration',feedback:'Those describe the center. Include the contact point’s motion relative to it.'},
        {text:'Leftward velocity V and downward acceleration V²/R',feedback:'The relative velocity is only one part of the ground velocity. The inward direction points toward the wheel center.'},
      ],correct:0,hint:'Add the center motion to the point’s motion around the center. Constant angular speed still leaves one acceleration component.',
      solution:[
        {text:'At the bottom, V + Rω = 0. Center acceleration and angular acceleration both vanish during this steady roll.'},
        {text:'Centripetal acceleration relative to the center remains. The center lies above the point, so the acceleration is upward.',math:String.raw`R\omega^2=V^2/R`},
      ],check:'That upward acceleration starts lifting this point away as a neighboring point comes into contact.'},
    {kind:'number',label:'Change in rotational kinetic energy',unit:'J',value:4.5,abs:0.01,
      prompt:'A rider and a free-turning stool initially spin together at 2.50 rad/s with combined inertia 2.40 kg·m². The rider pulls weights inward and finishes co-rotating at inertia 1.50 kg·m². Neglect external torque. Find final minus initial rotational kinetic energy.',
      hint:'First conserve angular momentum. Then compare the energies of the two co-rotating states.',
      slips:[{value:0,feedback:'Zero external torque constrains angular momentum. The rider can do work while moving the weights.'},{value:12,feedback:'This is the final kinetic energy. Subtract the initial value to report a change.'}],
      solution:[
        {text:'Angular momentum is 6.00 kg·m²/s. The smaller inertia gives 4.00 rad/s after the pull.'},
        {text:'Initial energy is 7.50 J and final energy is 12.0 J, so the gain is 4.50 J.'},
      ],check:'The kinetic energy ratio is 1.6, the inverse of the inertia ratio. Internal work supplies the increase.'},
    {kind:'number',label:'Common angular velocity',unit:'rad/s',value:2,abs:0.01,
      prompt:'Two coaxial disks, with inertias 0.30 and 0.20 kg·m², rotate at +6.0 and −4.0 rad/s. A friction clutch brings them to a common angular velocity with negligible external angular impulse. Find that signed velocity.',
      hint:'Use a signed sum of axial angular momenta. Once coupled, both disks share the same angular velocity.',
      slips:[{value:5.2,feedback:'Adding both spin magnitudes loses the counter-rotation. One initial angular momentum is negative.'},{value:1,feedback:'A simple average gives equal weight to unequal inertias. Preserve the total angular momentum instead.'}],
      solution:[
        {text:'The initial sum is 1.80 − 0.80 = +1.00 kg·m²/s. The joined disks have inertia 0.50 kg·m².'},
        {text:'The resulting angular velocity is +2.00 rad/s. The larger initial angular momentum sets the final direction.'},
      ],check:'Rotational kinetic energy falls from 7 J to 1 J. The clutch removes the motion of one disk relative to the other.'},
  ],
  assignment:{
    title:'Decide which way the floor pushes a spool',
    brief:'A spool of mass 3.00 kg, rolling radius 0.150 m and central inertia 0.0270 kg·m² starts at rest on a fixed level floor. A 10.0 N horizontal pull acts rightward. Compare three routes for the force line, 0.090 m above the center via the hub, through the center via a bearing, and 0.090 m below the center via the hub. The horizontal cord stays tangent without slipping on the hub. Use g = 9.80 m/s² and coefficients 0.120 static and 0.090 kinetic. Neglect all other resistance.',
    deliverables:[
      'Take the height h of the pull above the center as signed. Solve for rightward acceleration and signed friction under rolling. Determine the height where friction changes direction.',
      'Test all three routes against the static bound. For any slipping case, find the initial center and angular accelerations and check the assumed slip direction.',
      'For the upper route, predict speed after the center advances 0.800 m. Check it by matching the applied work to the full kinetic energy. Explain why multiplying the pull by the center travel alone would fail.',
    ],
    review:[
      {text:'Let f be positive rightward and angular acceleration positive counterclockwise. Use Ma = P + f and Iα = Rf − hP with α = −a/R. The inertia ratio β is 0.400.',math:String.raw`a=\frac{P(1+h/R)}{M(1+\beta)},\quad f=\frac{P(h/R-\beta)}{1+\beta}`},
      {text:'Friction changes direction at h = βR = 0.060 m. For the upper, central and lower routes, rolling would require +1.429, −2.857 and −7.143 N. Only the first two fit the 3.528 N limit. Their accelerations are 3.810 and 2.381 m/s².'},
      {text:'On the lower route the contact tends to slide right. With f = −2.646 N the center accelerates right at 2.451 m/s² and angular acceleration is +18.63 rad/s². The initial horizontal acceleration a + Rα of the bottom point is positive, confirming that slip direction.'},
      {text:'On the upper route the cord speed at the tangent point is V − hω = 1.60V. The pull moves through 1.28 m and does 12.8 J of work. Static friction contributes zero on the fixed floor.',math:String.raw`V=\sqrt{\frac{2(12.8)}{3(1+0.4)}}\,\mathrm{m/s}\approx2.469\,\mathrm{m/s}`},
      {text:'The independent prediction using V² = 2a times the center displacement agrees. The cord moves farther than the center because the spinning hub pays out additional cord.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 11.1 Rolling Motion',url:'https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion',lookFor:'Trace the velocity of the contact point and identify where no slip enters the force balance.'},
    {title:'OpenStax University Physics I, 11.2 Angular Momentum',url:'https://openstax.org/books/university-physics-volume-1/pages/11-2-angular-momentum',lookFor:'Track the chosen origin whenever the momentum of a translating body contributes.'},
    {title:'OpenStax University Physics I, 11.3 Conservation of Angular Momentum',url:'https://openstax.org/books/university-physics-volume-1/pages/11-3-conservation-of-angular-momentum',lookFor:'Compare angular momentum and kinetic energy before and after a change in mass distribution.'},
  ],
} satisfies Week
