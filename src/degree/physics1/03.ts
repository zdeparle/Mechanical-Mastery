import {eliminate} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/03'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[eliminate],
  id:'03', title:'Forces and constraints',
  question:'Two spans of one cable lift a cradle. Why can its counterweight move twice as fast as the load?',
  goals:[
    'Isolate a body and distinguish its forces from the forces it applies to its surroundings.',
    'Resolve a force balance in axes that follow the constraint and test whether contact is possible.',
    'Differentiate a cable-length constraint and solve the coupled equations for force and motion.',
  ],
  needs:['Signed acceleration and the difference between velocity and acceleration','Projection with sine and cosine','Two simultaneous linear equations','A pull of 50 N points along a direction with 3 units right and 4 up. Normalize that direction before multiplying. The horizontal component should be 30 N.'],
  workshop:'04-02',
  sections:[
    {title:'Choose the body and the observer',steps:[
      {text:'A track record gives a cart’s acceleration. What else does it tell you? Start with an inertial observer, one for whom a free body continues with constant velocity. A lab floor is a useful approximation for a short experiment. An observer in an accelerating lift cannot directly use the same force balance on motion measured inside that lift.'},
      {text:'Name the body. Write each external force as an interaction, such as Earth pulling on the cart or the track pushing on a wheel. For a constant-mass particle the vector sum fixes the acceleration. For an extended body use the acceleration of its center of mass.',math:String.raw`\sum\mathbf F_{\rm ext}=m\mathbf a,\qquad 1\,\mathrm N=1\,\mathrm{kg\,m/s^2}`},
      {text:'A cart rolling at constant velocity has zero net force, yet the track can exert a large upward force. Several different combinations of forces could produce the same record. Even a perfect motion sensor cannot separate them without another measurement or model.'},
      {text:'Newton’s third law pairs forces across an interaction. The track pushes the wheel up and the wheel pushes the track down. Only the first belongs on the cart’s free-body diagram. If the system includes both track and cart, that pair cancels internally.'},
    ]},
    {title:'Let the surface set an axis',steps:[
      {text:'Represent the body as an isolated point and draw all external forces once. Choose one axis along a straight incline, positive uphill, and one perpendicular outward. Resolve the existing forces on those axes. Counting the original weight again after resolving it would double its effect.'},
      {text:'On a frictionless slope at angle θ above horizontal, the weight has a downhill component and an inward component. The surface can supply a perpendicular push N. With no other forces, maintained contact gives zero normal acceleration.',math:String.raw`\begin{aligned}ma_{\parallel}&=-mg\sin\theta\\0&=N-mg\cos\theta\end{aligned}`},
      {text:'The normal reaction equals the full weight only for a level surface under these assumptions. A new force with an outward component reduces the reaction. A computed negative N would require a pulling surface. Release that constraint for an ordinary unbonded contact and check the motion again.'},
      {text:'At the instant N reaches zero, decide whether the unconstrained acceleration separates the surfaces. A zero reading by itself establishes zero contact force. It does not establish a gap.'},
    ]},
    {title:'A pulley supplies a geometric equation',steps:[
      {text:'Imagine a single light cable passing under a moving pulley. The two vertical spans lengthen together when the pulley descends. A fixed guide sends the free end horizontally toward a cart. When identifying forces, keep the moving pulley with the body it supports. Both cable spans then cross the chosen system boundary. Fix one cable end overhead. Let x measure the exposed horizontal cable from guide to cart, increasing away from the guide. Let y be the downward position of the moving pulley.'},
      {text:'Ignore stretch and sag. The cable wraps through fixed angles, so the wrapped portions contribute a constant. Differentiate twice to relate accelerations.',math:String.raw`\begin{aligned}x+2y+\ell_0&=L\\\dot x&=-2\dot y\\\ddot x&=-2\ddot y\end{aligned}`},
      {text:'For a taut massless cable and ideal pulleys of negligible inertia, one tension magnitude T runs throughout the cable. Both vertical spans pull on the moving pulley, for a total upward force 2T. The cart feels one T. Equal tension and unequal accelerations follow from different parts of the model.'},
      {text:'A massive pulley can need unequal tensions to change its spin. A slack cable supplies no tension until it draws taut. In either case revisit the assumptions before using these equations.'},
    ]},
    {title:'How much tension passes through a heavy cable?',steps:[
      {text:'A vertical cable lifts a mass M. The taut cable and load share an upward acceleration a. Each meter of cable has mass λ. Set the positive axis upward. Imagine cutting the cable a distance y above the load, and keep everything below the cut.'},
      {text:'The missing part pulls up on this free body with tension T(y). The mass below the cut is M + λy. Gravity pulls down on the load and on the cable itself. Forces at their attachment are internal to this choice of body.',math:String.raw`\begin{aligned}T(y)-(M+\lambda y)g&=(M+\lambda y)a\\T(y)&=(M+\lambda y)(g+a)\end{aligned}`},
      {text:'Let M = 2 kg, λ = 0.50 kg/m, a = 2.0 m/s² and g = 9.8 m/s². Just above the load the tension is 23.6 N. At a cut 1.2 m higher it is 30.68 N. The extra 7.08 N supports and accelerates 0.60 kg of cable.'},
      {text:'Take λ toward zero. Every cut then gives the same tension, which recovers the light-cable approximation. The calculation assumes negligible stretch and a common acceleration. A negative predicted tension means the taut-cable model has failed.'},
    ]},
  ],
  worked:[
    {title:'Read a scale during braking',prompt:'A 68 kg rider stands on a force scale in an upward-moving lift. Its velocity drops from +2.4 m/s to zero uniformly in 1.5 s. What force does the scale read while braking? Take upward as positive and g = 9.8 m/s².',steps:[
      {text:'Use the building as the reference frame. Model the rider standing still relative to the lift, with no hand support and no change of posture. The rider’s center of mass then shares the lift’s acceleration while the feet remain in contact.',math:String.raw`a_y=\frac{0-2.4}{1.5}\,\mathrm{m/s^2}=-1.6\,\mathrm{m/s^2}`},
      {text:'The rider feels weight downward and a normal force upward. The resulting contact force is positive, so the assumed contact is feasible.',math:String.raw`N-mg=ma_y\quad\Rightarrow\quad N=68(9.8-1.6)\,\mathrm N=557.6\,\mathrm N`},
      {text:'The rider presses down on the scale with this same magnitude. That partner force is what the instrument senses.'},
    ],check:'The scale reads less than the 666.4 N weight while slowing the upward ride. With constant upward velocity the reading returns to the full weight.'},
    {title:'Push a block horizontally up a ramp',prompt:'A 5.0 kg block touches a smooth plane rising 30° to the right. A horizontal actuator pushes it right with 35 N. Find the acceleration along the plane and the normal reaction for g = 9.8 m/s². Ignore tipping.',steps:[
      {text:'The push has an uphill projection and a component into the ramp. Its inward component adds to the normal load.',math:String.raw`N=mg\cos30^\circ+35\,\mathrm N\sin30^\circ\approx59.94\,\mathrm N`},
      {text:'Along the ramp the projection of the actuator exceeds the component of weight. Resolve their difference before dividing by mass.',math:String.raw`a_\parallel=\frac{35\cos30^\circ-49\sin30^\circ}{5}\,\mathrm{m/s^2}\approx1.162\,\mathrm{m/s^2}`},
    ],check:'A push of only 28.29 N would just balance the downhill component. A force above that threshold gives an uphill acceleration regardless of the current direction of travel.'},
    {title:'A descending load pulls a cart',prompt:'A 24 kg load hangs from a light moving pulley. One end of its cable is fixed overhead. The other passes over a fixed guide to a 3 kg cart on a smooth horizontal track. The two spans at the moving pulley are vertical. Find the accelerations and tension immediately after release. Use the ideal cable model and g = 9.8 m/s².',steps:[
      {text:'Let a denote the downward acceleration of the load. The shortening free span means the cart accelerates toward the guide at 2a. Write one equation for each body.',math:String.raw`24g-2T=24a,\qquad T=3(2a)`},
      {text:'Here the masses are in kg and forces in N. Substituting the cart equation shows why its mass enters four times in the denominator.',math:String.raw`a=\frac{24g}{24+4(3)}=6.533\,\mathrm{m/s^2}`},
      {text:'The cart accelerates at 13.07 m/s² and the cable tension is 39.2 N. A horizontal acceleration greater than g is possible because the pull comes from a much heavier load.'},
    ],check:'The descending load has 235.2 N of weight and 78.4 N of total upward cable force. Their difference divided by 24 kg reproduces the downward acceleration.'},
    {title:'Why does only one scale change?',prompt:'A 4.00 kg frame, including a winch and an inner force pad, rests on a bench scale. A 6.00 kg crate sits on the pad. A light vertical cable from the frame pulls the crate up with 18.0 N. Everything is stationary. Find both upward support readings. Then let an external support supply the same cable pull while all 4.00 kg of frame equipment stay on the scale. Use g = 9.80 m/s².',steps:[
      {text:'Isolate the crate first. Earth pulls down, the cable pulls up and the pad pushes up. The crate’s downward force on the pad belongs on the frame diagram. Take up as positive.',math:String.raw`N+T-mg=0\quad\Longrightarrow\quad N=58.8-18.0=40.8\,\mathrm N`},
      {text:'On the frame the cable pulls down at the winch. The bench has to carry that reaction, the pad load and the frame weight. It reads 18.0 + 40.8 + 39.2 = 98.0 N.'},
      {text:'Now include the frame, crate and cable together. The pad and cable interactions cancel internally. This gives the same bench reading in a single equation.',math:String.raw`R-(4.00+6.00)\,\mathrm{kg}\,g=0`},
      {text:'Moving the cable support outside that system leaves the crate balance unchanged. The cable now supplies 18.0 N from outside. The bench reading drops to 80.0 N while the inner pad still reads 40.8 N.'},
    ],check:'If the frame winch pulls with 58.8 N, the pad just unloads while the bench still carries the full weight. Increasing the pull further would require checking the loss of contact.'},
  ],
  practice:[
    {kind:'number',label:'Vertical acceleration, upward positive',unit:'m/s²',value:-1.8,abs:0.01,
      prompt:'A 45 kg instrument stays in contact with the floor of a moving lift. Its only forces are gravity and a measured upward normal force of 360 N. Find its acceleration relative to the building for g = 9.8 m/s².',
      hint:'Use 360 N for the support alone. Which other force acts on the instrument?',
      slips:[{value:8,feedback:'This accounts for the floor force alone. Include the downward force exerted by Earth.'},{value:1.8,feedback:'The support carries less than the weight. Check which direction was declared positive.'}],
      solution:[
        {text:'The instrument weighs 441 N. Subtracting this from the upward support leaves a net force of −81 N.'},
        {text:'The vertical acceleration follows directly. Its sign leaves the direction of travel undetermined.',math:String.raw`a_y=\frac{-81\,\mathrm N}{45\,\mathrm{kg}}=-1.8\,\mathrm{m/s^2}`},
      ],check:'The acceleration is between zero and free fall, consistent with a positive support smaller than the weight.'},
    {kind:'choice',prompt:'A book lies motionless on a level shelf. Which force forms the third-law pair with the gravitational force of Earth on the book?',
      options:[
        {text:'The shelf pushing up on the book',feedback:'That force balances the weight on one body. The partner in a gravitational interaction must act on the other body.'},
        {text:'The book pressing down on the shelf',feedback:'This belongs to the contact interaction. Which two bodies exchange the gravitational force?'},
        {text:'The shelf pulling gravitationally on Earth',feedback:'The book must still appear in the pair. Exchange the agent and recipient without introducing a third body.'},
        {text:'The book pulling gravitationally on Earth',feedback:'The same two bodies act on each other, exchanging equal and opposite forces even if the shelf is removed.'},
      ],correct:3,hint:'Swap the object exerting the force with the object receiving it. Keep the interaction type.',
      solution:[
        {text:'Earth attracts the book and the book attracts Earth. Their accelerations from this interaction differ enormously because their masses differ.'},
        {text:'The shelf supplies a separate contact pair. The upward normal force and downward weight happen to balance on the stationary book.'},
      ],check:'Removing the shelf eliminates the contact pair while leaving the gravitational pair in place.'},
    {kind:'number',label:'Normal force',unit:'N',value:24.2,abs:0.05,
      prompt:'A 4.0 kg cart rests on a level, frictionless track. A 25 N pull acts along a cable directed 4 units right and 3 units up. Treat the cart as a particle. What normal force does the track supply at the onset of motion? Use g = 9.8 m/s².',
      hint:'Normalize the direction triangle. Use the vertical component of the pull to test a zero vertical acceleration.',
      slips:[{value:39.2,feedback:'This is the weight. The cable carries part of that vertical load.'},{value:19.2,feedback:'The longer side of the direction triangle is horizontal. Resolve the pull upward using the shorter side.'}],
      solution:[
        {text:'The cable’s vertical component is 25 × 3/5 = 15 N. The weight is 39.2 N.'},
        {text:'Maintaining contact requires N + 15 N = 39.2 N. The resulting 24.2 N is positive, so the contact assumption holds.'},
      ],check:'Increasing the same pull to more than 65⅓ N would invalidate the maintained-contact model.'},
    {kind:'number',label:'Tension in one span',unit:'N',value:47.04,abs:0.06,
      prompt:'Two masses of 6 kg and 4 kg hang on opposite ends of one light inextensible cord over an ideal fixed pulley. They are released from rest with the cord taut. Find the tension for g = 9.8 m/s².',
      hint:'A fixed pulley changes direction. If the heavier side descends by 1 cm, how far does the other end rise?',
      slips:[{value:49,feedback:'Taking the arithmetic mean of the weights ignores the different forces needed to accelerate the two masses.'},{value:19.6,feedback:'The difference of the weights drives the whole motion. Is that the upward force acting on one mass?'}],
      solution:[
        {text:'Use the same positive acceleration magnitude along the heavier side’s descent and the lighter side’s ascent. The tensions cancel when the two equations are added.',math:String.raw`6g-T=6a,\qquad T-4g=4a`},
        {text:'With masses in kg, the acceleration is 1.96 m/s². The lighter mass needs a tension above its weight.',math:String.raw`T=4(9.8+1.96)\,\mathrm N=47.04\,\mathrm N`},
      ],check:'The tension lies between 39.2 and 58.8 N. Both masses accelerate in the assumed directions.'},
  ],
  assignment:{
    title:'Choose a counterweight for a measured descent',
    brief:'A 48 kg cradle carries a light moving pulley supported by two vertical spans of one ideal cable. One cable end is fixed overhead. The other passes over a fixed guide to a hanging counterweight of 20, 21, 22 or 23 kg. Release both from rest. The cradle should descend 0.60 m at a constant acceleration above zero and at most 0.60 m/s². The counterweight has 1.30 m of unobstructed upward travel. The tension sensor reads up to 230 N in one span. Use g = 9.80 m/s² and ignore friction. Assess only the free motion before any stopping device acts.',
    deliverables:[
      'Write the cable length with both coordinates positive downward. Derive the acceleration of the cradle and the tension as functions of counterweight mass.',
      'List the four choices with predicted acceleration and tension. Select the fastest that meets both the motion and instrument limits.',
      'Calculate elapsed time and counterweight travel for your choice. Describe how one measured ratio could expose a routing mistake.',
    ],
    review:[
      {text:'Let M denote cradle mass and m counterweight mass. With both coordinates positive downward the total cable length is L = 2y + z + L₀. Here y is the cradle coordinate, z the counterweight coordinate and L₀ the constant contribution. Differentiating twice gives z″ = −2y″. For a downward cradle acceleration a the counterweight accelerates upward at 2a, so take its force balance positive upward.',math:String.raw`Mg-2T=Ma,\qquad T-mg=2ma`},
      {text:'Eliminate T. Check the zero at m = M/2, where the cradle’s weight matches the support from two spans.',math:String.raw`a=g\frac{M-2m}{M+4m},\qquad T=m(g+2a)`},
      {text:'For 20, 21, 22 and 23 kg the accelerations in m/s² are 0.6125, 0.4455, 0.2882 and 0.1400. Corresponding tensions in N are 220.50, 224.51, 228.28 and 231.84. The first is too fast and the last exceeds the sensor range.'},
      {text:'The 21 and 22 kg choices pass both tests. For the same distance from rest the greater acceleration gives the shorter time. Choose 21 kg. From 0.60 = at²/2, using the unrounded acceleration gives about 1.641 s. The counterweight rises 1.20 m, leaving 0.10 m of travel. Its measured displacement should be twice the cradle displacement in magnitude. A one-to-one ratio suggests a different cable path. The sensor limit describes measurement range only.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 5.3 Newton’s Second Law',url:'https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law',lookFor:'Identify the system before deciding which forces enter a sum.'},
    {title:'OpenStax University Physics I, 5.7 Drawing Free-Body Diagrams',url:'https://openstax.org/books/university-physics-volume-1/pages/5-7-drawing-free-body-diagrams',lookFor:'Compare the forces on each body with those on a combined system.'},
    {title:'OpenStax University Physics I, 6.1 Solving Problems with Newton’s Laws',url:'https://openstax.org/books/university-physics-volume-1/pages/6-1-solving-problems-with-newtons-laws',lookFor:'Look for an equation supplied by geometry in addition to the force equations.'},
  ],
} satisfies Week
