import {decay} from '../entry/bridges/physics1'
import figures,{model} from '../figures/physics1/04'
import type {Week} from '../types'

export default {
  figures,model,
  preparation:[decay],
  id:'04', title:'Contact, drag and curved paths',
  question:'A part stays put at the final turntable speed. Could it slide during the run up to that speed?',
  goals:[
    'Determine whether a contact sticks, slips or opens before selecting a force law.',
    'Resolve acceleration on a curved path into inward and tangential contributions.',
    'Solve a first-order drag equation and test its early and late behavior.',
  ],
  needs:['Forces on one isolated body','Trigonometric derivatives with angles in radians','The derivative of an exponential and the natural logarithm','If a positive gap shrinks to half its original size, what is the sign of ln(final gap / initial gap)? It is negative, as a decaying exponential requires.'],
  workshop:'04-04',
  sections:[
    {title:'First ask what sticking would require',steps:[
      {text:'A box can travel with a moving belt without sliding on it. Sticking means zero relative velocity at the contact. This can require a nonzero acceleration relative to the floor. Start by imposing the motion of the belt and calculate the tangential force the box would need.'},
      {text:'For a dry contact in the simple Coulomb model, the available static friction depends on the compressive normal reaction N. Compare the magnitude of the required force with the limit.',math:String.raw`|\mathbf f_{\rm required}|\leq\mu_s N,\qquad N\geq0`},
      {text:'Inside the limit, friction supplies the required amount. Equality is the edge of the sticking range. If the demand exceeds the limit, identify the direction of relative sliding and use kinetic friction opposing that sliding. The hat denotes a unit vector.',math:String.raw`\mathbf f_k=-\mu_k N\,\hat{\mathbf v}_{\rm slip}`},
      {text:'When the relative sliding speed reaches zero, apply the sticking test again. A box can stop sliding while still moving with the belt in the laboratory frame. A fixed direction of kinetic friction carried through zero can predict motion that the contact would prevent. If the surfaces separate, neither contact force survives.'},
    ]},
    {title:'Turning requires an inward force',steps:[
      {text:'Parameterize a circle of radius R by the angle θ in radians. The outward unit vector points from center to particle. The tangential unit vector points along increasing θ.',math:String.raw`\hat{\mathbf e}_r=(\cos\theta,\sin\theta),\qquad \hat{\mathbf e}_t=(-\sin\theta,\cos\theta)`},
      {text:'Differentiate each pair of components. The rate of change of the outward unit vector is θ̇ times the tangent. The rate of change of the tangential unit vector is −θ̇ times the outward unit vector. Differentiate position twice. The second relation supplies an inward acceleration even at constant speed.',math:String.raw`\begin{aligned}\mathbf v&=R\dot\theta\,\hat{\mathbf e}_t\\ \mathbf a&=R\ddot\theta\,\hat{\mathbf e}_t-R\dot\theta^2\,\hat{\mathbf e}_r\end{aligned}`},
      {text:'With speed v, the inward acceleration is v²/R. The inward force comes from the actual contacts, gravity or other interactions. Calling their inward sum “centripetal” does not add a new arrow.'},
      {text:'If one friction force supplies both turning and a change of speed, its magnitude follows from the perpendicular components. Testing each against the full limit separately would spend the same friction capacity twice.',math:String.raw`|\mathbf f|=m\sqrt{a_t^2+(v^2/R)^2}`},
    ]},
    {title:'When resistance depends on velocity',steps:[
      {text:'Consider a body descending in a still fluid. Take down as positive. Combine weight and constant buoyancy into a positive downward force W. Fit linear drag −bv over a measured low-speed range, with b in N·s/m. This form also reverses correctly if the body moves upward.',math:String.raw`m\frac{dv}{dt}=W-bv`},
      {text:'At terminal speed the acceleration vanishes. Subtract this steady solution and define the remaining velocity difference u. The equation says the rate of change of u is proportional to u with the opposite sign.',math:String.raw`v_\infty=\frac Wb,\quad u=v-v_\infty,\quad \frac{du}{dt}=-\frac bm u`},
      {text:'For a nonzero initial gap, separate variables. The logarithm acts on a dimensionless ratio. The solution retains the sign of its initial gap. If the sample starts at terminal speed, the gap stays zero.',math:String.raw`\int_{u_0}^{u(t)}\frac{du}{u}=\ln\left|\frac{u(t)}{u_0}\right|=-\frac bm t`},
      {text:'Exponentiate and restore the steady speed. The ratio m/b has units of time. After one such interval about 37% of the original gap remains.',math:String.raw`v(t)=v_\infty+(v_0-v_\infty)e^{-t/\tau},\quad \tau=\frac mb`},
      {text:'Differentiate this expression and substitute it back into the force balance. A drag law proportional to speed squared would require a different solution. Measuring just the final speed tests a single force balance, so also check the approach to it.'},
    ]},
    {title:'Share the turn between two contact forces',steps:[
      {text:'A track rises outward at angle θ above horizontal. A small cart makes a level turn of radius R at constant speed v. Let f be the signed friction force down the bank toward the center. Its inward component is f cos θ and its vertical component is −f sin θ. The normal N tilts inward from vertical.'},
      {text:'Use horizontal inward and vertical upward axes. The cart accelerates only along the first.',math:String.raw`\begin{aligned}N\sin\theta+f\cos\theta&=mv^2/R\\N\cos\theta-f\sin\theta&=mg\end{aligned}`},
      {text:'At the speed that requires no friction, dividing the two equations gives v² = Rg tan θ. Slower travel needs friction up the bank. Faster travel needs it down the bank. Check that N is positive and the required magnitude of f is within the available static friction.'},
    ]},
  ],
  worked:[
    {title:'The same pull before and after a shove',prompt:'A 20 kg sled on level ground is pulled horizontally to the right with 55 N. The static and kinetic friction coefficients are 0.32 and 0.24. Find the acceleration from rest and while it is already sliding right. Use g = 9.8 m/s².',steps:[
      {text:'With no vertical acceleration, N = 196 N. Holding the sled still requires 55 N of friction to the left, below the static limit 0.32 × 196 = 62.72 N. The forces balance, so from rest its acceleration is 0 m/s².'},
      {text:'While it slides right, kinetic friction acts left with magnitude 47.04 N. The same pull then increases speed.',math:String.raw`a_x=\frac{55-47.04}{20}\,\mathrm{m/s^2}=0.398\,\mathrm{m/s^2}`},
      {text:'A shove to the left initially makes friction act right. After that leftward motion stops, retest sticking. The steady pull alone cannot restart the sled.'},
    ],check:'A static friction value forced to its maximum would give a net force leftward even from rest. No interaction here starts such a motion.'},
    {title:'Will the bead follow the top of a loop?',prompt:'A 1.20 kg bead moves along the inside of a smooth circular track of radius 2.0 m. The track can push inward only. Test proposed top speeds of 5.0 and 4.0 m/s for local contact. Take g = 9.8 m/s².',steps:[
      {text:'At the top, inward points downward. Both weight and any normal force point that way. Solve for the normal reaction required by a circular path.',math:String.raw`N=m\left(\frac{v^2}{R}-g\right)`},
      {text:'At 5.0 m/s the track supplies 3.24 N. At 4.0 m/s the computed value is −2.16 N. That would require an outward pull. The lower-speed circular state is unavailable with this contact.'},
      {text:'The threshold is 4.43 m/s, where gravity alone supplies the inward acceleration. Finding the location of an earlier departure would require the speed history around the loop.'},
    ],check:'These are local contact checks. They leave open whether the bead can reach the proposed top state from a given start.'},
    {title:'Time a settling test',prompt:'A 60 g sample is released from rest in a still liquid. Its weight after subtracting buoyancy is 0.120 N. Take a linear resistance coefficient of 0.240 N·s/m. Predict its speed and descent after 0.50 s under this model.',steps:[
      {text:'Convert the inertial mass to 0.060 kg. Buoyancy reduced the driving force while the mass in the acceleration term stays the same.',math:String.raw`v_\infty=0.500\,\mathrm{m/s},\qquad\tau=0.250\,\mathrm s`},
      {text:'Two time constants have elapsed. The predicted speed is 0.500 times one minus exp(−2), about 0.4323 m/s.'},
      {text:'Integrate the velocity from rest to find the drop. Multiplying the final speed by the entire interval would overstate the distance.',math:String.raw`y=v_\infty\left[t-\tau(1-e^{-t/\tau})\right]\approx0.1419\,\mathrm m`},
    ],check:'Initial acceleration is 2.0 m/s². Constant motion at terminal speed would cover 0.250 m, an upper bound from rest.'},
    {title:'Which drag law fits the first tenth of a second?',prompt:'A 0.200 kg sample starts at rest in still liquid. Take g = 9.80 m/s². The liquid exerts 0.20 N of buoyancy. A separate actuator supplies a constant downward pull of 0.24 N. Ignore the inertia of entrained liquid. Both a linear and a quadratic drag model predict a terminal speed of 2.00 m/s. A timer reports that the speed first reaches 1.00 m/s at 0.110 ± 0.003 s. Treat the interval as a hard bound and all other inputs as exact. Which model survives?',steps:[
      {text:'Choose downward as positive. The constant downward drive is W = 0.200 × 9.80 + 0.24 − 0.20 = 2.00 N, with quantities in SI units. At terminal speed V each drag law must balance W. For the downward run let z = v/V and give the models exponents n = 1 and 2.',math:String.raw`mV\frac{dz}{dt}=W(1-z^n),\qquad \frac{mV}{W}=0.200\,\mathrm s`},
      {text:'Separate the rate and integrate up to z = 1/2. The linear model leaves a logarithm of the remaining speed fraction.',math:String.raw`t_1=(0.200\,\mathrm s)\int_0^{1/2}\frac{dz}{1-z}=(0.200\,\mathrm s)\ln 2\approx0.13863\,\mathrm s`},
      {text:'For the quadratic model, split 1/(1 − z²) into half the sum of 1/(1 − z) and 1/(1 + z).',math:String.raw`t_2=(0.100\,\mathrm s)\left[\ln\frac{1+z}{1-z}\right]_0^{1/2}\approx0.10986\,\mathrm s`},
      {text:'Only the quadratic prediction lies in 0.107 to 0.113 s. A second timing point closer to terminal speed would give another test of the chosen law.'},
    ],check:'At half speed the quadratic drag is one quarter of W, while the linear drag is one half of W. Less resistance below terminal speed explains the earlier arrival.'},
  ],
  practice:[
    {kind:'choice',prompt:'A block sits on a fixed incline with a rise of 4 m per 10 m of horizontal run. The coefficients are 0.50 static and 0.30 kinetic. How does release from rest compare with an initial downhill slide?',
      options:[
        {text:'It accelerates downhill in either trial.',feedback:'Compare the required friction ratio to the static limit before assuming slip from rest.'},
        {text:'It stays put from rest and speeds up in the slide.',feedback:'The required ratio lies below the static limit and above the kinetic coefficient.'},
        {text:'It stays put from rest and slows in the slide.',feedback:'Compare the downhill component of weight with kinetic friction for the sliding trial.'},
        {text:'It stays put from rest and slides at constant speed.',feedback:'Steady sliding requires the downhill and kinetic forces to balance exactly.'},
      ],correct:1,hint:'Divide the downslope weight component by the normal reaction. Which geometric slope does that ratio equal?',
      solution:[
        {text:'The ratio required for balance is tan θ = 4/10 = 0.40. Static friction can match it at rest.'},
        {text:'During downward sliding the net downhill force is positive because kinetic friction supplies only 0.30 times the normal reaction.',math:String.raw`F_\parallel=mg\cos\theta\,(0.40-0.30)>0`},
      ],check:'Changing mass scales both force components by the same factor. It cannot alter either conclusion.'},
    {kind:'number',label:'Minimum static coefficient',unit:'',value:0.625,abs:0.001,
      prompt:'A crate rides a truck around a flat circular turn of radius 32 m at a steady 14 m/s. With g = 9.8 m/s², what minimum static coefficient between crate and bed prevents sliding? Treat the crate as a particle.',
      hint:'Compute the horizontal force required for the turn and divide it by the vertical reaction.',
      slips:[{value:6.125,feedback:'This is an acceleration in m/s². A coefficient is a ratio of two forces.'}],
      solution:[
        {text:'The bed supplies N = mg and the friction must point inward with magnitude mv²/R.'},
        {text:'At the limiting coefficient, divide the friction demand by N. Mass cancels.',math:String.raw`\mu_{s,\min}=\frac{14^2}{32(9.8)}=0.625`},
      ],check:'Doubling speed at the same radius would multiply the required coefficient by four.'},
    {kind:'number',label:'Upward normal force',unit:'N',value:130,abs:0.5,
      prompt:'A 50 kg rider crosses the crest of a circular hill of radius 20 m at 12 m/s. The seat pushes upward and there is no harness force. Find the seat force there for g = 9.8 m/s².',
      hint:'At the crest, inward points down. Which of the two forces points outward?',
      slips:[{value:850,feedback:'Adding the inward requirement to the weight would suit the bottom of a valley. At the crest the seat pushes outward.'},{value:360,feedback:'That is the net inward force. Solve for the seat contribution after including weight.'}],
      solution:[
        {text:'Weight is 490 N downward. The circular motion requires 360 N downward in total.'},
        {text:'Subtract the upward seat reaction in the inward balance. Its positive value is consistent with contact.',math:String.raw`mg-N=\frac{mv^2}{R}\ \Rightarrow\ N=130\,\mathrm N`},
      ],check:'At 14 m/s the normal force would just reach zero for this radius.'},
    {kind:'number',label:'Elapsed time',unit:'s',value:Math.log(10)/2,abs:0.005,
      prompt:'A 0.18 kg float starts from rest under a constant net buoyant drive. Resistance is linear in speed with coefficient 0.36 N·s/m. When does it reach 90% of its terminal rise speed?',
      hint:'Write the fraction of the original velocity difference still remaining. The unknown constant drive cancels.',
      slips:[{value:0.5,feedback:'After one time constant the float has acquired about 63% of its terminal speed.'},{value:0.05268,feedback:'A 90% gain leaves only a tenth of the original gap in the exponential.'}],
      solution:[
        {text:'Use upward positive. From rest the remaining fraction is exp(−t/τ). Here τ = 0.18/0.36 s = 0.50 s.'},
        {text:'Set the fraction to 0.10 and solve for time.',math:String.raw`t=-\tau\ln(0.10)=1.1513\,\mathrm s`},
      ],check:'Two time constants give about 86.5% and three about 95.0%. The answer belongs between 1.0 and 1.5 s.'},
  ],
  assignment:{
    title:'Set a ramp for the indexing table',
    brief:'A small puck sits 0.400 m from the axis of a horizontal turntable. The table accelerates uniformly from rest to 3.00 rad/s, then holds that speed. Static friction is the only horizontal force. Use a static coefficient of 0.380, g = 9.80 m/s² and a point model for the puck. The first proposal reaches the target in 1.00 s.',
    deliverables:[
      'Test steady rotation first. Then derive the friction demand per unit mass during a ramp of duration T and identify its maximum.',
      'For the 1.00 s proposal, find the first time the sticking solution reaches the friction limit. Explain which prediction ceases to apply after slip.',
      'Find the shortest ideal constant-acceleration ramp that avoids exceeding the limit. Choose a duration rounded conservatively to 0.01 s and check it. Decide whether changing the puck mass would fix the first proposal.',
    ],
    review:[
      {text:'At the final steady speed, the inward demand is 3.60 m/s². The available friction per unit mass is 3.724 m/s². During the ramp, angular acceleration α is the final angular speed divided by T. The growing inward term makes the largest demand occur just before the ramp ends.',math:String.raw`\frac{f_{\rm req}}m=R\sqrt{\alpha^2+(\alpha t)^4}`},
      {text:'With α = 3.00 rad/s² the sticking calculation would require 3.795 m/s² just before the end. The tangential term already uses Rα = 1.20 m/s². At first contact with the friction limit the remaining inward capacity is √(3.724² − 1.20²) m/s². Set this equal to Rω² to obtain ω ≈ 2.9687 rad/s, then t = ω/α ≈ 0.9896 s. After slip begins, the puck need no longer move with the table. Predicting its trajectory now requires a sliding model.'},
      {text:'Impose the limit at the final angular speed Ω while the tangential demand is still present. This gives the greatest allowed angular acceleration.',math:String.raw`\alpha_{\max}=\sqrt{(\mu_sg/R)^2-\Omega^4}\approx2.38246\,\mathrm{rad/s^2}`},
      {text:'The shortest model ramp is about 1.2592 s. At 1.26 s the peak demand is about 3.72385 m/s², just inside the ideal bound. Mass cancels. A real friction coefficient that varies even slightly could erase this small margin.'},
    ],
  },
  readings:[
    {title:'OpenStax University Physics I, 6.2 Friction',url:'https://openstax.org/books/university-physics-volume-1/pages/6-2-friction',lookFor:'Compare the static friction bound with the kinetic model once sliding begins.'},
    {title:'OpenStax University Physics I, 6.3 Centripetal Force',url:'https://openstax.org/books/university-physics-volume-1/pages/6-3-centripetal-force',lookFor:'Identify the actual force providing inward acceleration in each setting.'},
    {title:'OpenStax University Physics I, 6.4 Drag Force and Terminal Speed',url:'https://openstax.org/books/university-physics-volume-1/pages/6-4-drag-force-and-terminal-speed',lookFor:'Compare resistance proportional to speed with resistance proportional to speed squared. Which law fits the intended speed range?'},
  ],
} satisfies Week
