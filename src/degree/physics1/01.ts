import {power,accumulate,components,delta} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/01'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[power,accumulate,components,delta],
  id:'01', title:'Reading motion from a time record',
  question:'A scanner finishes 4 mm from its starting mark. Could its bearings have traveled three times that far?',
  goals:[
    'Infer velocity and acceleration from a position model, keeping the units of each derivative.',
    'Locate reversals and distinguish a distance counter from a position sensor.',
    'Use an acceleration history and two initial conditions to predict the closest approach to a limit.',
    'Separate a measured average from an estimate of motion between samples.',
  ],
  needs:['Subtraction with signed numbers and conversion between mm and m','The power rule for a derivative and a definite integral','A sensor moves from +15 mm to −5 mm in 0.10 s. What is the signed average velocity? Subtract final minus initial first. The result should be −0.20 m/s.'],
  workshop:'02-02',
  sections:[
    {title:'What the encoder knows',steps:[
      {text:'Choose a mark on the fixed frame and call it zero. For a scanner moving along one straight rail, let x increase to the right. An encoder reports the position of one point on the carriage. Replacing its zero with a different fixed mark adds the same constant to every reading. That constant cancels when you subtract.'},
      {text:'Average velocity measures displacement per elapsed second. A slope over a shorter interval approaches the instantaneous velocity if the position curve is smooth at that instant.',math:String.raw`\bar v=\frac{x(t+h)-x(t)}{h},\qquad v(t)=\lim_{h\to 0}\bar v`},
      {text:'Velocity in one dimension carries a sign. Speed is its magnitude. Differentiate velocity to find acceleration. The units progress from m to m/s to m/s². For example, a quadratic position term needs a coefficient in m/s².',math:String.raw`x=x_0+bt^2\ \Rightarrow\ v=2bt,\quad a=2b`},
      {text:'A carriage moving left gets faster under a leftward acceleration. Away from rest, speed increases if velocity and acceleration have the same sign. At rest, inspect the velocity just before and after the instant. A carriage can move to the right on both sides of a single instant of rest. For example, a velocity proportional to t² with a positive constant passes through zero without becoming negative.'},
    ]},
    {title:'Reconstruct a run from rates',steps:[
      {text:'Over a short time, multiply acceleration by elapsed time to approximate the change in velocity. Summing and taking the limit gives the signed area under the acceleration curve. Add the velocity already present when recording began. The integration variable s marks time within the run.',math:String.raw`v(t)=v_0+\int_0^t a(s)\,ds`},
      {text:'Repeat with velocity to obtain position. If the carriage travels in both directions, the areas cancel in part. A distance counter adds both legs positively. Split its integral at each change of direction.',math:String.raw`x(t)=x_0+\int_0^t v(s)\,ds,\qquad D=\int_0^t |v(s)|\,ds`},
      {text:'For constant acceleration the first integral gives a straight velocity ramp. The area under it consists of an initial rectangle and a signed triangle. This is where the factor of one half comes from.',math:String.raw`v=v_0+at,\qquad x=x_0+v_0t+\tfrac12 at^2`},
      {text:'For varying acceleration, using its time average preserves the final velocity. It need not preserve position. Over a run ending at T, a small velocity change a(s) ds persists for T − s more seconds. Its contribution to final displacement is (T − s)a(s) ds. Earlier changes get more weight, with the sign set by acceleration.'},
    ]},
    {title:'What can happen between readings?',steps:[
      {text:'Suppose a position sensor records equally spaced samples. A centered estimate of velocity uses one sample on each side of the time of interest. The denominator spans two sampling intervals.',math:String.raw`v(t)\approx\frac{x(t+h)-x(t-h)}{2h}`},
      {text:'This quotient gives the exact average over that window for exact readings. It also gives the central velocity for quadratic position, because the two equal quadratic corrections cancel. Other smooth curves can leave an error that shrinks as the window narrows.'},
      {text:'Measurement error pushes in the opposite direction. If each position can err by up to ε independently and timing is exact, one reading could be high while the other is low. The error in this average velocity can reach ε/h. A common fixed zero offset cancels. State which kind of error you mean.'},
    ]},
  ],
  worked:[
    {title:'Two reversals in a short scan',prompt:'During a 4 s scan the position in millimeters follows 12 + 9u − 6u² + u³, where u is elapsed time in seconds. Find the net motion, the distance traveled and the acceleration at each reversal.',steps:[
      {text:'Each unit increase of u takes 1 s. Differentiate once for velocity and again for acceleration. Factoring shows the two candidate turning times.',math:String.raw`\begin{aligned}v&=3(u-1)(u-3)\,\mathrm{mm/s}\\a&=(6u-12)\,\mathrm{mm/s^2}\end{aligned}`},
      {text:'Velocity goes from positive to negative at 1 s, then back to positive at 3 s. The accelerations there are −6 and +6 mm/s². At 2 s the acceleration vanishes, but the carriage still travels left at 3 mm/s.'},
      {text:'Read the position at the start, both turns and the finish. This gives 12, 16, 12 and 16 mm. The distance counter sees three legs of equal length.',math:String.raw`\Delta x=16-12=4\,\mathrm{mm},\qquad D=4+4+4=12\,\mathrm{mm}`},
    ],check:'Average velocity is +1 mm/s and average speed is 3 mm/s. Reversing the axis changes the sign of the first and leaves the second unchanged.'},
    {title:'A cart enters a restricted zone',prompt:'A test cart starts at 4.0 m with velocity −1.2 m/s. For 3 s its acceleration rises from zero at a constant rate of 0.60 m/s³. Does it ever cross below x = 2.50 m?',steps:[
      {text:'The acceleration is positive during the move. The cart initially travels toward smaller x, so its closest approach could occur before the last sample. Integrate with k = 0.60 m/s³.',math:String.raw`a=kt,\qquad v=v_0+\tfrac12 kt^2`},
      {text:'At t = 2 s the positive area under the acceleration ramp cancels the initial negative velocity. The velocity changes from negative to positive there.'},
      {text:'Integrate the velocity and evaluate at the turn and the end. The minimum is 0.10 m inside the restricted zone, even though the cart finishes outside it.',math:String.raw`\begin{aligned}x&=x_0+v_0t+\tfrac16 kt^3\\x(2\,\mathrm{s})&=2.40\,\mathrm m\\x(3\,\mathrm{s})&=3.10\,\mathrm m\end{aligned}`},
    ],check:'In the first 2 s the cart would travel 2.4 m left at its initial velocity. The increasing acceleration reduces that excursion to 1.6 m.'},
    {title:'Can the camera resolve a slow drift?',prompt:'At 0.90 and 1.10 s a camera reports 118.3 and 119.5 mm. Each position has an independent error bounded by 0.1 mm. Take the times as exact. What motion does this establish?',steps:[
      {text:'The measured increase of 1.2 mm over 0.20 s gives +6.0 mm/s. Opposite errors allow the actual increase to range from 1.0 to 1.4 mm.'},
      {text:'Every allowed average is positive. A brief reversal inside the window would still fit the two readings. For a constant-acceleration model the interval also bounds the instantaneous velocity at 1.00 s.',math:String.raw`5.0\leq \bar v/(\mathrm{mm/s})\leq 7.0`},
    ],check:'The bounds describe measurement error in the window average. The extra claim at the midpoint needs a motion model.'},
    {title:'Which order keeps the carriage clear?',prompt:'Take right as positive along a fixed rail. A carriage starts at x = 0 with velocity −0.40 m/s. It has one second of +1.20 m/s² acceleration and one second of coasting, in either order. A schedule qualifies if x stays at or above −0.30 m. Compare their final velocities, final positions and closest approaches to the limit.',steps:[
      {text:'Both schedules add the same positive velocity. The order matters for position because an early change in velocity persists into the next interval.',math:String.raw`v_f=-0.40\,\mathrm{m/s}+(1.20\,\mathrm{m/s^2})(1\,\mathrm s)=+0.80\,\mathrm{m/s}`},
      {text:'During the accelerating second, measure time τ from its start. Velocity reaches zero after one third of a second. Integrate until that turn, then to the end of the accelerating interval.',math:String.raw`\Delta x(\tau)=(-0.40\,\mathrm{m/s})\tau+(0.60\,\mathrm{m/s^2})\tau^2`},
      {text:'Accelerate first. The minimum position is −0.0667 m. By one second the carriage has reached +0.20 m. Coasting at +0.80 m/s puts it at +1.00 m. This schedule qualifies.'},
      {text:'Coast first. The carriage starts the accelerating interval at −0.40 m and reaches −0.4667 m before turning. The final position is −0.20 m. This schedule fails even though its last reading is acceptable.'},
    ],check:'Shifting the velocity increase earlier by one second adds (1.20 m/s)(1 s) = 1.20 m to the final position. That matches the difference between the two schedules.'},
  ],
  practice:[
    {kind:'number',label:'Signed acceleration',unit:'m/s²',value:-2.5,abs:0.005,
      prompt:'A stage follows the position law below. What is its signed acceleration at 3.0 s? Let u be elapsed time divided by 1 s.',
      math:String.raw`x=(3-2u+u^2-0.25u^3)\,\mathrm m`,
      hint:'Differentiate the cubic twice before setting u to 3. Each derivative with respect to time brings in one factor of 1/s.',
      slips:[{value:-2.75,feedback:'That number gives the signed velocity in m/s. Find the slope of the velocity at 3 s.'},{value:2.5,feedback:'The acceleration magnitude agrees. Does the slope of the position become more positive or more negative here?'}],
      solution:[
        {text:'The constant position disappears in the first derivative. The constant part of velocity disappears in the second.',math:String.raw`\begin{aligned}v&=(-2+2u-0.75u^2)\,\mathrm{m/s}\\a&=(2-1.5u)\,\mathrm{m/s^2}\end{aligned}`},
        {text:'At u = 3 the second derivative gives −2.5 m/s². The stage has velocity −2.75 m/s, so it is gaining speed.'},
      ],check:'The acceleration must turn negative after u = 4/3 because the cubic term has negative sign.'},
    {kind:'number',label:'Total distance',unit:'m',value:8.5,abs:0.01,
      prompt:'A line guide begins at −3 m/s and keeps a constant acceleration of +2 m/s² for 4 s. What distance does an ideal travel counter record?',
      hint:'Locate the time when v changes sign. Use the positive area of each speed triangle.',
      slips:[{value:4,feedback:'This is the displacement. Count the first leg positively, even as the coordinate decreases.'},{value:16,feedback:'The average of the endpoint speeds misses the stop. Where does the velocity cross zero?'}],
      solution:[
        {text:'Velocity reaches zero at 1.5 s and ends at +5 m/s. The leftward leg lasts 1.5 s and the rightward leg lasts 2.5 s.'},
        {text:'Each leg has a linear change of speed with one end at zero. Add the two triangle areas.',math:String.raw`D=\tfrac12(3)(1.5)+\tfrac12(5)(2.5)=8.5\,\mathrm m`},
      ],check:'The counter adds 2.25 m to the left and 6.25 m to the right for a total of 8.50 m. The difference gives the displacement, +4.00 m.'},
    {kind:'choice',prompt:'During a smooth motion the velocity is proportional to the square of the time difference from a marker pulse, with positive coefficient. The same law holds on both sides of the pulse. What does a position record do there?',
      math:String.raw`v(t)=c(t-t_p)^2,\qquad c>0`,
      options:[
        {text:'Reverse at a local maximum',feedback:'A maximum with a reversal requires motion toward smaller x immediately afterward. Check the square for later times.'},
        {text:'Continue through the pulse with increasing position',feedback:'The squared term is positive on each side. The instantaneous rest leaves the direction unchanged.'},
        {text:'Stay flat for a finite time',feedback:'The factor vanishes at exactly one instant. Pick any nearby time and evaluate the square.'},
        {text:'Reverse at a local minimum',feedback:'Before a minimum the position would have to decrease on approach in this smooth model. Check the sign of v before the pulse.'},
      ],correct:1,hint:'Take equal short times before and after the pulse. Compare the signs of the velocities.',
      solution:[
        {text:'The positions on either side follow from integrating the squared factor from the pulse. The resulting cubic changes sign relative to the position at the pulse.',math:String.raw`x(t)-x(t_p)=\tfrac{c}{3}(t-t_p)^3`},
        {text:'Position increases throughout the interval even though velocity and acceleration both vanish at the pulse.'},
      ],check:'A simple zero of v would reverse the motion. A squared factor here leaves its sign intact.'},
    {kind:'number',label:'Final position',unit:'m',value:0.9,abs:0.005,
      prompt:'At t = 0 a probe is at x = 1.5 m and moving at −2 m/s. During the following 3 s its acceleration decreases linearly from +2 to −0.4 m/s². Find the final position.',
      hint:'Fit a line to the acceleration endpoints. Integrate that line twice and retain the initial velocity in the second integral.',
      slips:[{value:-0.6,feedback:'This is the change of position. Where did the probe start?'},{value:-0.9,feedback:'A constant average acceleration reproduces the final velocity. The larger acceleration arrives early here and acts on position for longer.'}],
      solution:[
        {text:'The slope of acceleration is −0.8 m/s³. With u equal to elapsed time in seconds, integrate to obtain the velocity.',math:String.raw`v=(-2+2u-0.4u^2)\,\mathrm{m/s}`},
        {text:'Integrate from 0 to 3 s and add the initial 1.5 m. The cubic correction contributes −3.6 m.',math:String.raw`x=(1.5-6+9-3.6)\,\mathrm m=0.90\,\mathrm m`},
      ],check:'Final velocity is +0.4 m/s. Part of the run is back toward increasing x, yet the net change remains negative.'},
  ],
  assignment:{
    title:'Audit the travel limit on a camera dolly',
    brief:'A virtual camera dolly must stay at or below x = 5.00 m to keep a marker in view. It begins at x = 0.30 m. Take increasing x as positive in the fixed laboratory frame. At times 0, 2, 5, 6 and 8 s the recorded velocities are 0, +2.4, −1.2, −1.2 and 0 m/s respectively. Assume linear velocity between samples and exact times and starting position. For a second pass allow every velocity reading to differ independently from the true value by up to 0.06 m/s, including both endpoints.',
    deliverables:[
      'Give acceleration and signed displacement on each segment of the nominal run. Include the position at every sample and at every interior reversal.',
      'Report the peak position and its time, final displacement and total travel. Would checking position only at the sample times catch a violation?',
      'Construct two allowed velocity histories that bound all the others. Determine whether the measurement bounds alone settle the limit decision. Identify a more useful time for one extra position reading.',
    ],
    review:[
      {text:'The acceleration on each open segment is +1.2, −1.2, 0 and +0.6 m/s². At the joins the idealized slope jumps. The trapezoid areas give +2.4, +1.8, −1.2 and −1.2 m. Successive positions are 0.30, 2.70, 4.50, 3.30 and 2.10 m.'},
      {text:'On the second segment the velocity falls through zero 2 s after the 2 s reading. The extra triangular area up to the turn is 2.4 m. The nominal peak of 5.10 m at 4 s escapes the sample check.'},
      {text:'The outward and return legs give different answers for displacement and travel.',math:String.raw`\Delta x=4.8-3.0=1.8\,\mathrm m,\qquad D=4.8+3.0=7.8\,\mathrm m`},
      {text:'Shift every recorded velocity down or up by 0.06 m/s. Linear interpolation preserves the order between those two curves and every allowed history. Integrating preserves it for position. Write δ for the constant velocity shift in m/s. At 2 s the position is 2.70 + 2δ in meters. On the next segment velocity reaches zero after another (2.4 + δ)/1.2 seconds. Add the triangular area (2.4 + δ)²/(2 × 1.2) in meters to the position at 2 s. The two peak times are 3.95 and 4.05 s.'},
      {text:'The two peaks are 4.8615 and 5.3415 m under the model. One history passes and the other fails. An accurate position reading near 4 s directly tests the region of concern. A reading just under the limit still needs a bound on motion to the actual peak.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, section 3.2, instantaneous velocity and speed',url:'https://openstax.org/books/university-physics-volume-1/pages/3-2-instantaneous-velocity-and-speed',lookFor:'Compare the slope over a finite time with the tangent at a single time. Find where the distinction changes a direction claim.'},
    {title:'OpenStax University Physics I, section 3.6, integration of acceleration',url:'https://openstax.org/books/university-physics-volume-1/pages/3-6-finding-velocity-and-displacement-from-acceleration',lookFor:'Trace the initial conditions through the two integrations. Given the acceleration record and only a final velocity, which constant is still missing?'},
  ],
} satisfies Week
