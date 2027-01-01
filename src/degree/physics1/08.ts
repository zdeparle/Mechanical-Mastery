import {radians} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/08'
import {reported} from '../discrete'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[radians],
  id:'08', title:'Torque, inertia and fixed-axis motion',
  question:'A loaded rotor spins up more slowly than predicted. Is the extra delay caused by inertia or drag?',
  goals:[
    'Convert angular position and speed into the motion of a chosen point on a rigid rotor.',
    'Find a signed torque about a fixed axis and calculate mass moment of inertia by integration.',
    'Use angular acceleration and energy balances to distinguish inertial and resisting loads.',
  ],
  needs:['Circular acceleration and the radian measure of angles','Work as a force integral','Mass density and integration over a line or area','At 120 rpm a shaft turns twice each second. Convert to radians per second before using a radius. At 50 mm the rim should move at 0.20π m/s.'],
  workshop:'07-02',
  sections:[
    {title:'One angular motion, many linear speeds',steps:[
      {text:'Mark two dots at different radii on a rigid disk with a fixed axle. The dots sweep equal angles in the same time. The outer dot covers a longer arc. Use a signed angle θ in radians, positive counterclockwise when viewing the disk from the positive end of its axis.'},
      {text:'The signed arc coordinate is radius times angle. Differentiate to obtain tangential velocity and tangential acceleration. The inward acceleration is present even when angular speed is steady.',math:String.raw`\begin{aligned}\omega&=\dot\theta,\qquad\alpha=\dot\omega\\v_t&=r\omega,\qquad a_t=r\alpha\\a_{\rm inward}&=r\omega^2\end{aligned}`},
      {text:'An instrument in revolutions per minute counts complete turns. Convert each turn to 2π radians and each minute to 60 seconds before using these formulas. With constant α, the angular displacement is the signed area under the straight angular velocity ramp.',math:String.raw`\Delta\theta=\omega_0t+\tfrac12\alpha t^2`},
    ]},
    {title:'Only the moment about the shaft drives its spin',steps:[
      {text:'Draw a position vector from a chosen point on the shaft axis to the force application point. Torque is the cross product of this vector with the force. Curl the fingers of your right hand from the position vector toward the force through the smaller angle. Your thumb gives the torque direction. Compare it with the previously chosen positive axis to determine the sign. If the vectors are parallel or opposite, their cross product is zero.',math:String.raw`\boldsymbol{\tau}=\mathbf r\times\mathbf F,\qquad\tau_z=xF_y-yF_x`},
      {text:'In the plane, torque magnitude equals force magnitude times the perpendicular distance from the axis to the force line. A purely radial push has zero moment about the axle. It can still load the bearings.'},
      {text:'For a small mass dm at perpendicular radius r, the net tangential force is rα dm. Multiply by r and sum over the body. Internal moments cancel for ordinary paired central interactions. The result describes a rigid assembly turning about one fixed axis.',math:String.raw`\sum\tau_z=I_z\alpha,\qquad I_z=\int r^2\,dm`},
      {text:'Use N·m to report torque and kg·m² for mass moment of inertia. The distance in the inertia integral is measured perpendicular to the axis. Moving a point mass parallel to the shaft changes its distance from a chosen point but leaves its contribution to shaft inertia unchanged. Work also has the base dimensions of force times distance, but is a scalar transfer obtained by integrating torque through an angle.'},
    ]},
    {title:'Build inertia from the mass distribution',steps:[
      {text:'A uniform slender bar of length L and mass M rotates in its plane about one end. A small slice has mass (M/L) dx. Weight each slice by the square of its distance to the axis.',math:String.raw`I_{\rm end}=\frac ML\int_0^L x^2\,dx=\frac{ML^2}{3}`},
      {text:'Using limits −L/2 and L/2 instead gives ML²/12 about a parallel axis through the center. To shift any center-of-mass axis by a perpendicular distance d to a parallel axis, expand the squared distance in the integral. The cross term vanishes because the first mass moment about the center is zero.',math:String.raw`I=I_{\rm cm}+Md^2`},
      {text:'For a flat uniform annulus of inner radius a, outer radius b and mass M, a thin ring carries area 2πr dr. Use the constant mass per area and the axis through the center perpendicular to the face.',math:String.raw`I=\int_a^b r^2\frac{2Mr\,dr}{b^2-a^2}=\tfrac12M(a^2+b^2)`},
      {text:'With a = 0 the result becomes that of a solid disk. As a approaches b at fixed mass the result approaches Mb², the thin hoop. Moving mass toward the rim matters more than adding it near the axle.'},
    ]},
    {title:'Torque through an angle',steps:[
      {text:'Every small mass moves at speed r times the angular speed. Summing its kinetic energy gives one rotational energy for the whole fixed-axis assembly.',math:String.raw`K=\int\tfrac12(r\omega)^2\,dm=\tfrac12 I\omega^2`},
      {text:'The tangential displacement of an application point is r dθ. Multiplying by the tangential force gives torque times the angle increment. A resisting torque does negative work during positive rotation.',math:String.raw`W=\int_{\theta_1}^{\theta_2}\tau_z\,d\theta,\qquad P=\tau_z\omega`},
      {text:'For fixed I, net work changes rotational kinetic energy. Evaluate each torque with its own sign. A motor can deliver positive power at steady angular speed while bearing and process loads absorb all of it.'},
    ]},
  ],
  worked:[
    {title:'Project a force onto its useful moment',prompt:'A lever pin lies 180 mm right and 50 mm below a fixed pivot. A link exerts 40 N right and 65 N up at the pin. Find the torque about the pivot, taking counterclockwise as positive.',steps:[
      {text:'Convert the position components to meters. Both force components try to turn the lever counterclockwise. The horizontal one acts below the pivot.',math:String.raw`\tau_z=[(0.180)(65)-(-0.050)(40)]\,\mathrm{N\,m}`},
      {text:'The upward force contributes 11.7 N·m and the rightward force adds 2.0 N·m, for +13.7 N·m.'},
    ],check:'The result is below the product of the full radius and force magnitude, about 14.26 N·m. Using that product directly would assume a perpendicular pull.'},
    {title:'Release a sensor arm',prompt:'A uniform 1.80 kg bar extends horizontally right from a frictionless pivot at its left end. Its length is 0.450 m. Treat a 0.400 kg sensor 0.350 m from the pivot as a point mass. At release from rest, find angular acceleration and the acceleration of the tip. Use g = 9.80 m/s².',steps:[
      {text:'The bar contributes its distributed inertia and the sensor contributes a point term. The pivot force has no moment about the pivot.',math:String.raw`I=\left[\frac{1.8(0.45)^2}{3}+0.4(0.35)^2\right]\,\mathrm{kg\,m^2}=0.1705\,\mathrm{kg\,m^2}`},
      {text:'Gravity acts on the bar at its center and on the sensor at its own position. Both moments are clockwise.',math:String.raw`\tau_z=-9.8[1.8(0.225)+0.4(0.350)]\,\mathrm{N\,m}=-5.341\,\mathrm{N\,m}`},
      {text:'Dividing by I gives −31.33 rad/s². At release ω is zero, leaving only a tangential tip acceleration, 14.10 m/s² downward.'},
    ],check:'The tip can accelerate faster than a freely falling point because it belongs to a constrained rotating bar. A point nearer the pivot has a smaller tangential acceleration.'},
    {title:'Stop a wheel with a changing brake torque',prompt:'A wheel with inertia 0.080 kg·m² starts at +30 rad/s. A brake applies opposing torque of magnitude 2.0 + 0.50θ in N·m, with θ the positive radian travel from brake onset. Find the angle to the first stop, neglecting other loads.',steps:[
      {text:'The wheel has 36 J of rotational kinetic energy. Use torque integrated over angle to remove this energy.',math:String.raw`36=\int_0^{\theta_s}(2+0.50\theta)\,d\theta=2\theta_s+0.25\theta_s^2`},
      {text:'The positive root is approximately 8.649 rad, or 1.377 revolutions. The torque law was specified only for the motion up to this stop.'},
    ],check:'The brake moment grows from 2.0 to 6.32 N·m. The mean over angle is about 4.16 N·m, consistent with the required 36 J.'},
    {title:'Will the drum exceed the tension channel?',prompt:'A drum of inertia 0.0300 kg·m² and radius 0.100 m raises a 2.00 kg load on a light, taut cable without slip. A drive supplies 3.60 N·m from rest and a resisting torque of 0.240 N·m acts throughout the upward run. Can a 25.0 N tension channel record the first 0.500 s without exceeding range? Use g = 9.80 m/s².',steps:[
      {text:'Take winding rotation and upward travel as positive. The load accelerates with the cable. Tension raises the load but exerts an opposing moment on the drum.',math:String.raw`T-mg=ma,\qquad \tau-C-TR=I\alpha,\qquad a=R\alpha`},
      {text:'Substitute T = m(g + Rα) into the drum equation. Carry the acceleration term to the inertia side.',math:String.raw`(I+mR^2)\alpha=\tau-C-mgR,\qquad\alpha=\frac{1.400\,\mathrm{N\,m}}{0.0500\,\mathrm{kg\,m^2}}=28.0\,\mathrm{rad/s^2}`},
      {text:'The upward acceleration is 2.80 m/s². Tension is 2.00(9.80 + 2.80) = 25.2 N throughout the interval. The channel exceeds its range even though the static weight of 19.6 N fits.'},
      {text:'After half a second the shaft has turned 3.50 rad and the load has climbed 0.350 m. The net drive work after bearing loss is (3.60 − 0.240)(3.50) = 11.76 J.'},
    ],check:'At 14.0 rad/s the drum carries 2.94 J and the load has 1.96 J of kinetic energy. Gravitational energy increased by 6.86 J. Their sum recovers the net drive work.'},
  ],
  practice:[
    {kind:'number',label:'Signed torque about z',unit:'N·m',value:-6.4,abs:0.01,
      prompt:'In the x–y plane, a force of (50, 20) N acts at (−120, 80) mm relative to a pivot. Use x right, y up and z out of the page. What is the z torque?',
      hint:'Convert both distances to meters. Determine the rotation sense of each component separately.',
      slips:[{value:6.4,feedback:'Both an upward force to the left and a rightward force above the pivot turn clockwise. Which sign does that carry?'},{value:1.6,feedback:'The y coordinate multiplies the horizontal force with a minus sign in the z component.'}],
      solution:[
        {text:'Use xFᵧ − yFₓ. The first term is −2.4 N·m and the second contribution is −4.0 N·m.'},
        {text:'Their sum is −6.4 N·m. With the chosen axes the torque points into the page.'},
      ],check:'Both contributions are clockwise, so cancellation would signal a sign error.'},
    reported({kind:'number',label:'Angular travel',unit:'rev',value:9,abs:0.01,
      prompt:'A spindle ramps uniformly from rest to 720 rpm in 1.50 s. How many revolutions occur during the ramp?',
      hint:'Use the average angular speed for a straight ramp. Express the time and the speed in compatible units.',
      slips:[{value:18,feedback:'That would require the final speed for the full ramp. Account for the initial rest.'}],
      solution:[
        {text:'The final speed is 12 rev/s. Constant angular acceleration makes the average 6 rev/s.'},
        {text:'Multiply by 1.50 s to obtain 9 revolutions, or 18π radians.'},
      ],check:'With angular acceleration 16π rad/s² the formula for displacement from rest gives the same 18π radians.'},'revolutions'),
    {kind:'number',label:'Mass moment of inertia',unit:'kg·m²',value:0.12,abs:0.0005,
      prompt:'A 3.0 kg uniform slender bar is 0.60 m long. A perpendicular shaft crosses the bar 0.10 m from its midpoint. Find inertia about that shaft, ignoring the shaft mass.',
      hint:'Start with the axis through the center. The shift distance is measured from the center, even if the bar extends unequally on the two sides.',
      slips:[{value:0.09,feedback:'That is the inertia at the midpoint. Add the parallel-axis term for the offset.'},{value:0.36,feedback:'That would put the shaft through one end. Check the distance from the actual shaft to the midpoint.'}],
      solution:[
        {text:'The central inertia is ML²/12 = 0.090 kg·m². Add Md² = 0.030 kg·m².'},
        {text:'The resulting inertia is 0.120 kg·m². Integrating the same uniform mass from −0.20 m to +0.40 m about the offset shaft gives the same value.'},
      ],check:'The new value lies above the central inertia and below that for an end pivot.'},
    {kind:'choice',prompt:'A spinning disk has a fixed frictionless shaft. A force at the rim always points directly toward the shaft. Which statement about that force is correct?',
      options:[
        {text:'It loads the shaft and does negative work.',feedback:'Compare the force direction with the instantaneous displacement of the application point.'},
        {text:'It loads the shaft with no moment about its axis.',feedback:'The force line crosses the axis and the application point moves tangentially.'},
        {text:'It loads the shaft and maximizes the torque.',feedback:'At a fixed radius maximum torque requires a perpendicular force. Check the angle to the radius here.'},
      ],correct:1,hint:'Find the perpendicular distance from the shaft to the force line.',
      solution:[
        {text:'The moment arm is zero because the line of action passes through the shaft axis. Torque and its contribution to angular acceleration are zero.'},
        {text:'The rim moves perpendicular to the applied force, giving zero power. A shaft reaction can still be required to hold the axis fixed.'},
      ],check:'Redirecting the same force tangent to the rim would maximize its torque magnitude.'},
    {kind:'number',label:'Net work delivered by the rotor',unit:'J',value:24,abs:0.05,
      prompt:'A rigid rotor turns about a fixed axis with inertia 0.160 kg·m². It slows from 20 rad/s to rest and then reaches 10 rad/s in the opposite direction. How much net work does the rotor do on all external loads, including its drive? Ignore internal losses.',
      hint:'First find the work done on the rotor from its change of kinetic energy. Reverse the transfer direction for work delivered by the rotor.',
      slips:[{value:-24,feedback:'This is the work on the rotor. The prompt asks for the transfer from the rotor to the external loads.'},{value:40,feedback:'That adds the magnitudes on the two legs. The rotor receives energy again after the direction change.'}],
      solution:[
        {text:'The rotor begins with 32 J. The reverse spin retains 8 J because kinetic energy depends on the square of angular speed.'},
        {text:'Net work on the rotor is −24 J. Under the stated lossless transfer, it delivers a net +24 J to the external loads.'},
      ],check:'Stopping would deliver 32 J and reaccelerating requires 8 J. Use the signed difference for the two-way transfer.'},
  ],
  assignment:{
    title:'Separate inertia from bearing drag',
    brief:'A bare fixture rotates in the positive direction. Applied torques of 1.20 and 1.80 N·m produce accelerations of 4.00 and 6.50 rad/s² respectively. Now mount a uniform 4.20 kg annulus with radii 0.100 and 0.300 m concentrically on the shaft. With 1.80 N·m applied, the loaded speed rises from 8 to 28 rad/s in 6.25 s. With the applied torque removed it falls from 28 to 8 rad/s in 25.0 s. The same parts keep turning and the loaded resisting torque stays unchanged between powered and coasting runs. Assume constant resisting torque within each configuration over this positive speed band. Mounting the ring may change that torque.',
    deliverables:[
      'Infer the bare inertia and drag from the two powered trials. Predict the loaded acceleration time if drag stayed unchanged.',
      'Determine the loaded inertia and drag without assuming the annulus is uniform. Compare the inferred increase in inertia with the geometric prediction. Explain the value of the coast test.',
      'Check the loaded acceleration run using drive work, resisting work and change in rotational kinetic energy. Propose a data check for speed-dependent drag.',
    ],
    review:[
      {text:'Write applied torque as Iα plus positive drag magnitude C. Subtracting the two bare balances gives I = 0.600/2.50 = 0.240 kg·m² and C = 0.240 N·m. The geometric ring inertia is 0.210 kg·m². Unchanged drag predicts 0.450 × 20/1.56 = 5.769 s.'},
      {text:'The loaded acceleration and coast slopes are +3.20 and −0.800 rad/s². Subtract the balances again, since both runs remain in positive rotation.',math:String.raw`I_{\rm loaded}=\frac{1.80}{3.20-(-0.800)}=0.450\,\mathrm{kg\,m^2}`},
      {text:'During the coast the drive torque vanishes and the speed is still positive, so −C = I(−0.800) in SI units. This gives C = 0.360 N·m. The inferred increase in inertia is 0.450 − 0.240 = 0.210 kg·m², matching the geometric prediction. Using the bare drag in the loaded powered trial alone would instead give 0.4875 kg·m² for the total.'},
      {text:'Mean angular speed on the loaded acceleration run is 18 rad/s, so the shaft turns through 112.5 rad. Drive work is +202.5 J and drag work is −40.5 J. Their sum equals the 162 J kinetic energy increase.'},
      {text:'The two endpoint readings cannot reveal a changing slope. Add a timestamp at the 18 rad/s crossing. Constant drag predicts equal times of 12.5 s for 28 to 18 and 18 to 8 rad/s. A repeatable difference beyond timing uncertainty would challenge the model. If a clutch disconnected rotating mass or changed the drag, the two slopes would belong to different systems. Verify which shafts keep turning and repeat a powered run at another torque before combining the data.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 10.5 Calculating Moments of Inertia',url:'https://openstax.org/books/university-physics-volume-1/pages/10-5-calculating-moments-of-inertia',lookFor:'Identify the perpendicular radius in each integral and the axis used in a shift.'},
    {title:'OpenStax University Physics I, 10.6 Torque',url:'https://openstax.org/books/university-physics-volume-1/pages/10-6-torque',lookFor:'Relate the moment arm to the vector expression for torque.'},
    {title:'OpenStax University Physics I, 10.8 Work and Power for Rotational Motion',url:'https://openstax.org/books/university-physics-volume-1/pages/10-8-work-and-power-for-rotational-motion',lookFor:'Track the sign convention when a rotor slows and reverses.'},
  ],
} satisfies Week
