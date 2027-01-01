import {moment} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/09'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[moment],
  id:'09', title:'Rolling and angular momentum',
  question:'If a spool is pulled to the right, can friction also point to the right?',
  goals:[
    'Relate the velocity of a contact point to center motion and spin with a consistent sign convention.',
    'Predict the onset of rolling and the friction needed to maintain it.',
    'Choose a reference point for an angular impulse balance and test whether angular momentum is conserved.',
    'Track kinetic energy when a moving system changes shape or captures another body.',
  ],
  needs:['Signed torque about an axis and mass moment of inertia','Impulse, momentum and external interactions','Static and kinetic friction models','A rightward force acts at the bottom of a disk. Write τ_z = xF_y − yF_x. Negative y makes the torque positive, which means counterclockwise in the x–y plane.'],
  workshop:'07-01',
  onPaper: {
    after: 'Separate translation from spin',
    title: 'Cord travel on a rolling drum',
    ask: 'How much work does the pull do while the drum center advances 0.60 m to the right? The drum rolls without slipping on a fixed floor. Its rolling radius is 0.20 m. A horizontal cord unwinds without slipping from the top of a concentric hub of radius 0.05 m. A constant 8 N force pulls the cord to the right.',
    steps: [
      {
        text: 'Use the outer radius for the rolling constraint. Take clockwise turn as positive for this calculation.',
        math: '\\Delta\\theta=\\frac{\\Delta x}{R}=\\frac{0.60}{0.20}=3\\ \\mathrm{rad}',
      },
      {
        text: 'At the top tangent, hub rotation carries the cord in the same direction as the center. This adds to the length drawn out by translation.',
        math: 's=\\Delta x+r\\Delta\\theta=0.60+0.15=0.75\\ \\mathrm m',
      },
      {
        text: 'Use the displacement of the cord at the point where the pull acts.',
        math: 'W=Fs=(8)(0.75)=6\\ \\mathrm J',
      },
    ],
    verify:
      'Split the pull into a force at the center and a couple of 0.40 N·m. Their contributions are 4.8 J and 1.2 J. A pull to the right from the lower tangent would reverse the rotational contribution and deliver only 3.6 J over the same advance.',
  },
  sections:[
    {title:'Watch the point that touches the ground',steps:[
      {text:'Take x to the right, y upward and positive angular velocity counterclockwise. A wheel center C moves right with velocity V. The rim point at the bottom also moves relative to C. Its rotational velocity is to the right for positive spin.',math:String.raw`v_{\rm bottom}=V+R\omega,\qquad v_{\rm top}=V-R\omega`},
      {text:'Rolling without slip on a fixed floor imposes zero bottom velocity. For rightward motion this requires clockwise spin, so ω is negative. Differentiate the relation over an interval of rolling to obtain the tangential acceleration constraint.',math:String.raw`V=-R\omega,\qquad a_C=-R\alpha`},
      {text:'At each instant a different material point touches the floor. The point now touching has zero instantaneous velocity but can have nonzero acceleration. At constant rolling speed its acceleration points upward toward the center with magnitude V²/R.'},
      {text:'On a moving belt the bottom point must instead match the belt velocity. In either case friction adjusts to meet the constraint if sufficient, and the direction depends on the tendency to slip.'},
    ]},
    {title:'Separate translation from spin',steps:[
      {text:'For planar rigid motion, write a force equation for the center of mass and a torque equation about that center. For a wheel balanced about its geometric center C, use that same point for the center of mass and the rolling geometry. Define β as the dimensionless inertia ratio. An eccentric wheel would require separate velocities for its two centers.',math:String.raw`\sum F_x=Ma_C,\quad\sum\tau_C=I_C\alpha,\quad\beta=\frac{I_C}{MR^2}`},
      {text:'Summing the kinetic energies of the particles gives a center translation term and a spin term. Their cross term vanishes because the mass-weighted relative velocities sum to zero. For rolling without slip on a fixed surface, V² = R²ω² gives the last equality. On a moving surface keep both terms until you impose the correct contact velocity.',math:String.raw`K=\tfrac12 MV^2+\tfrac12 I_C\omega^2=\tfrac12 M(1+\beta)V^2`},
      {text:'On a fixed rigid floor, static friction at the instantaneously stationary contact does zero net work on an ideal rolling body. It can still affect how the kinetic energy divides between translation and rotation. During slip, calculate the contact velocity before deciding the friction direction.'},
    ]},
    {title:'Choose the point before balancing angular momentum',steps:[
      {text:'A particle traveling in a straight line can carry angular momentum about a point off its path. Use its position relative to a fixed point O and its momentum in the inertial frame. In planar motion the signed perpendicular component is enough.',math:String.raw`\mathbf L_O=\mathbf r_O\times\mathbf p,\qquad L_{O,z}=xp_y-yp_x`},
      {text:'Differentiate the cross product. The term involving velocity crossed with momentum vanishes because these vectors are parallel. For a system of particles, sum the contributions. When two particles exert equal and opposite forces along their line of centers, the two moments about O cancel. Equal and opposite forces on separate parallel lines could instead make a couple. Integrating gives angular impulse about the same fixed point.',math:String.raw`\frac{d\mathbf L_O}{dt}=\boldsymbol\tau_{O,\rm ext},\qquad \Delta\mathbf L_O=\int\boldsymbol\tau_{O,\rm ext}\,dt`},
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
    {title:'Find the friction needed on a slope',prompt:'A thin hoop of inertia MR² rolls from rest down a fixed incline of angle θ above horizontal. Determine its acceleration and the least static coefficient for rolling. Use θ = 22.5° and g = 9.80 m/s². Neglect rolling resistance.',steps:[
      {text:'Without friction the center would accelerate downhill while the hoop kept zero spin. The bottom would slide downhill, so static friction acts uphill. Take downhill and the rolling sense of rotation as positive here.',math:String.raw`Ma=Mg\sin\theta-f,\qquad fR=I_C\frac aR`},
      {text:'Write β = I_C/(MR²). The moment balance gives f = βMa. Substitute into translation, then divide the required friction by the normal reaction Mg cos θ.',math:String.raw`a=\frac{g\sin\theta}{1+\beta},\qquad\mu_{s,\min}=\frac{\beta\tan\theta}{1+\beta}`},
      {text:'With β = 1 the hoop accelerates at 1.87515 m/s² and requires a coefficient of at least 0.207107 to the precision shown. If the available friction falls short, the rolling constraint no longer determines the spin.'},
    ],check:'The bottom point is instantaneously at rest on this fixed slope. Friction supplies the torque for spin while doing zero net work on the hoop.'},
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
    {title:'Spin up a disk on a moving belt',prompt:'A 2.00 kg solid disk of radius 0.100 m starts upright at rest on a horizontal belt moving right at a constant 3.00 m/s. Assume it stays upright and free to translate. Ignore other resistance. Take μₖ = 0.250, g = 10.0 m/s² and I = MR²/2. When does sliding end? How much work does the belt drive supply against this contact, and where does it go?',steps:[
      {text:'Use a fixed floor frame with right and counterclockwise positive. The bottom point initially moves left relative to the belt. Friction of 5.00 N acts rightward on the disk, giving a positive torque.',math:String.raw`a=\frac fM=2.50\,\mathrm{m/s^2},\qquad \alpha=\frac{fR}I=50.0\,\mathrm{rad/s^2}`},
      {text:'Each material point arriving at the bottom has speed component V + Rω. Sliding ends when that component equals the belt velocity. Use t in seconds.',math:String.raw`V+R\omega=(2.50+5.00)t\,\mathrm{m/s}=3.00\,\mathrm{m/s}\quad\Longrightarrow\quad t=0.400\,\mathrm s`},
      {text:'The disk now moves at 1.00 m/s and spins at +20.0 rad/s. It has 1.00 J of translation and 2.00 J of spin. With no further drive force required on the disk, it can maintain this motion.'},
      {text:'The drive opposes the 5.00 N reaction through 1.20 m of belt motion. It supplies 6.00 J. Of this, 3.00 J becomes disk kinetic energy and 3.00 J is dissipated at the sliding interface.'},
    ],check:'The slip speed falls linearly from 3.00 m/s to zero over 0.400 s. The relative slip distance of 0.600 m times 5.00 N accounts for all 3.00 J dissipated.'},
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
    {kind:'choice',prompt:'A rigid wheel of radius R rolls without slip on a stationary level floor. Its center moves right at constant speed V. In the floor frame, what are the velocity and acceleration of the material point touching the floor?',
      options:[
        {text:'Zero velocity and upward acceleration V²/R',feedback:'The translational velocity cancels the spin contribution. The radial acceleration points toward the center above the contact.'},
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
    brief:'A spool of mass 3.00 kg, rolling radius 0.150 m and central inertia 0.0270 kg·m² starts at rest on a fixed level floor. A 10.0 N horizontal pull acts rightward. Compare three routes for the force line, 0.090 m above the center via the hub, through the center via a bearing, and 0.090 m below the center via the hub. For the upper and lower routes the horizontal cord stays tangent without slipping on the hub. For the central route the bearing transmits a force through the axis with no applied couple. Use g = 9.80 m/s² and coefficients 0.120 static and 0.090 kinetic. Neglect all other resistance.',
    deliverables:[
      'Take the height h of the pull above the center as signed. Solve for rightward acceleration and signed friction under rolling. Determine the height where friction changes direction.',
      'Test all three routes against the static bound. For any slipping case, find the initial center and angular accelerations and check the assumed slip direction.',
      'For the upper route, predict speed after the center advances 0.800 m. Check it by matching the applied work to the full kinetic energy. Explain why multiplying the pull by the center travel alone would fail.',
    ],
    review:[
      {text:'Let f be positive rightward and angular acceleration positive counterclockwise. Use Ma = P + f and Iα = Rf − hP with α = −a/R. The inertia ratio β is 0.400.',math:String.raw`a=\frac{P(1+h/R)}{M(1+\beta)},\quad f=\frac{P(h/R-\beta)}{1+\beta}`},
      {text:'Friction changes direction at h = βR = 0.060 m. For the upper, central and lower routes, rolling would require +1.429, −2.857 and −7.143 N. Only the first two fit the 3.528 N limit. Their accelerations are 3.810 and 2.381 m/s².'},
      {text:'On the lower route a frictionless trial would accelerate the center right and spin the spool counterclockwise. Both contributions move the bottom point right relative to the floor. With f = −2.646 N the center accelerates right at 2.451 m/s² and angular acceleration is +18.63 rad/s². The initial horizontal acceleration a + Rα of the bottom point is positive, confirming that slip direction.'},
      {text:'On the upper route a point at height h above the center has horizontal spin velocity −hω. The cord shares the velocity there. Substituting the rolling value ω = −V/R gives V − hω = (1 + h/R)V = 1.60V. The pull moves through 1.28 m and does 12.8 J of work. Static friction contributes zero on the fixed floor.',math:String.raw`V=\sqrt{\frac{2(12.8)}{3(1+0.4)}}\,\mathrm{m/s}\approx2.469\,\mathrm{m/s}`},
      {text:'The independent prediction using V² = 2a times the center displacement agrees. The cord moves farther than the center because the spinning hub pays out additional cord.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 11.1 Rolling Motion',url:'https://openstax.org/books/university-physics-volume-1/pages/11-1-rolling-motion',lookFor:'Trace the velocity of the contact point and identify where no slip enters the force balance.'},
    {title:'OpenStax University Physics I, 11.2 Angular Momentum',url:'https://openstax.org/books/university-physics-volume-1/pages/11-2-angular-momentum',lookFor:'Track the chosen origin whenever the momentum of a translating body contributes.'},
    {title:'OpenStax University Physics I, 11.3 Conservation of Angular Momentum',url:'https://openstax.org/books/university-physics-volume-1/pages/11-3-conservation-of-angular-momentum',lookFor:'Compare angular momentum and kinetic energy before and after a change in mass distribution.'},
  ],
} satisfies Week
