import figures from '../figures/mechanisms/04'
import type {Week} from '../types'

export default {
  figures,
  id:'04', title:'Cam motion, pressure angle and contact',
  question:'A cam gives the specified lift and timing. Will its follower stay in contact, and where is the largest sideways force ratio?',
  goals:['Generate displacement, velocity, acceleration and jerk from a normalized rise law.','Compute pressure angle for a centered translating roller follower.','Use an axial force balance to detect a loss of contact that increasing the base radius cannot fix.'],
  needs:['Chain rule for a scaled variable','Normal and tangential components of force','Differentiation of sine and cosine'],
  workshop:'07-01',
  sections:[
    {title:'Design a motion over an angular interval',steps:[
        {text:'A disk cam turns through a rise angle β measured in radians. Let θ count from the start of rise, u = θ/β and h be the required lift. Choose a normalized function f from 0 to 1. During constant positive angular speed ω, the interval lasts β/ω.',math:String.raw`s=h f(u),\quad v=\frac{h\omega}{\beta}f'(u),\quad a=h\left(\frac{\omega}{\beta}\right)^2 f''(u),\quad j=h\left(\frac{\omega}{\beta}\right)^3 f'''(u)`},
        {text:'A dwell has constant position and zero velocity and acceleration. A rise joined directly to a dwell should be checked at both endpoints for the derivatives that need to match. A jump in velocity calls for an impulsive acceleration in the rigid model. An acceleration jump demands a sudden force change.'},
        {text:'A cycloidal rise joins dwells with zero velocity and acceleration at both ends. Its jerk is finite within the rise but changes abruptly at the dwell. A 3–4–5 polynomial is another possible law with matching displacement, velocity and acceleration endpoints.',math:String.raw`f_{\rm cyc}=u-\frac{\sin(2\pi u)}{2\pi},\qquad f_{345}=10u^3-15u^4+6u^5`},
        {text:'For a return over its own interval use s = h[1 − f(u)]. Change all derivative signs accordingly. With variable speed, apply the chain rule twice to get a = h[(ω/β)²f″(u) + (α/β)f′(u)], where α is the angular acceleration. Even at the point of zero f″ the second term may matter.'},
      ]},
    {title:'Measure the force-angle penalty',steps:[
        {text:'In the frame of the cam, the path of the roller center is the pitch curve. For a centered radial translating roller follower let R be the distance to its center at zero lift. This prime radius includes the roller radius. The pitch-curve radius varies as R + s.'},
        {text:'A local angular step produces circumferential travel (R + s)dθ and radial travel ds. The common contact normal is perpendicular to the pitch-curve tangent. Its angle φ to the follower line of travel follows from the two increments.',math:String.raw`\tan|\phi|=\frac{|ds/d\theta|}{R+s},\qquad |F_{\rm side}|=|F_{\rm axial}|\tan|\phi|`},
        {text:'Large angles require greater normal and guide forces for a given axial push. Increasing R can reduce this angle while increasing package size. Check the entire rise and return because the denominator changes with displacement.'},
        {text:'An actual roller cam surface is an offset of the pitch curve. A large roller relative to local radius of curvature can create undercutting. A pressure angle screen alone cannot demonstrate a manufacturable profile.'},
      ]},
    {title:'Does the largest pressure angle occur at peak speed?',steps:[
      {text:'Use a centered roller follower with prime radius R = 30 mm. Let a constant-speed cam give a 12 mm rise over π/2 radians with the 3–4–5 polynomial. A proposed pressure-angle limit is 21.8°. At mid-rise the speed peaks and the angle is only 21.70°.'},
      {text:'Write h = 12 mm and differentiate the angle’s tangent with respect to u. The numerator is proportional to follower speed while the pitch radius grows throughout the rise. Inside the rise f′ is positive, so divide out that factor to keep just the sign of the slope.',
        math:'\\begin{aligned}f\'&=30u^2(1-u)^2\\\\g(u)&=(R+hf)\\frac{f\'\'}{f\'}-hf\'\\\\\\frac{f\'\'}{f\'}&=\\frac2u-\\frac2{1-u}\\end{aligned}'},
      {text:'There is exactly one interior maximum. The two terms containing hf″ cancel when differentiating g. The result is negative, and g falls from positive values near zero to a negative value at mid-rise.',
        math:'g\'=(R+hf)\\left(-\\frac2{u^2}-\\frac2{(1-u)^2}\\right)'},
      {text:'Bisect between u = 0.460 and 0.462, where g changes sign. At u ≈ 0.46070 the pressure angle reaches 21.94°. Both endpoints give zero. The proposed limit fails before the speed peak.'}
    ]},
    {title:'Ask whether the cam needs to pull',steps:[
        {text:'Choose the outward lift direction as positive. Let a separate return device exert inward force P(s), including any axial weight component where appropriate. Neglect friction. The cam normal force N has axial projection N cos φ.',math:String.raw`N\cos\phi-P(s)=ma,\qquad N=\frac{ma+P(s)}{\cos\phi}`},
        {text:'In an open cam with a single pushing surface and |φ| below 90°, the numerator must remain nonnegative. At zero force contact is marginal. A negative result means that the assumed surface contact cannot produce the prescribed acceleration. The follower may separate. Recheck the speed, the return force and the motion law before treating any calculated negative force as a real load.'},
        {text:'Increasing speed leaves the geometric pressure-angle profile unchanged but increases acceleration as speed squared. Increasing R reduces pressure angle at a given θ. It leaves the sign of ma + P unchanged if the prescribed follower history and return law are unchanged.'},
      ]},
  ],
  worked:[
    {title:'Compare a rise and a short return',prompt:'A follower rises 12 mm over 120° and returns by the same normalized law over 60°, at constant cam speed. Compare the peak magnitudes of the first three time derivatives.',
      steps:[
        {text:'The lift is identical and the return interval is half as long. Using the same shape function preserves the normalized maxima.'},
        {text:'Peak speed on return doubles. Peak acceleration quadruples. Peak jerk grows by a factor of eight.'},
        {text:'Reversing a rise law changes derivative signs, but only the magnitudes enter this comparison.'},
      ],check:'The shorter interval can govern contact and vibration even when the outbound motion appears gentle.'},
    {title:'Resolve a follower load',prompt:'A follower has an outward acceleration of 6 m/s², mass 2 kg and inward spring force 68 N. The common normal makes 25° to its line of motion. Neglect friction and weight along the guide. Find contact and side force magnitudes.',
      steps:[
        {text:'The cam must supply an axial force of 68 + 2(6) = 80 N.'},
        {text:'The normal force is 80/cos 25° = 88.27 N. Its transverse component is 80 tan 25° = 37.30 N.'},
        {text:'The guide supplies the opposite transverse reaction for a straight translating follower.'},
      ],check:'Resolving the two perpendicular components back into a magnitude gives 88.27 N.'},
    {
      title:"Can braking the cam lift the follower clear?",
      prompt:"A horizontal centered roller follower rises 24 mm over β = π/2 rad by the cycloidal law s = h[u − sin(2πu)/(2π)], with u the fraction of rise angle. At u = 0.50 the cam still turns forward but its angular acceleration is −800 rad/s². The follower mass is 0.75 kg, the prime radius is 44 mm and a constant 16 N force pulls inward. Ignore friction. Can this single-sided cam maintain contact at that instant? Find the local lower bound on angular acceleration for nonnegative contact force.",
      steps:[
        {text:"Differentiate with respect to cam angle first. Halfway through the rise, the lift is 12 mm and the slope is largest. The second derivative with respect to angle vanishes.",math:"s_\\theta=\\frac{h}{\\beta}(1-\\cos2\\pi u)=\\frac{0.048}{\\pi/2}\\ \\mathrm{m/rad},\\qquad s_{\\theta\\theta}=0"},
        {text:"Now differentiate with respect to time. The slowing shaft still calls for substantial inward acceleration. The instantaneous speed drops out here.",math:"a=s_{\\theta\\theta}\\omega^2+s_\\theta\\alpha\\approx-24.45\\ \\mathrm{m/s^2}"},
        {text:"A positive axial component of cam force points outward. The requested motion needs about −2.33 N of axial cam force. The cam cannot pull, so contact cannot sustain this command.",math:"N\\cos\\phi=16+0.75a,\\qquad\\tan|\\phi|=\\frac{s_\\theta}{0.044+0.012}\\approx0.546"},
        {text:"Set the required axial force to zero. The limiting acceleration is local to this angle. Other positions require the full speed term.",math:"\\alpha\\ge-\\frac{16}{0.75s_\\theta}\\approx-698.1\\ \\mathrm{rad/s^2}"},
      ],
      check:"With constant shaft speed at the same pose, acceleration would be zero. The pressure angle is about 28.62°, so a compressive normal force of 18.23 N would supply the needed 16 N axial component. The geometry is unchanged.",
    },
  ],
  practice:[
    {kind:'number',label:'Peak follower speed',unit:'m/s',value:0.4,abs:0.001,slips:[
        {value:0.2,feedback:'This is the average rise speed. The cycloidal follower begins and ends at rest.'},
      ],prompt:'A cycloidal rise covers 20 mm in 0.100 s at constant cam speed. Find the maximum follower speed.',hint:'Differentiate the normalized cycloid. Its peak slope occurs at u = 0.5.',
      solution:[
        {text:'The normalized slope is 1 − cos(2πu), whose maximum is 2.'},
        {text:'Multiply 2 by 0.020/0.100 to obtain 0.400 m/s.'},
      ],check:'The peak occurs halfway through the rise where the normalized acceleration vanishes.'},
    {kind:'number',label:'Pressure angle',unit:'°',value:26.56505,abs:0.02,slips:[
        {value:33.6901,feedback:'The prime radius is the starting distance. Add the current lift.'},
      ],prompt:'A centered roller follower has prime radius 30 mm and current lift 10 mm. At this angle the rise derivative is 20 mm/rad. Find the pressure angle magnitude.',hint:'Use the current distance of the roller center from the cam axis in the denominator.',
      solution:[
        {text:'The tangent of the angle is 20/(30 + 10) = 0.5.'},
        {text:'Taking the arctangent gives 26.565°.'},
      ],check:'At the same rise derivative a larger prime radius reduces the angle.'},
    {kind:'choice',correct:2,options:[
        {text:'Increasing the prime radius alone.',feedback:'This changes the force angle but leaves the required axial force unchanged.'},
        {text:'Reducing the inward return force.',feedback:'That makes the required axial force even more negative during deceleration.'},
        {text:'Running the cam slowly enough.',feedback:'The required inward acceleration falls with speed squared, leaving the positive return force able to maintain contact.'},
      ],prompt:'A frictionless single-sided cam has a positive outward normal component and a follower pulled inward by a constant return force. With no other loads, the model predicts a negative normal reaction during deceleration. Which change restores contact while keeping displacement versus angle fixed?',hint:'Inspect the numerator of the normal reaction for negative acceleration and positive inward return force.',
      solution:[
        {text:'A negative reaction means a pushing surface cannot enforce the prescribed motion at the current speed.'},
        {text:'For the same displacement law a smaller speed reduces the magnitude of the negative inertial term. Recheck the whole cycle after the change.'},
      ],check:'A closed groove could transmit force from the opposite side but introduces another contact and clearance problem.'},
    {kind:'number',label:'Maximum follower mass',unit:'kg',value:0.75,abs:0,context:'specified limit',
      limitFeedback:{
        below:"Use the outward direction as positive. With this mass the return force alone would accelerate the follower inward too quickly. How much mass makes the cam force fall to zero?",
        above:"At this mass the required inward force exceeds the return force. The cam would have to pull on the follower. Find the boundary where the two parts just lose contact pressure."
      },slips:[
        {value:1.33333,feedback:'Divide force by acceleration magnitude to get mass in kilograms.'},
      ],prompt:'At a cam pose the required follower acceleration is −40 m/s² along the outward axis and the return force is 30 N inward. Take |φ| below 90°. Find the largest mass for nonnegative required contact force at this pose alone.',hint:'Set the required axial force from the cam equal to zero at the boundary.',
      solution:[
        {text:'The numerator is 30 − 40m in newtons.'},
        {text:'The limiting mass is 30/40 = 0.750 kg.'},
      ],check:'A mass exactly at this limit has no positive contact margin at that pose.'},
  ],
  assignment:{title:'Screen a pick-and-place cam',brief:'A horizontal 0.60 kg translating roller follower rises 15 mm over 120° at 30 rad/s by a cycloidal law. An ideal constant return force of 10 N acts inward. The centered prime radius is 25 mm. Ignore guide friction and driver acceleration. The illustrative brief requires |φ| ≤ 24° and nonnegative normal force for this rise.',
    deliverables:['Derive the normalized velocity and acceleration. Compute peak speed and the most negative acceleration.','Test pressure angle at half rise and across the entire interval. Use a derivative or a converged numerical search to locate the largest angle.','Check contact and determine a speed bound and a prime-radius change that address the two separate failures. List checks still needed before making a cam.'],
    review:[
        {text:'The derivatives are 1 − cos(2πu) and 2π sin(2πu). With β = 2π/3 the peak speed is 0.4297 m/s and the most negative acceleration is −19.337 m/s² at u = 0.75.'},
        {text:'At half rise the angle is 23.785°. Maximizing f′/(R + hf) gives the interior condition f″(R + hf) = h(f′)². At u = 0.45 the derivative of f′/(R + hf) is positive and at u = 0.46 it is negative. Bisect that interval and compare the root with the zero-slope endpoints and the rest of the rise. The peak is about 24.257° at u = 0.4525. Sampling only the midpoint would miss the limit.'},
        {text:'At u = 0.75 the required axial force is 10 − 0.60(19.337) = −1.60 N. The limiting speed is β√[10/(0.60 × 2π × 0.015)] = 27.85 rad/s. Use a lower speed for positive margin.'},
        {text:'Increasing the prime radius to 30 mm reduces the peak angle to about 21.22°. This change alone cannot restore contact at 30 rad/s. The return segment, curvature and roller offset, stresses and real follower dynamics still require evaluation.'},
      ]},
  readings:[
    {title:'Carnegie Mellon, mechanisms, cam design and follower motion',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt6.html',lookFor:'Compare the roller-center path with the actual surface generated by a roller.'},
    {title:'Union College MER 312, cam followers',url:'https://rbb.union.edu/courses/mer312/content/data/Lectures/MER312%20L25%20CAM%20Followers%20-%20update.pdf',lookFor:'Check how pressure angle and acceleration enter the follower force balance.'},
    {title:'Ohio University ME 301, kinematics and dynamics of machines',url:'https://people.ohio.edu/williams/html/PDF/NotesBook3011.pdf',lookFor:'Compare the endpoint derivatives of common motion laws.'},
  ],
} satisfies Week
