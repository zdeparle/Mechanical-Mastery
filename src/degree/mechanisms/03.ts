import figures from '../figures/mechanisms/03'
import type {Week} from '../types'

export default {
  figures,
  id:'03', title:'Slider-crank motion and force transmission',
  question:'A longer connecting rod reduces side thrust in a pump. Which other changes follow even when the stroke stays fixed?',
  goals:['Compute exact slider motion for an in-line or offset guide.','Use the input derivative to translate an axial load into crank torque.','Estimate guide thrust and inertial force without interpreting a dead center as unlimited useful force.'],
  needs:['Loop closure and branch choice','Rigid-body acceleration','Power and force balance'],
  workshop:'02-02',
  sections:[
    {title:'Select the assembly before differentiating',steps:[
        {text:'Let the crank of radius r rotate about the origin. Its pin A = (r cos θ, r sin θ) connects to a slider B = (x, e) by a rod of length l. Take the assembly with B to the right of A. Measure θ counterclockwise from +x, with +x to the right and +y upward. Use a positive offset e for a guide above the crank center.'},
        {text:'The horizontal projection D of the rod must be real. Write h for the vertical drop from A to the guide. A full turn without a vertical rod requires l greater than r + |e|.',math:String.raw`h=r\sin\theta-e,\qquad D=\sqrt{l^2-h^2},\qquad x=r\cos\theta+D`},
        {text:'With e = 0 and l greater than r the extreme positions occur at 0 and π radians. Their difference is 2r. With offset, those input angles generally cease to be dead centers. Locate extrema by differentiating or checking collinearity of the crank and rod.'},
      ]},
    {title:'Keep the rod-angle correction',steps:[
        {text:'Differentiate x with respect to crank angle in radians. A prime denotes an angle derivative. The first term is the velocity ratio of a simple projection of the crank pin. The second accounts for the changing connecting-rod projection.',math:String.raw`x'=-r\sin\theta-\frac{hr\cos\theta}{D},\qquad v=x'\omega`},
        {text:'At constant speed the slider acceleration is proportional to the second derivative of position. Include the extra term for a changing input speed. For the in-line case the following expression results from differentiating D twice.',math:String.raw`\begin{aligned}x''&=-r\cos\theta-\frac{r^2\cos2\theta}{D}-\frac{r^4\sin^2\theta\cos^2\theta}{D^3}\\a&=x''\omega^2+x'\alpha\end{aligned}`},
        {text:'For an in-line rod with r/l small, expanding the square root produces a second harmonic. The correction to displacement can look small even when its acceleration contribution matters.',math:String.raw`x\simeq l-\frac{r^2}{4l}+r\cos\theta+\frac{r^2}{4l}\cos2\theta`},
        {text:'The second harmonic gives different acceleration magnitudes at the two dead centers. A simple sinusoidal approximation would make them equal.'},
      ]},
    {title:'Can speeding up the crank reverse the slider acceleration?',steps:[
      {text:'Keep the assembly with the slider to the right of the crank pin. Take r = 0.020 m, e = 0.030 m and rod length 0.050 m. At θ = π the vertical drop h is −0.030 m and the positive horizontal projection D is 0.040 m.'},
      {text:'For an offset guide, differentiate the length constraint twice with respect to angle in radians. Retain the square of the first derivative.',
        math:'\\begin{aligned}D^2+h^2&=l^2\\\\DD\'&=-hh\'\\\\DD\'\'&=-(D\')^2-(h\')^2-hh\'\'\\end{aligned}'},
      {text:'Here h′ = −0.020 and h″ = 0, giving D′ = −0.015 and D″ = −0.015625 in meter units. Include the crank projection to get x′ = −0.015 and x″ = 0.004375.'},
      {text:'At 40 rad/s the constant-speed contribution is rightward. Add a positive crank acceleration of 600 rad/s² at the same pose.',
        math:'a=0.004375(40)^2-0.015(600)=-2.0\\,\\mathrm{m/s^2}'},
      {text:'The slider is already moving left at 0.60 m/s and now speeds up leftward. This calculation is local. At 3π/2 the rod would be vertical and the division by D would fail.'}
    ]},
    {title:'Connect axial force, side load and crank torque',steps:[
        {text:'Treat the rod as an ideal two-force member with negligible mass. Let Fₓ be the horizontal force it applies to the slider and P the signed external horizontal force on the slider. Then Fₓ = ma − P. A positive Fₓ corresponds to a compressed rod on the chosen branch.'},
        {text:'The rod force also has vertical component −Fₓh/D. In a horizontal mechanism with no other in-plane transverse loads, the guide reaction is N = Fₓh/D. The larger the rod inclination, the greater the side force for a given horizontal demand.'},
        {text:'For a horizontal mechanism with frictionless joints, negligible rod inertia, constant crank speed and no other crank loads, power through the rod gives the drive torque T. The ideal transverse guide does no work because its contact point moves horizontally. This result also follows from moment balance on the crank.',math:String.raw`T=F_x\,x',\qquad T\omega=F_x v`},
        {text:'At dead center x′ = 0. An axial force can be present with zero crank moment. Dividing a prescribed nonzero torque by zero to infer output force would ignore deformation, inertia and the loss of first-order motion transmission.'},
      ]},
  ],
  worked:[
    {title:'Check the offset before choosing a rod',prompt:'A crank has radius 35 mm, guide offset +20 mm and rod length 50 mm. Determine whether it can complete a revolution and find a lower bound on the replacement rod length for a regular full turn.',
      steps:[
        {text:'The vertical drop h ranges from −55 to +15 mm. Its largest magnitude is 55 mm.'},
        {text:'At the lowest pin position a 50 mm rod cannot span 55 mm vertically. The closest horizontal projection would already be zero at |h| = 50 mm.'},
        {text:'A length above 55 mm is required to maintain strictly positive horizontal projection everywhere. Equality would create a tangent configuration.'},
      ],check:'Moving the guide to the crank centerline would reduce the worst vertical separation to 35 mm and permit the original rod in this closure model.'},
    {title:'Calculate useful torque and parasitic guide force',prompt:'An in-line slider-crank has r = 30 mm and l = 150 mm. At θ = 90° the slider moves left against a +400 N external force. Neglect inertia and friction. Find the signed guide reaction and positive drive torque.',
      steps:[
        {text:'The rod drop is 30 mm and D = √(150² − 30²) = 146.97 mm. The rod pulls the slider left with Fₓ = −400 N.'},
        {text:'The rod pulls upward at the slider. The guide must exert −400(30/146.97) = −81.65 N in the transverse direction.'},
        {text:'The angle derivative at 90° is −0.030 m/rad. The required drive torque is (−400)(−0.030) = +12.0 N·m.'},
      ],check:'Increasing rod length reduces the transverse reaction here while leaving the 90° velocity ratio unchanged.'},
    {
      title:"Two horizontal rod positions with opposite motor power",
      prompt:"In a horizontal plane a crank pin at (r cos θ, r sin θ) drives an 8 kg slider on y = 30 mm. Take r = 50 mm, rod length l = 200 mm and the branch with the slider to the right of the pin. Counterclockwise crank speed is constant at 20 rad/s. A steady external force on the slider acts along +x with magnitude 80 N. Use ideal joints and massless links. Find the motor torque at both positions where the rod is parallel to x. Does a zero side load imply the same power demand?",
      steps:[
        {text:"The signed vertical separation d vanishes twice, at sin θ = 0.60 and cos θ = ±0.80. At both positions the rod force lies along x and the guide carries no side load.",math:"d=0.030-r\\sin\\theta,\\qquad x=r\\cos\\theta+\\sqrt{l^2-d^2}\\quad(\\mathrm m)"},
        {text:"At d = 0 the square root has zero first derivative but a nonzero second derivative. Differentiate before setting d to zero. Both slider velocities are −0.60 m/s.",math:"\\dot x=-r\\omega\\sin\\theta,\\qquad\\ddot x=-r\\omega^2\\cos\\theta-\\frac{(r\\omega\\cos\\theta)^2}{l}\\quad(d=0)"},
        {text:"In order of positive then negative cosine the accelerations are −19.2 and +12.8 m/s². From 8ẍ = F + 80, the signed rod forces on the slider are −233.6 and +22.4 N."},
        {text:"The motor balances the power transmitted through the ideal links. At the first pose it supplies power and at the second it absorbs power.",math:"T_m=F\\dot x/\\omega,\\qquad T_{m,1}=+7.008\\ \\mathrm{N\\,m},\\quad T_{m,2}=-0.672\\ \\mathrm{N\\,m}"},
      ],
      check:"In either pose the rod force acts along y = 0.030 m. The reaction on the crank pin is −F along x, giving a moment +0.030F. The motor must supply its negative, which recovers both torques.",
    },
  ],
  practice:[
    {kind:'number',label:'Stroke',unit:'mm',value:64,abs:0.01,slips:[
        {value:160,feedback:'This is the farthest slider coordinate measured from the crank center. Subtract the nearest coordinate.'},
      ],prompt:'An in-line crank radius is 32 mm and rod length 128 mm. Find the piston stroke on the right-hand assembly branch.',hint:'Evaluate x at θ = 0 and θ = π before taking their difference.',
      solution:[
        {text:'The two dead-center coordinates are 128 + 32 = 160 mm and 128 − 32 = 96 mm.'},
        {text:'The difference is 64 mm.'},
      ],check:'The same crank would give this stroke with another rod longer than the crank, provided the guide stays in line.'},
    {kind:'number',label:'Signed slider velocity',unit:'m/s',value:-1.5,abs:0.003,slips:[
        {value:1.5,feedback:'Positive crank rotation at the upper pin position moves the slider left.'},
      ],prompt:'An in-line mechanism has r = 0.050 m and l = 0.25 m. At θ = 90° the input is turning at +30 rad/s. Find the signed rightward slider velocity.',hint:'At this angle cos θ vanishes, which simplifies the rod projection derivative.',
      solution:[
        {text:'At 90° the position derivative is −r = −0.050 m/rad.'},
        {text:'Multiplying by +30 rad/s gives −1.50 m/s.'},
      ],check:'The result is independent of rod length at this particular angle in an in-line geometry.'},
    {kind:'choice',correct:0,options:[
        {text:'The slider has zero speed with nonzero acceleration.',feedback:'At maximum reach the displacement slope is zero. The second derivative with respect to crank angle is negative, so the speed-squared term gives inward acceleration.'},
        {text:'The rod force has to be zero.',feedback:'Zero moment arm permits a nonzero axial force without a crank torque contribution.'},
        {text:'Crank torque uniquely determines the static axial force.',feedback:'The instantaneous force mapping loses its inverse when the first derivative vanishes.'},
      ],prompt:'An ideal in-line slider-crank has a connecting rod longer than its crank. At outer dead center the crank turns at nonzero speed. What follows from rigid kinematics?',hint:'Check the first and second derivatives separately at zero crank angle.',
      solution:[
        {text:'The in-line law gives x′ = 0 and x″ = −r − r²/l at θ = 0.'},
        {text:'For nonzero crank speed the acceleration x″ω² is negative and finite.'},
      ],check:'At that instant the ideal pin force can contribute zero power even while accelerating the slider.'},
    {kind:'number',label:'Outer acceleration',unit:'m/s²',value:-12.5,abs:0.01,slips:[
        {value:-10,feedback:'This includes only the crank projection. Finite rod length increases the magnitude at outer dead center.'},
      ],prompt:'At outer dead center θ = 0, an in-line slider-crank on the right-hand assembly branch has r = 0.025 m, l = 0.100 m and ω = 20 rad/s. Find slider acceleration with rightward positive.',hint:'Use x″ = −r − r²/l at this pose. The x′α term vanishes.',
      solution:[
        {text:'The second derivative is −0.025 − 0.025²/0.100 = −0.03125 m/rad².'},
        {text:'Multiplication by 20² gives −12.5 m/s².'},
      ],check:'With an indefinitely long rod the correction would approach zero.'},
  ],
  assignment:{title:'Choose between two connecting rods',brief:'An in-line horizontal slider-crank has r = 40 mm, constant input speed 30 rad/s and slider mass 2.0 kg. A constant-force element pulls left with 300 N throughout the stroke. Compare rods of 120 and 200 mm with negligible mass. Use the right-hand assembly branch, ideal joints and no transverse load except the rod and guide.',
    deliverables:['At θ = 90° compute x, v and a for both rod lengths. Recover signed horizontal pin force on the slider, guide force and motor torque.','Compare accelerations at both dead centers. Quantify the reduction in absolute guide load at 90° and decide whether this checks peak guide load.','Check motor power at 90° against the change in slider kinetic energy and the constant-force input. State one penalty of the longer rod.'],
    review:[
        {text:'At 90° the two positions are 113.14 and 195.96 mm. Both velocities are −1.20 m/s. Acceleration is r²ω²/D, giving +12.73 and +7.35 m/s². The rod pushes right with 325.46 and 314.70 N.'},
        {text:'Guide reactions are +115.07 and +64.24 N. The longer rod reduces this sampled load by about 44.2%. A full-cycle search is still needed for the peak. Required motor torques are −13.02 and −12.59 N·m.'},
        {text:'At θ = 0 the accelerations are −48.0 and −43.2 m/s². At θ = 180° they are +24.0 and +28.8 m/s². The longer rod makes the two magnitudes closer and requires 80 mm more reach at outer dead center.'},
        {text:'External pull supplies 360 W at 90°. Motor powers are about −390.55 and −377.64 W. Adding 360 W gives net power of −30.55 W and −17.64 W. These agree with ma times velocity in the two cases. The positive acceleration opposes the leftward motion, so the slider loses kinetic energy while the external pull supplies power. The motor must accept returned energy at this pose.'},
      ]},
  readings:[
    {title:'Carnegie Mellon, mechanisms, slider-crank geometry',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt5.html',lookFor:'Identify the geometric constraint behind the displacement law.'},
    {title:'Ohio University ME 301, kinematics and dynamics of machines',url:'https://people.ohio.edu/williams/html/PDF/NotesBook3011.pdf',lookFor:'Compare exact slider-crank kinematics with a long-rod approximation.'},
    {title:'MIT 16.07, rigid-body work and energy',url:'https://ocw.mit.edu/courses/16-07-dynamics-fall-2009/resources/mit16_07f09_lec22/',lookFor:'Track the sign of work exchanged between an input rotation and a translated load.'},
  ],
} satisfies Week
