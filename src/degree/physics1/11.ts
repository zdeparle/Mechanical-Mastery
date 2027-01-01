import {inward} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/11'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[inward],
  id:'11', title:'Gravity, orbits and escape',
  question:'A probe flies sideways below circular speed. How close to the surface will it come on the next pass?',
  goals:[
    'Relate the local constant-g model to the inverse-square force and quantify its error.',
    'Distinguish circular motion, escape and apparent weightlessness.',
    'Combine energy with angular momentum to find the turning radii of an orbit.',
    'Test a closest-approach requirement against a bounded speed error.',
  ],
  needs:['Work from a force integral and a chosen energy zero','Inward acceleration on a circle','Angular momentum about a fixed center','A velocity has 3 km/s radially outward and 4 km/s transverse. Use 5 km/s for kinetic energy. Only the transverse component enters angular momentum about the center.'],
  workshop:'06-04',
  sections:[
    {title:'Distance from the center matters',steps:[
      {text:'Use a spherical, nonrotating planet of mass M and a much smaller test body outside it. For a spherically symmetric mass distribution the exterior field acts as if the mass were concentrated at the center. Define μ = GM, in m³/s². Let the radial unit vector point outward.',math:String.raw`\mathbf F=-\frac{\mu m}{r^2}\hat{\mathbf e}_r,\qquad r=R+h`},
      {text:'Here R is surface radius and h is altitude. The acceleration has magnitude μ/r². Different masses in the same field accelerate equally when gravity is the only interaction. This formula needs modification inside the planet.'},
      {text:'Choose zero gravitational potential energy at infinite separation. Integrate the radial force, remembering that the force equals the negative potential slope. A finite distance gives negative potential energy.',math:String.raw`U(r)=-\frac{\mu m}{r},\qquad \Delta U=\mu m\left(\frac1{r_i}-\frac1{r_f}\right)`},
      {text:'Starting at the surface, factor the exact change into the familiar surface estimate and a correction. This gives a direct error test for treating gravity as uniform.',math:String.raw`\Delta U=\frac{m g_0 h}{1+h/R},\qquad g_0=\frac{\mu}{R^2}`},
    ]},
    {title:'Falling around a planet',steps:[
      {text:'For a circular orbit, gravity supplies the full inward acceleration. The body falls away from its tangent at exactly the rate required by the curve. A freely falling scale shares that acceleration and supplies no normal force even where gravity is strong.',math:String.raw`\frac{v_c^2}{r}=\frac{\mu}{r^2},\qquad v_c=\sqrt{\frac{\mu}{r}}`},
      {text:'Divide the circumference by speed to find the period. Increasing orbit radius lowers the speed while increasing the travel distance. Both effects lengthen the period.',math:String.raw`T=2\pi\sqrt{\frac{r^3}{\mu}}`},
      {text:'Subtract the gravitational term from the kinetic term per unit mass. The sum is called specific mechanical energy ε. A circular orbit has ε = −μ/(2r). To coast outward to infinity with zero residual speed requires ε = 0.',math:String.raw`\varepsilon=\frac{v^2}{2}-\frac{\mu}{r},\qquad v_{\rm esc}=\sqrt{2\mu/r}`},
      {text:'Escape speed is a required local speed, measured from the central body in this model. A vehicle already in circular orbit can use its existing motion. Energy alone cannot guarantee an unobstructed path if the initial direction aims into the surface.'},
    ]},
    {title:'Find an orbit from its two conserved quantities',steps:[
      {text:'Gravity points through the center and exerts zero torque about it. The specific angular momentum magnitude ℓ is the radius times the transverse speed. A short displacement sweeps a triangle of area approximately half the radius times the transverse displacement.',math:String.raw`\ell=rv_\perp,\qquad \frac{dA}{dt}=\frac{\ell}{2}`},
      {text:'This constant area rate is Kepler’s second law. At closest approach, called periapsis, and farthest approach, called apoapsis, radial speed vanishes. For a noncircular bound orbit with nonzero angular momentum, both turning radii give the same specific energy with v = ℓ/r. A purely radial fall has no inner turn outside the central body.',math:String.raw`\varepsilon=\frac{\ell^2}{2r^2}-\frac{\mu}{r}\quad\text{at either turning radius}`},
      {text:'Multiply by r². The two roots of this quadratic sum to −μ/ε. For an ellipse the central mass lies at one focus and the sum of the closest and farthest radii is the major axis 2a. These relations give the energy and speed at any radius.',math:String.raw`\varepsilon=-\frac{\mu}{2a},\qquad v^2=\mu\left(\frac{2}{r}-\frac1a\right)`},
      {text:'Use the geometry of a Kepler ellipse to connect the two turning radii to its width. Let the focus be a distance c from the center along the major axis. The vertex distances from that focus are a − c and a + c. At a minor-axis tip the two focal distances are equal. Each is a, since the two distances sum to 2a everywhere on the ellipse.'},
      {text:'The minor-axis tip, the center and a focus form a right triangle of legs b and c. Thus b² is the product of the vertex distances. The turning-radius quadratic gives the same product from its constant and leading coefficients.',math:String.raw`r_p r_a=(a-c)(a+c)=b^2=\frac{-\ell^2}{2\varepsilon}=\frac{a\ell^2}{\mu}`},
      {text:'Kepler’s period law uses a in place of the circular radius. With semiminor axis b, the ellipse has area πab. The turning-radius product gives b² = rₚrₐ = aℓ²/μ. Divide area by the constant area rate.',math:String.raw`T=\frac{2\pi ab}{\ell}=2\pi\sqrt{\frac{a^3}{\mu}}`},
      {text:'A negative energy indicates a bound Kepler trajectory, but an ellipse may intersect the planet. Compare its minimum center distance with the physical radius. These equations assume no thrust, drag or other bodies.'},
    ]},
  ],
  worked:[
    {title:'Measure the error in a surface approximation',prompt:'A spherical planet has μ = 4.00 × 10¹⁴ m³/s² and radius 6400 km. Compare the exact potential gain per kilogram to the surface-g estimate for a rise of 1600 km. Then find the gravity at that altitude.',steps:[
      {text:'Use center distances 6.40 and 8.00 million meters. Surface gravity is 9.765625 m/s². The constant-g estimate is 15.625 MJ per kilogram.'},
      {text:'The height is one quarter of the planet radius. Divide the estimate by 1.25 for an exact gain of 12.50 MJ per kilogram. The estimate exceeds the true gain by 25% of the true value.',math:String.raw`\frac{\Delta U}{m}=\mu\left(\frac{1}{6.40\times10^6}-\frac{1}{8.00\times10^6}\right)\mathrm{m^{-1}}`},
      {text:'Local gravity at the upper point is 6.25 m/s². The average gravitational acceleration over this radial distance is 12.50 million J/kg divided by 1.60 million meters, or 7.8125 m/s².'},
    ],check:'The spatial average lies between the two endpoint values. Including orbital kinetic energy would address a different energy budget.'},
    {title:'Separate escape speed from the required speed increase',prompt:'A spacecraft circles a planet at center distance 8000 km. Use μ = 4.00 × 10¹⁴ m³/s². Find the circular speed, period and ideal instantaneous forward speed increase that just permits escape.',steps:[
      {text:'The circular speed is about 7071.1 m/s. Circumference divided by this speed gives a period of 7108.6 s, about 118.5 min.'},
      {text:'Set the post-change specific energy to zero. The escape speed here is exactly 10000 m/s for the given model. A forward change can use the existing velocity.',math:String.raw`\Delta v=(\sqrt2-1)v_c\approx2928.9\,\mathrm{m/s}`},
      {text:'The ideal speed change assumes negligible change in position during the impulse. A finite burn would require a trajectory model.'},
    ],check:'The kinetic energy gain per unit mass is 25.0 MJ/kg, equal in magnitude to the original negative specific orbital energy.'},
    {title:'When both bodies move',prompt:'Two equal isolated masses orbit their common center on circles, maintaining separation d. Compare their period with the period predicted by treating one as fixed and the other as a test body at radius d. Denote each mass by M.',steps:[
      {text:'Each body travels on a circle of radius d/2, while the force depends on the full separation d. Both share one angular speed.',math:String.raw`\omega^2\frac{d}{2}=\frac{GM}{d^2}\quad\Rightarrow\quad \omega^2=\frac{2GM}{d^3}`},
      {text:'The actual period is 1/√2 times the fixed-center prediction. In the exact two-body relative orbit the gravitational parameter is G times the sum of the masses.'},
    ],check:'When one mass becomes negligible the parameter approaches GM for the dominant mass and the test-body model returns.'},
    {title:'Is the recorder really at closest approach?',prompt:'At radius 3200 km a probe measures outward radial speed 600 m/s and transverse speed 1000 m/s in a fixed planet-centered frame. The planet has radius 1800 km and μ = 3.20 × 10¹² m³/s². Assume only spherical gravity. The transverse speed matches local circular speed. Could this be a circular orbit? Find both turning radii and the minimum altitude.',steps:[
      {text:'The radial speed is nonzero, so the probe is already moving away from its nearest point. Both components carry energy, but only transverse speed contributes to angular momentum about the planet.',math:String.raw`\begin{aligned}\varepsilon&=\tfrac12(v_r^2+v_\perp^2)-\mu/r=-320000\,\mathrm{J/kg}\\ \ell&=rv_\perp=3.20\times10^9\,\mathrm{m^2/s}\end{aligned}`},
      {text:'Negative energy gives a bound orbit. At either turning point vᵣ = 0. Multiply the energy equation there by the square of the unknown radius R.',math:String.raw`\varepsilon R^2+\mu R-\tfrac12\ell^2=0`},
      {text:'Use b = R/(1000 km) to keep the coefficients small. Substitution yields two positive roots.',math:String.raw`b^2-10b+16=(b-2)(b-8)=0`},
      {text:'The radii are 2000 km and 8000 km. Both lie outside the body, and the recorded point lies between them. Minimum altitude is 200 km. Matching one velocity component hid a large change in radius.'},
    ],check:'The semimajor axis from the two radii is 5000 km. Independently, −μ/(2ε) gives the same length. Reversing the radial velocity would put the probe on its inward leg with unchanged turning radii.'},
  ],
  practice:[
    {kind:'number',label:'Local gravitational acceleration magnitude',unit:'m/s²',value:4,abs:0.01,
      prompt:'A nonrotating spherical world has surface gravity 9.00 m/s². Find the magnitude at an altitude equal to half its radius.',
      hint:'Measure both radii from the planet center. Use the ratio so the unknown mass cancels.',
      slips:[{value:36,feedback:'This uses altitude alone as the distance. Include the radius between the surface and the center.'},{value:6,feedback:'The force depends on the inverse square of distance. Square the radius ratio.'}],
      solution:[
        {text:'At the observation point the center distance is 1.5R. Divide surface gravity by 1.5².'},
        {text:'The field magnitude is 4.00 m/s², directed inward.',math:String.raw`g(1.5R)=g(R)\left(\frac{R}{1.5R}\right)^2`},
      ],check:'Only the distance ratio is needed. The field weakens as expected above the surface.'},
    {kind:'choice',prompt:'An astronaut floats beside an unpowered satellite in circular orbit. Neglect the variation of gravity across them. Why does a scale between them read zero?',
      options:[
        {text:'Gravity vanishes at the orbital altitude.',feedback:'A circular path still requires inward acceleration. Which interaction supplies it?'},
        {text:'Both bodies share the same free-fall acceleration.',feedback:'They follow nearly the same free-fall path. The scale senses a contact force.'},
        {text:'A real outward force balances gravity in an inertial frame.',feedback:'Zero net force would give a straight-line path in that frame. The orbit is curved.'},
        {text:'The astronaut loses inertial mass in orbit.',feedback:'An applied push would still cause a finite acceleration. What does the scale physically measure?'},
      ],correct:1,hint:'Imagine releasing a small object just beside the spacecraft. Compare its immediate acceleration with that of the hull.',
      solution:[
        {text:'Gravity supplies the inward acceleration of both astronaut and spacecraft. In a local free-fall approximation their relative acceleration vanishes without a support force.'},
        {text:'A force scale measures the support it transmits. Small field gradients over a finite separation can produce relative motion over time.'},
      ],check:'Thrust from the spacecraft could create a scale reading without an appreciable change of altitude.'},
    {kind:'number',label:'Escape speed',unit:'m/s',value:3000,abs:1,
      prompt:'A small spherical moon has μ = 4.50 × 10¹² m³/s² and radius 1000 km. Find the minimum radial outward launch speed from its airless surface for an unpowered escape. Neglect rotation and other bodies.',
      hint:'Choose potential zero at infinity and set the limiting final speed there to zero.',
      slips:[{value:Math.sqrt(4.5e6),feedback:'This speed would give a circular orbit just above the surface if directed tangentially. The minimum escape speed gives zero total energy. Greater speeds leave positive energy.'}],
      solution:[
        {text:'The radius is 1.00 × 10⁶ m. The initial kinetic energy per unit mass must equal μ/R = 4.50 × 10⁶ J/kg.'},
        {text:'Multiply by two before taking the square root.',math:String.raw`v_{\rm esc}=\sqrt{9.00\times10^6}\,\mathrm{m/s}=3000\,\mathrm{m/s}`},
      ],check:'At exactly this speed the radial trajectory has positive speed at every finite radius and approaches zero speed only at infinity.'},
    {kind:'number',label:'Period of the ellipse',unit:'h',value:16,abs:0.01,
      prompt:'A circular orbit of radius r around a planet takes 2.00 h. A different test body orbits the same planet with closest and farthest center distances 2r and 6r. What is its period?',
      hint:'Find the semimajor axis from the two turning radii. Take the square root after comparing period squares.',
      slips:[{value:8,feedback:'The period grows faster than linearly with the semimajor axis.'},{value:128,feedback:'The cube of the axis ratio gives a ratio of squared periods. Take its square root.'}],
      solution:[
        {text:'The new semimajor axis is half the sum of 2r and 6r, giving 4r.'},
        {text:'Kepler’s period law then gives a factor of eight in time.',math:String.raw`T=2.00\,\mathrm h\,(4)^{3/2}=16.0\,\mathrm h`},
      ],check:'A circle at radius 4r would have this same period even though the ellipse changes speed during the orbit.'},
    {kind:'number',unitWords:'v1',label:'Speed at farthest approach',unit:'km/h',value:7200,abs:0.1,
      prompt:'At its nearest point a probe is 4000 km from a body’s center and moves at 5.00 km/s. At its farthest point the center distance is 10000 km. With central gravity alone, find the speed there in kilometers per hour.',
      hint:'Velocity is transverse at both turning radii. Conserve the product of radius and speed, then convert time units.',
      slips:[{value:2,feedback:'That is the speed in km/s. Convert the number of kilometers traveled per hour.'}],
      solution:[
        {text:'Angular momentum per unit mass is 4000 × 5.00 = 20000 km²/s. Divide by 10000 km for 2.00 km/s at the larger radius.'},
        {text:'One hour contains 3600 seconds, so the required speed is 7200 km/h.'},
      ],check:'The orbital speed decreases as the probe climbs. The two turning-point velocities point in opposite directions, but both give the same angular momentum direction.'},
  ],
  assignment:{
    title:'Set a speed command for a close pass',
    brief:'A probe passes a spherical moon tangentially at a center distance of 2400 km. The moon has radius 1500 km and μ = 2.40 × 10¹² m³/s². Command a speed from 880 through 940 m/s in whole meters per second. The actual speed differs by at most 5 m/s. The probe must stay at least 120 km above the surface. Treat the initial position and direction as exact and neglect other forces.',
    deliverables:[
      'For an exact speed of 900 m/s, decide which turning point this is. Find the opposite radius, altitude, speed and elapsed time to that point.',
      'Derive the formal periapsis radius for the allowed speed band. Check whether every predicted turning point is outside the moon. Does a 900 m/s command guarantee the required altitude under the stated error?',
      'Choose the smallest permissible command that does. Quantify the remaining worst-case altitude margin and name one model uncertainty that could consume it.',
    ],
    review:[
      {text:'The local circular speed is 1000 m/s. Even the largest possible launch is slower. With zero radial speed, gravity curves the path inward more sharply than a circle at this radius would require. The initial point is apoapsis.'},
      {text:'Let rₐ be 2400 km and q the actual speed divided by 1000 m/s. With v² = q²μ/rₐ, the initial specific energy is (q²/2 − 1)μ/rₐ. Set it equal to −μ/(2a) to obtain a, then use rₚ = 2a − rₐ.',math:String.raw`a=\frac{r_a}{2-q^2},\qquad r_p=r_a\frac{q^2}{2-q^2}`},
      {text:'At 900 m/s, a ≈ 2016.81 km and rₚ ≈ 1633.61 km. The altitude is 133.61 km. Conservation of angular momentum gives about 1322.22 m/s. Half the elliptical period gives about 5808 s to periapsis.'},
      {text:'The formal periapsis radius increases throughout this band because its derivative with respect to q is 4rₐq/(2 − q²)² > 0. Thus the slow end of each error interval governs. The lowest possible actual speed, 875 m/s, gives 1488.61 km. The probe would hit the 1500 km surface before reaching that mathematical turning point. At 895 m/s the minimum altitude is about 103.42 km. A 900 m/s command therefore fails the worst-case test.'},
      {text:'At the required radius rₚ = 1620 km, rearrange the ratio to get q² = 2rₚ/(rₐ + rₚ). Take the positive root. The threshold actual speed is approximately 897.7584 m/s. Add the 5 m/s error allowance and round up to 903 m/s. At the low endpoint of 898 m/s the altitude is about 121.46 km, leaving only 1.46 km. A radial velocity error or a larger local surface radius could reduce that margin.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 13.3 Gravitational Potential Energy and Total Energy',url:'https://openstax.org/books/university-physics-volume-1/pages/13-3-gravitational-potential-energy-and-total-energy',lookFor:'Distinguish the zero of potential energy at infinity from a local height reference.'},
    {title:'OpenStax University Physics I, 13.4 Satellite Orbits and Energy',url:'https://openstax.org/books/university-physics-volume-1/pages/13-4-satellite-orbits-and-energy',lookFor:'Compare orbital energy and speed at a fixed center distance.'},
    {title:'OpenStax University Physics I, 13.5 Kepler’s Laws of Planetary Motion',url:'https://openstax.org/books/university-physics-volume-1/pages/13-5-keplers-laws-of-planetary-motion',lookFor:'Relate the area law to angular momentum and the period to the semimajor axis.'},
  ],
} satisfies Week
