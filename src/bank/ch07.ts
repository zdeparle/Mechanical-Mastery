
import { angular } from '../rigs/physics'
import { book, calc, fmt, many, match, one, order, plot, table, vector } from './author'
import type { Chapter } from './author'

const physics='https://openstax.org/books/university-physics-volume-1/pages/'
const axis='Rigid rotor about a fixed axle. Take counterclockwise as positive when viewed from the indicated front face. Angles in arc-length and torque relations are in radians.'
const spin=book(physics+'10-1-rotational-variables',axis,{
  diagnostic:({b})=>one(
    `A witness mark returns to the index after exactly one ${b?'clockwise':'counterclockwise'} turn. What signed angle did the rotor sweep?`,
    b?'−2π rad':'+2π rad',
    [['0 rad','The final orientation repeats, but a counter records the full sweep.','path'],
     [b?'+2π rad':'−2π rad','Apply the sign convention at the front face of the pulley.','sign'],
     [b?'−π rad':'+π rad','A half turn would leave the mark opposite the starting index.','angle']],
    'Follow the witness mark all the way around the rim.',
    'One full revolution sweeps 360° or 2π radians.',
    `The angular displacement is ${b?'−':'+'}2π rad. The mark returns to its original angular position modulo a full turn.`),
  concept:({b})=>one(
    `A dot on the rim is ${b?3:2} times as far from the axle as a second dot on the same rotating disk. What do both dots share?`,
    'Angular velocity',
    [['Tangential speed','During one revolution the rim dot covers a longer circumference in the same time.','radius'],
     ['Centripetal acceleration magnitude','At the same angular speed, inward acceleration grows with radius.','radius'],
     ['Distance traveled per revolution','The path of the outer dot has the larger diameter.','path']],
    'Draw a radial spoke passing through both marks.',
    'A rigid spoke sweeps one common angle in a given time.',
    `The angular velocity is shared. Tangential speed v = rω is ${b?3:2} times as large at the outer mark.`,
    {source:physics+'10-3-relating-angular-and-translational-quantities'}),
  apply:({b,pick})=>{
    const rpm=pick(600,450,900,1200), w=(b?-1:1)*rpm*Math.PI/30
    return calc(
      `The spindle turns ${b?'clockwise':'counterclockwise'} at ${rpm} rpm. Find its signed angular velocity in radians per second.`,
      'rad/s',w,[
        [w/(2*Math.PI),'That is revolutions per second. Each full turn sweeps 2π radians.','angle'],
        [w*60,'That gives radians per minute. Use 60 s for the minute.','time-base'],
        [-w,'Check the rotation direction from the indicated face.','sign']],
      'Convert revolutions per minute to turns per second.',
      'Multiply by 2π rad per turn and retain the sign of rotation.',
      `The rotation rate is ${rpm/60} turns per second. Applying the direction gives ${fmt(w)} rad/s.`,
      {label:'Angular velocity'})
  },
  debug:({b})=>one(
    `A roller spins at a constant nonzero rate. A report sets the acceleration of its ${b?'encoder tab':'rim marker'} to zero because the angular speed is steady. Which component did it miss?`,
    'Inward acceleration ω²r',
    [['Tangential acceleration αr','The angular velocity is constant. The tangential speed stays fixed.','derivative-order'],
     ['An outward acceleration of the mark in the shop frame','The velocity turns toward the center of the circular path. Identify the direction of its change.','sign'],
     ['A second angular acceleration from the radius','The mark turns with the same angular velocity as the roller. Radius does not make that rate increase.','radius']],
    'Draw two neighboring tangential velocity arrows and compare their directions.',
    'The speed is constant but the velocity vector changes direction. Its inward rate of change is v²/r.',
    'With v = rω, the inward acceleration is ω²r. Only the tangential component vanishes at constant angular velocity.',
    {source:physics+'10-3-relating-angular-and-translational-quantities',purpose:'interpretation'}),
  exit:({pick})=>{
    const w=pick(6,12,10), alpha=pick(4,2,3), t=pick(3,4,2)
    const theta=w*t+alpha*t*t/2
    return calc(
      `A pulley starts at +${w} rad/s and accelerates uniformly at +${alpha} rad/s² for ${t} s. Find the signed angle swept during the ramp.`,
      'rad',theta,[
        [(w+alpha*t)*t,'That treats the end rate as if it applied throughout. Use the average of the two angular speeds.','weighting'],
        [alpha*t*t/2,'The pulley already had an initial rotation rate. Include its sweep during the ramp.','initial-condition']],
      'Find the angular velocity at the end of the ramp.',
      'Multiply the mean of the initial and final angular velocities by the duration.',
      `The rate grows from ${w} to ${w+alpha*t} rad/s. The mean is ${w+alpha*t/2} rad/s, so the pulley turns through ${theta} rad.`,
      {source:physics+'10-2-rotation-with-constant-angular-acceleration',label:'Angle swept'})
  },
  transfer:({pick})=>{
    const d=pick(40,60,25), n=pick(800,1200,640), m=pick(300,450,160)
    const x=Math.PI*d*m/n
    return calc(
      `A print carriage rides a belt driven by a ${d} mm pitch-diameter pulley. Its encoder counts ${n} ticks per revolution. How far does the carriage advance over ${m} forward ticks?`,
      'mm',x,[
        [2*x,'The pulley dimension spans its full diameter. Use πd for belt travel per revolution.','radius'],
        [d*m/n,'The belt wraps a circumference. A full turn advances more than one diameter.','angle']],
      'Mark a point on the belt and follow it through one pulley revolution.',
      'Each tick advances the belt by one circumference divided by the full tick count.',
      `One turn carries the belt ${fmt(Math.PI*d)} mm. The advance is ${m}/${n} of that distance, or ${fmt(x)} mm.`,
      {min:0,label:'Belt travel',source:physics+'10-3-relating-angular-and-translational-quantities',assumptions:'No slip, fixed pitch radius and full counts without backlash.'})
  },
  test1:({b,pick})=>{
    const a=pick(12,16,20), t=b?4:2, u=b?-a:a
    return calc(
      b?'Use the logged rotor rates to calculate the average angular acceleration.':
        `The output drum slows from +${a} rad/s to rest in ${t} s. Determine its signed average angular acceleration.`,
      'rad/s²',-u/t,[
        [u/t,'The final angular velocity is zero. Subtract the signed initial reading.','sign'],
        [-u,'This is the angular velocity change. Divide by the recorded interval.','time-base']],
      'Hold the viewing direction fixed at the front face.',
      'Use (ω₂ − ω₁)/(t₂ − t₁).',
      `The angular velocity changes by ${-u} rad/s over ${t} s. The mean angular acceleration is ${-u/t} rad/s².`,
      {label:'Angular acceleration',...(b?{figure:table(['Time (s)','Angular velocity (rad/s)'],[[1,u],[1+t,0]],'Shaft moving clockwise at the start.')}:{})})
  },
  test2:({b,pick})=>{
    const R=pick(.04,.06,.08), w=b?15:20, alpha=b?5:10
    return vector(
      b?'Find the magnitudes of the tangential and inward acceleration of the roller’s index mark from the recorded state.':
        `An index mark ${R*1000} mm from the axle rotates at 20 rad/s and speeds up at 10 rad/s². Find the magnitudes of its tangential and inward accelerations.`,
      [['Tangential','m/s²',R*alpha,{min:0}],['Inward','m/s²',R*w*w,{min:0}]],[
        [[R*w*w,R*alpha],'Identify the acceleration along the rim first. The inward component bends the path.','axis'],
        [[R*alpha,R*w],'The second quantity here is a speed. Multiply by angular speed once more for inward acceleration.','dimension']],
      'Separate the change in speed from the change in direction.',
      'Use aₜ = αr and aᵣ = ω²r in magnitudes.',
      `With r = ${R} m the tangential component is ${fmt(R*alpha)} m/s². The inward component is ${fmt(R*w*w)} m/s² and would persist at constant speed.`,
      {source:physics+'10-3-relating-angular-and-translational-quantities',...(b?{figure:table(['Radius','Angular speed','Angular acceleration'],[[R*1000+' mm','15 rad/s','5 rad/s²']],'Roller at one instant.')}:{})})
  },
  mixed:({b})=>match(
    `A circular ${b?'drive roller':'feed roller'} has a mark at radius r. Pair each angular quantity with the corresponding path quantity.`,
    [['Angular displacement θ','Arc length rθ'],['Angular speed ω','Tangential speed rω'],['Angular acceleration α','Tangential acceleration rα']],
    'An arc is a displacement. Its rate of advance has an extra factor of inverse time.',
    'Write the length of an arc for an angle in radians.',
    'Differentiate s = rθ once for speed along the path and again for tangential acceleration, with r fixed.',
    'Multiplying angular displacement, speed or acceleration by the same fixed radius gives arc displacement, speed along the arc or tangential acceleration.',
    {source:physics+'10-3-relating-angular-and-translational-quantities'}),
  exam:({b})=>one(
    `A roll of film unwinds onto a printer at fixed belt speed. Its working radius ${b?'falls as film leaves':'shrinks to half'}. Which speed command keeps the film taut without slip?`,
    'Raise angular speed in inverse proportion to radius.',
    [['Keep angular speed fixed.','A shrinking radius gives less film per turn. The belt continues to pull the same length per second.','radius'],
     ['Lower angular speed as the radius shrinks.','A smaller circumference already delivers less film each turn.','inversion'],
     ['Set speed from motor torque alone.','Torque affects the change of motion. Match the belt and rim velocities at their contact.','state-force']],
    'Compare the amount of film delivered by one revolution early and late in the roll.',
    'Set the instantaneous rim speed rω equal to the unchanged belt speed.',
    'The required speed is v/r. Halving the working radius doubles the required angular speed. A fixed-rate drive falls behind as the roll empties.',
    {source:physics+'10-3-relating-angular-and-translational-quantities',purpose:'model',assumptions:'Flexible film moves without slip at the instant of contact. Ignore stretch and dynamics of the tensioner.'})
})


const rotation=book(physics+'10-7-newtons-second-law-for-rotation',axis+' Include only the stated torques. The rotation axis is stationary in the floor frame.',{
  diagnostic:({b})=>one(
    `A removable mass moves from radius r to ${b?3:2}r on the same rotor. Treat it as a point. How does its contribution to rotational inertia change?`,
    `It grows by a factor of ${b?9:4}.`,
    [[`It grows by a factor of ${b?3:2}.`,'Radius appears once in a force moment and twice in mass moment of inertia.','distance-power'],
     ['It stays constant.','A farther mass needs more tangential acceleration to follow the same angular acceleration.','radius'],
     ['It decreases.','Hold a mass near your elbow and then at arm’s length. Compare the effort needed for the same angular change.','inversion']],
    'Consider the tangential acceleration needed at the new radius and the moment arm of that tangential force.',
    'For one point mass, I = mr².',
    `The radius factor ${b?3:2} enters twice. The inertia contribution grows by ${b?9:4} while the mass itself stays fixed.`,
    {source:physics+'10-4-moment-of-inertia-and-rotational-kinetic-energy'}),
  concept:({b})=>one(
    `A motor holds a flywheel at ${b?600:900} rpm while the bearing exerts a resisting torque. What does steady speed imply about motor torque?`,
    'It balances the bearing torque in magnitude.',
    [['It must be zero.','Zero angular acceleration requires zero net torque. The bearing is still exerting a torque.','net-force'],
     ['It exceeds the bearing torque by the flywheel inertia.','Inertia has different units from torque. An excess torque would change angular speed.','dimension'],
     ['It must act in the same direction as bearing resistance.','Torques in the same sense would add rather than balance.','sign']],
    'Draw the motor and bearing as separate torque arrows on the same shaft.',
    'At constant angular velocity, Στ = Iα = 0.',
    'The drive replaces the torque lost to the bearing. It supplies nonzero mechanical power even though rotational kinetic energy stays constant.'),
  apply:({pick})=>{
    const I=pick(.04,.08,.12), M=pick(2,3,4), drag=pick(.4,.6,1)
    const alpha=(M-drag)/I
    return calc(
      `A servo drives a rotor of inertia ${I} kg·m² with +${M} N·m. The load contributes −${drag} N·m. Find signed angular acceleration.`,
      'rad/s²',alpha,[
        [M/I,'The belt or bearing torque still opposes the motor. Use the net torque.','net-force'],
        [(M+drag)/I,'The load torque has a negative sign in the chosen frame.','sign']],
      'Add torques about the same axle, including their signs.',
      'Divide the net torque by the rotational inertia.',
      `The net torque is ${fmt(M-drag)} N·m. Dividing by ${I} kg·m² gives ${fmt(alpha)} rad/s².`,
      {label:'Angular acceleration'})
  },
  debug:({pick})=>{
    const m=pick(4,6,8), r=pick(.2,.1,.15), I=m*r*r/2
    return calc(
      `A control file treats a uniform solid disk as a thin ring. Correct the inertia for mass ${m} kg and radius ${r} m about the central axis normal to the disk.`,
      'kg·m²',I,[
        [2*I,'That places all the disk mass at the outer radius. Much of it lies closer to the axle.','mass-geometry'],
        [I/2,'That corresponds to a diameter axis in the thin disk’s plane. The spin axis points out of the face.','axis']],
      'Compare the mass distribution with a thin ring of the same radius.',
      'The solid disk has I = mR²/2 about its symmetry axis.',
      `The correct inertia is ${m} × ${r}²/2 = ${fmt(I)} kg·m². A thin ring has twice that inertia, so the original model predicted too little acceleration.`,
      {label:'Disk inertia',min:0,source:physics+'10-5-calculating-moments-of-inertia',purpose:'interpretation'})
  },
  exit:({pick})=>{
    const I=pick(.02,.035,.05), w=pick(30,40,60), t=pick(.3,.4,.5), drag=pick(.1,.2,.3)
    const M=I*w/t+drag
    return calc(
      `An unloaded rotor of inertia ${I} kg·m² must accelerate uniformly from rest to +${w} rad/s in ${t} s. Friction resists with ${drag} N·m throughout the ramp. What constant motor torque is needed?`,
      'N·m',M,[
        [M-drag,'That is the net torque needed to accelerate. The motor must also overcome resistance.','net-force'],
        [M-2*drag,'Friction opposes the acceleration. Add the friction allowance to the required net torque.','sign']],
      'Use the commanded speed ramp to find the required angular acceleration.',
      'The drive must supply IΔω/Δt plus the opposing torque magnitude.',
      `The acceleration is ${fmt(w/t)} rad/s². The motor supplies ${fmt(I*w/t)} N·m for acceleration and ${drag} N·m against friction, totaling ${fmt(M)} N·m.`,
      {label:'Drive torque'})
  },
  transfer:({pick})=>{
    const m=pick(2,4,3), r=pick(.05,.04,.08)
    return calc(
      `A belt drive pulls a ${m} kg carriage without slip at a fixed pulley radius of ${r*1000} mm. Ignore belt and pulley mass. What rotational inertia at the pulley would require the same drive torque for the same angular acceleration?`,
      'kg·m²',m*r*r,[
        [m*r,'The carriage acceleration uses the radius once. Converting belt force to pulley torque uses it again.','distance-power'],
        [m*r*r/2,'The mR²/2 formula describes a solid disk. This load translates at the full rim speed.','mass-geometry']],
      'Use the pulley radius to translate an angular acceleration into a carriage acceleration.',
      'F = m(rα). The force acts at radius r, so τ = mr²α.',
      `The effective inertia is ${m} × ${r}² = ${fmt(m*r*r)} kg·m². The same result follows by equating ½mv² with ½Iω².`,
      {label:'Reflected inertia',min:0})
  },
  test1:({b,pick})=>{
    const r=pick(.15,.2,.1), m=b?2:3, n=b?2:4
    return calc(
      b?'Compute the total added inertia of the small balance masses in the installation log.':
        `Four equal ${m} kg point masses are fixed around a flywheel at radius ${r} m. Find the total inertia they add about the central axle.`,
      'kg·m²',n*m*r*r,[
        [m*r*r,'That is the contribution of one mass. Count all installed pieces.','sum'],
        [0,'Opposite masses may balance centrifugal loading. Their squared radii still contribute positive inertia.','sign']],
      'Calculate one point-mass contribution using its distance to the axle.',
      'Add every term mr². Angular position around the axle does not give a negative radius squared.',
      `The added inertia is ${n} × ${m} × ${r}² = ${fmt(n*m*r*r)} kg·m². A balanced arrangement still costs torque to accelerate.`,
      {label:'Added inertia',min:0,source:physics+'10-4-moment-of-inertia-and-rotational-kinetic-energy',...(b?{figure:table(['Location','Mass (kg)','Radius (m)'],[['Left',m,r],['Right',m,r]],'Two point masses opposite one another.')}:{})})
  },
  test2:({b,pick})=>{
    const I=b?pick(.08,.12,.15):pick(.05,.1,.2), drag=b?.3:.2
    const inputs=[10,20,30].map(a=>[a,Number(fmt(I*a+drag))] as [number,number])
    return calc(
      b?'A shaft test records drive torque at three accelerations. Separate constant friction from the inertia and report the inertia.':
        'A motor accelerates a rotor against constant drag. Use the torque measurements to determine the rotor inertia.',
      'kg·m²',I,[
        [I+drag/10,'Dividing one torque by its acceleration includes friction. Use a change between two readings.','intercept'],
        [1/I,'The vertical axis is torque. Divide the change in torque by the change in angular acceleration.','inversion']],
      'Constant resistance adds the same amount to each drive reading.',
      'Subtract the first motor torque from the last and divide by the change in angular acceleration.',
      `Motor torque follows Iα + τfriction. Its slope is (${inputs[2][1]} − ${inputs[0][1]})/20 = ${I} kg·m². The remaining ${drag} N·m is resistance.`,
      {label:'Inertia',min:0,purpose:'interpretation',figure:b?table(['Acceleration (rad/s²)','Torque (N·m)'],inputs,'Drive readings with the same resisting torque.'):plot('Angular acceleration (rad/s²)','Torque (N·m)',inputs,'Motor response above constant drag.')})
  },
  mixed:({b})=>many(
    `A drive needs a shorter ${b?'spin-up':'speed ramp'} at unchanged load torque and the same start and end speeds. Which changes could shorten it?`,
    ['Increase available drive torque.','Move adjustable balance masses closer to the axle.'],
    [['Move the same masses outward.','Increasing inertia lowers angular acceleration at a given net torque.','radius'],
     ['Run the same torque for longer.','That changes final speed instead of shortening the specified speed change.','objective']],
    'A shorter ramp requires larger angular acceleration for the same change in speed.',
    'Compare net torque divided by inertia before and after each change.',
    'Extra drive torque raises the numerator of α = Στ/I. Moving mass inward reduces the denominator. Both shorten the commanded speed change when the motor can hold its torque.'),
  exam:({b,pick})=>{
    const ratio=b?3:2, M=pick(1.2,1.8,2.4), a=pick(30,60,90)
    return one(
      'Identical net torques act on two spindles. Use their measured responses to compare inertia.',
      `B has ${ratio} times the inertia of A.`,
      [[`A has ${ratio} times the inertia of B.`,'At the same torque the lower angular acceleration identifies the larger inertia.','inversion'],
       ['Their inertias are equal.','With equal inertia and equal net torque, both accelerations would agree.','net-force']],
      'The record gives net torque, so no separate bearing correction is needed.',
      'Compute I = τnet/α for both rows or take the inverse acceleration ratio.',
      `B changes angular velocity more slowly. Its inertia is αₐ/αᵦ = ${ratio} times A’s at the same net torque.`,
      {purpose:'interpretation',figure:table(['Rotor','Net torque (N·m)','α (rad/s²)'],[['A',M,a],['B',M,a/ratio]],'Two independent drive trials.')})
  }
})


const vibration='One translational mode with effective mass m and positive linear stiffness k. Small motions about static equilibrium. Use the undamped free response unless damping is specified.'
const natural=book(physics+'15-1-simple-harmonic-motion',vibration,{
  diagnostic:({b})=>one(
    `A printer is parked with its motors idle. A tap makes the carriage ring at ${b?40:32} cycles per second. What does that reading describe in the undamped model?`,
    'A natural frequency of the carriage and support',
    [['The command frequency of the idle motor','A single tap starts the free response. No periodic command is present.','forcing'],
     ['The damping ratio','Damping ratio is dimensionless and controls decay. The reading counts cycles per second.','dimension'],
     ['The travel speed of the carriage','A speed needs a length per time. These measurements count cycles.','dimension']],
    'The tap ends before the cycles are counted.',
    'Mass and stiffness select the frequency of free oscillation.',
    `The carriage rings freely at ${b?40:32} Hz in this model. An ongoing periodic drive would introduce a separate forcing frequency.`),
  concept:({b})=>one(
    `The ${b?'extruder':'toolhead'} mass doubles while its mounting stiffness stays fixed. How does the undamped natural frequency change?`,
    'Divide by √2.',
    [['Divide by 2.','Mass enters the squared frequency. Apply the square root after taking the mass ratio.','root'],
     ['Multiply by √2.','The same restoring force must accelerate more mass. Expect a slower oscillation.','inversion'],
     ['No change because the spring is the same.','The spring sets force per displacement. Mass controls the acceleration produced by that force.','mass']],
    'Imagine displacing each carriage by the same amount. The force on the heavier one is unchanged at release.',
    'Use fₙ = √(k/m)/(2π). Only m changes.',
    'Doubling mass halves k/m. Taking the square root gives f₂/f₁ = 1/√2 ≈ 0.707.'),
  apply:({pick})=>{
    const m=pick(.4,.5,.25), k=pick(16000,12500,10000)
    const w=angular(k,m), f=w/(2*Math.PI)
    return calc(
      `A print head has effective mass ${m} kg and mount stiffness ${k/1000} kN/m. Find the undamped natural frequency in hertz.`,
      'Hz',f,[
        [w,'That is angular frequency in radians per second. A cycle spans 2π radians.','angle'],
        [1/f,'The reciprocal gives seconds per oscillation. The requested reading is cycles per second.','inversion'],
        [f/Math.sqrt(1000),'The mounting stiffness is listed in kilonewtons per meter. Convert force units before taking the square root.','prefix']],
      'Convert stiffness and mass to N/m and kg to get reciprocal seconds squared inside the root.',
      'Calculate ωₙ = √(k/m) first. Then divide by 2π.',
      `The angular frequency is ${fmt(w)} rad/s. Dividing by 2π gives ${fmt(f)} Hz, so one cycle lasts about ${fmt(1000/f)} ms.`,
      {label:'Natural frequency',min:0})
  },
  debug:({pick})=>{
    const n=pick(5,6,7), period=pick(25,20,10)
    return calc(
      `A log spans ${n} consecutive positive displacement peaks, from the first at 0 ms to the last at ${(n-1)*period} ms. An analyst counts ${n} periods. Correct the frequency estimate.`,
      'Hz',1000/period,[
        [n*1000/((n-1)*period),'Count the spaces between the peaks. The first peak starts the clock.','interval-count'],
        [500/period,'Two successive positive peaks already span one full cycle. The negative minimum lies between them.','half-cycle']],
      'Mark the interval from the first peak to the second. Repeat to the last peak.',
      `There are ${n-1} intervals. Divide that count by ${(n-1)*period/1000} s.`,
      `The ${n} positive peaks delimit ${n-1} cycles. Their mean period is ${period} ms, giving ${1000/period} Hz.`,
      {purpose:'interpretation',label:'Frequency',min:0})
  },
  exit:({pick})=>{
    const f=pick(30,40,50), m=pick(.25,.3,.4)
    const k=m*(2*Math.PI*f)**2/1000
    return calc(
      `The toolhead mass is ${m} kg. A motion review requires the first modeled natural frequency to be at least ${f} Hz. What is the lowest mounting stiffness that meets it?`,
      'kN/m',k,[
        [m*f*f/1000,'Convert cycles per second to radians per second before squaring.','angle'],
        [k*1000,'This is the answer in newtons per meter. Include that unit or convert to kN/m.','scale']],
      'A stiffer mount raises this frequency. The lowest acceptable stiffness lies at equality.',
      'Rearrange to k = m(2πfₙ)².',
      `The boundary stiffness is ${m} × (2π × ${f})² ≈ ${fmt(k*1000)} N/m, or ${fmt(k)} kN/m.`,
      {label:'Stiffness',min:0})
  },
  transfer:({pick})=>{
    const g=9.81, d=pick(4,6,8), f=angular(g,d/1000)/(2*Math.PI)
    return calc(
      `An instrument hangs from a light vertical spring. Its own weight stretches the spring ${d} mm from the unloaded length. Estimate the number of small up-and-down cycles per second after release. Use g = 9.81 m/s².`,
      'Hz',f,[
        [2*Math.PI*f,'This gives radians per second. Count complete oscillations.','angle'],
        [f/Math.sqrt(1000),'Static stretch must be in meters to pair with g in m/s².','scale']],
      'The static stretch gives a stiffness-to-mass ratio even without a scale reading.',
      'At equilibrium kδ = mg, so k/m = g/δ.',
      `The mass cancels. The cycle rate is √(9.81/${d/1000})/(2π) ≈ ${fmt(f)} Hz. A larger static extension would indicate a slower mode.`,
      {label:'Cycles per second',min:0})
  },
  test1:({b,pick})=>{
    const k=pick(6000,8000,12000), w=b?100:200
    return calc(
      b?'Use the modal test record to estimate the mass that moves with this mode.':
        `A mount has stiffness ${k} N/m. A free oscillation test gives an angular frequency of 200 rad/s. Find the effective mass.`,
      'kg',k/w**2,[
        [k/w,'The ratio k/m equals squared angular frequency. Use both factors of ω.','root'],
        [k/(2*Math.PI*w)**2,'The frequency is already in radians per second. A second 2π conversion would make the mass much too small.','angle']],
      'A larger mass would reduce the observed frequency.',
      'Solve m = k/ωₙ² with ωₙ in rad/s.',
      `The inferred mass is ${k}/${w}² = ${fmt(k/w**2)} kg. It represents the mode’s effective inertia at this coordinate.`,
      {label:'Effective mass',min:0,...(b?{figure:table(['Mount stiffness','Angular frequency'],[[k/1000+' kN/m','100 rad/s']],'Undamped single-mode identification.')}:{})})
  },
  test2:({b,pick})=>{
    const m=pick(.2,.4,.5), k1=pick(6000,8000,10000), k2=b?2*k1:k1
    const f=angular(k1+k2,m)/(2*Math.PI)
    return calc(
      b?`Two guides resist the same carriage displacement. Find the combined natural frequency for an effective mass of ${m} kg.`:
        `Two identical ${k1/1000} kN/m flexures move together beneath a translating ${m} kg head. Find the natural frequency. The head cannot rotate.`,
      'Hz',f,[
        [angular(k1,m)/(2*Math.PI),'Both supports see the same displacement. Add their restoring forces before finding frequency.','parallel-branch'],
        [angular(k1*k2/(k1+k2),m)/(2*Math.PI),'Series stiffness would require force to pass sequentially through both guides. Here both act on the head.','series-parallel']],
      'Displace the guide plate a small distance and add both restoring forces.',
      'In parallel, the effective stiffness is k₁ + k₂. Use it under the square root.',
      `Total stiffness is ${k1+k2} N/m. The frequency is √(${k1+k2}/${m})/(2π) ≈ ${fmt(f)} Hz.`,
      {label:'Frequency',min:0,...(b?{figure:table(['Guide','Stiffness (N/m)'],[['A',k1],['B',k2]],'Stiffness measured separately for each guide.')}:{})})
  },
  mixed:({b})=>one(
    `A carriage and its support both change during a redesign. The mass and stiffness are each multiplied by ${b?'1.5':'2'}. What happens to the free-oscillation period?`,
    'It stays the same.',
    [['It gets longer because mass increased.','Account for the increase in restoring force at the same displacement.','mass'],
     ['It gets shorter because stiffness increased.','The new mount also has more mass to accelerate.','stiffness']],
    'Compare m/k before and after the redesign.',
    'The period is 2π√(m/k).',
    'The common factor cancels between mass and stiffness. The free period stays fixed even though static flexibility changes.'),
  exam:({b,pick})=>{
    const f=pick(30,45,60), target=b?f*2/3:f/2, ratio=(f/target)**2
    return one(
      'A heavier tool is fitted without changing the mount stiffness. Use the frequency record to infer the ratio of new to original effective mass.',
      `${fmt(ratio)} times`,
      [[`${fmt(f/target)} times`,'This is the inverse frequency ratio. Mass enters beneath the square root.','root'],
       [`${fmt(1/ratio)} times`,'The slower response under unchanged stiffness is consistent with greater effective mass.','inversion']],
      'Compare the measured free frequencies. The same stiffness and factor 2π appear in both.',
      'At fixed stiffness, m₂/m₁ = (f₁/f₂)².',
      `The new assembly rings more slowly. Its inferred effective mass is (${f}/${target})² = ${fmt(ratio)} times the old mass.`,
      {purpose:'interpretation',figure:table(['Tool','Free frequency (Hz)'],[['Original',f],['Replacement',target]],'Measurements in the same mode.')})
  },
})


const chapter='https://web.eng.fiu.edu/LEVY/images/EML4220/Mechanical%20Vibration%20CH%20'
const harmonic=chapter+'3%20Harmonically%20excited%20systems.pdf'
const decay=book(chapter+'2%20Free%20vibration%20of%20SDOF%20System%20%281%29.pdf','One linear mode with viscous damping and damping ratio ζ. Free traces have no continuing drive. Forced response refers to displacement under a harmonic force of fixed amplitude after transients have decayed.',{
  diagnostic:({b})=>one(
    `The drive is switched off after a ${b?'step move':'short tap'}. Successive peaks shrink while their spacing stays almost constant. Which measurement describes the decay most directly?`,
    'The ratio of successive peaks on the same side of equilibrium',
    [['The distance in time between successive peaks alone','Peak spacing measures a period. Check the peak heights to measure decay.','frequency-decay'],
     ['The largest recorded displacement alone','The initial amplitude depends on the tap. A decay estimate needs at least two readings.','initial-condition'],
     ['The drive’s previous command rate','A former command does not determine how fast vibration energy leaks from the unpowered system.','forcing']],
    'Compare the height of the first crest with the one a full cycle later.',
    'For viscous underdamped motion, same-side peak magnitudes form a geometric sequence.',
    'A consistent peak ratio describes how much amplitude survives each cycle. Peak spacing measures the period of the damped oscillation.'),
  concept:({b})=>one(
    `A force-driven stage has damping ratio ${b?'0.25':'0.15'}. On a slow frequency sweep, does the displacement peak occur at exactly the undamped natural frequency?`,
    'No. The peak is slightly below the undamped natural frequency.',
    [['Yes. The two frequencies are always identical.','For a viscously damped force-driven system the maximum displacement shifts with damping.','resonance'],
     ['It occurs exactly at the damped free frequency.','After a tap the drive is absent. The forced-response peak describes a different experiment.','frequency-decay'],
     ['There is no displacement peak at this damping.','The peak disappears for ζ ≥ 1/√2 in this force-driven displacement model. Compare with the given ratio.','model-scope']],
    'Distinguish the peak during an ongoing drive from a ring-down after the drive stops.',
    'For ζ below 1/√2, the force-driven displacement peak occurs at fₙ√(1−2ζ²).',
    'Viscous damping shifts the force-driven displacement peak below fₙ. The free oscillation instead uses fₙ√(1−ζ²). Different response quantities can peak elsewhere.',
    {source:harmonic}),
  apply:({pick})=>{
    const fn=pick(50,40,25), z=pick(.6,.3,.4), fd=fn*Math.sqrt(1-z*z)
    return calc(
      `A mount has undamped frequency ${fn} Hz and ζ = ${z}. Find the frequency of the oscillations after a short tap.`,
      'Hz',fd,[
        [fn,'That is the undamped value. A finite damping ratio lowers the ringing frequency.','frequency-decay'],
        [fn*Math.sqrt(1-2*z*z),'That gives the peak under harmonic force. The tap has ended. Use the free solution.','resonance']],
      'This is a free, underdamped response.',
      'Multiply the undamped frequency by √(1 − ζ²).',
      `The ringing frequency is ${fn}√(1 − ${z}²) ≈ ${fmt(fd)} Hz. The envelope decays at a separate rate set by ζ and the undamped angular frequency.`,
      {label:'Ring-down frequency',min:0})
  },
  debug:({pick})=>{
    const n=pick(3,4,2), ratio=2**n
    return calc(
      `The first positive crest measures ${ratio} mm. Crest ${n+1} measures 1 mm. A log reports ln(${ratio}) as the logarithmic decrement per cycle. Correct it.`,
      '',Math.log(2),[
        [Math.log(ratio),'The log ratio covers the entire record. Divide it by the number of complete cycles.','interval-count'],
        [Math.log(ratio)/(n+1),'There is one fewer complete interval than recorded crests.','interval-count'],
        [2,'That is the amplitude ratio between crests. The decrement is its natural logarithm.','logarithm']],
      'Count complete cycles from the first crest to the last one named.',
      `The per-cycle decrement is ln(Afirst/Alast) divided by ${n}.`,
      `The peaks are ${n} cycles apart. The decrement is ln(${ratio})/${n} ≈ 0.693. Each cycle leaves half the previous peak amplitude.`,
      {purpose:'interpretation',label:'Logarithmic decrement',min:0})
  },
  exit:({pick})=>{
    const z=pick(.1,.2,.25), F=pick(8,12,6), k=pick(20,30,12)
    const x=F/(2*z*k)
    return calc(
      `A force of amplitude ${F} N drives a mount of stiffness ${k} kN/m exactly at its undamped natural frequency. With ζ = ${z}, find the steady displacement amplitude.`,
      'mm',x,[
        [F/k,'That is static displacement. At this drive rate the dynamic magnification is 1/(2ζ).','resonance'],
        [2*x,'The viscous term at frequency ratio one contains 2ζ. Keep the factor of two.','coefficient']],
      'Use the forced displacement response. At frequency ratio one, the elastic and inertial terms cancel.',
      'The remaining magnification is 1/(2ζ). Multiply it by F₀/k.',
      `The static displacement is ${fmt(F/k)} mm. At ω = ωₙ the amplitude becomes ${fmt(F/k)}/(2 × ${z}) = ${fmt(x)} mm. This is the response at the specified frequency, not necessarily the peak.`,
      {label:'Amplitude',min:0,source:harmonic})
  },
  transfer:({pick})=>{
    const v=pick(100,120,150), pitch=pick(2,3,2.5)
    return calc(
      `A print head travels at ${v} mm/s after a corner. Under raking light, successive raised ripple crests are ${pitch} mm apart along the travel. Estimate the oscillation frequency recorded by the plastic.`,
      'Hz',v/pitch,[
        [pitch/v,'This is the time between crests. Convert that period to cycles per second.','inversion'],
        [v/(2*pitch),'The measurement already spans crest to crest, one complete cycle.','half-cycle']],
      'The printer turns a time history into a spatial trace as the head travels.',
      'Divide the crest spacing by the travel speed to get the time between crests.',
      `One crest repeats every ${fmt(pitch/v)} s. The recorded oscillation frequency is ${v}/${pitch} = ${fmt(v/pitch)} Hz. A separate test would be needed to locate the forced-response peak.`,
      {label:'Ripple frequency',min:0,assumptions:'Constant commanded speed along the straight segment. One small lateral vibration cycle produces one ripple, with no unrelated extrusion periodicity.'})
  },
  test1:({b,pick})=>{
    const m=pick(.5,.25,1), w=b?160:100,z=pick(.1,.2,.15)
    const c=2*m*w*z
    return calc(
      b?'Determine the viscous coefficient from the free-response identification sheet.':
        `A carriage has effective mass ${m} kg and undamped angular frequency 100 rad/s. Find the damping coefficient c for ζ = ${z}.`,
      'N·s/m',c,[
        [c/2,'Critical damping is twice mass times undamped angular frequency.','coefficient'],
        [2*m*w,'That would give a damping ratio of one. Scale it by the specified fraction.','coefficient']],
      'The damping ratio expresses c as a fraction of the critical coefficient.',
      'Use c = 2mωₙζ with ωₙ in radians per second.',
      `The critical coefficient is ${2*m*w} N·s/m. The requested fraction gives ${fmt(c)} N·s/m.`,
      {label:'Damping coefficient',min:0,...(b?{figure:table(['Mass','ωₙ','ζ'],[[m+' kg','160 rad/s',z]],'Free-response parameter fit.')}:{})})
  },
  test2:({b,pick})=>{
    const rate=pick(8,10,12), factor=b?4:5
    return calc(
      b?'Use the fitted exponential envelope to find when the residual first meets the stated bound.':
        `The displacement envelope after shutdown is 5e^(−${rate}t) mm, with t in seconds. Find the first time after which the envelope stays at or below 1 mm.`,
      's',Math.log(factor)/rate,[
        [1/rate,'One time constant leaves about 37% of the starting envelope. This target is lower.','time-constant'],
        [factor/rate,'Exponential decay needs a logarithm of the starting-to-final ratio.','logarithm']],
      'The envelope decreases monotonically even while the part crosses equilibrium repeatedly.',
      `Set e^(−${rate}t) = 1/${factor} and take natural logarithms.`,
      `The limiting time is ln(${factor})/${rate} ≈ ${fmt(Math.log(factor)/rate)} s. An earlier zero crossing of displacement would not guarantee small subsequent peaks.`,
      {label:'Envelope time',min:0,...(b?{figure:table(['Fit term','Value'],[['Initial amplitude','4 mm'],['Decay rate',rate+' s⁻¹'],['Allowed envelope','1 mm']],'Fit A(t) = A₀ exp(−rate × t).')}:{})})
  },
  mixed:({b})=>match(
    `A ${b?'belt carriage':'lens stage'} has a lightly damped mode. Match each test result to its frequency definition.`,
    [['Calculated from k/m with damping set to zero','Undamped natural frequency'],['Crest spacing after a tap','Damped free frequency'],['Largest sustained displacement on a force sweep','Displacement peak frequency']],
    'After a tap, damping still acts even though the drive has stopped. The k/m calculation removes damping.',
    'Identify which measurement requires a continuing periodic force.',
    'The free trace and driven sweep have different formulas. Compare √(1−ζ²) with √(1−2ζ²).',
    'The undamped value sets a reference. Free oscillations ring below it, while the lightly damped force-driven displacement response peaks lower still.',
    {source:harmonic}),
  exam:({pick})=>{
    const a=pick(.05,.08,.1), b=2*a
    return calc(
      `Two mounts have the same undamped natural frequency. A has ζ = ${a} and B has ζ = ${b}. Starting from equal envelope amplitudes, find the ratio of their times tB/tA to reach 10% of the initial amplitude.`,
      '',.5,[
        [2,'The larger decay rate reaches the same fraction sooner. Put the time for B in the numerator.','inversion'],
        [1,'The undamped frequency is shared. The envelope rate also depends on the damping ratio.','frequency-decay']],
      'The free-displacement envelope decays as exp(−ζωₙt).',
      'At the same remaining fraction, ζωₙt is shared. The time ratio is ζA/ζB.',
      `The damping ratio doubles from ${a} to ${b}. The envelope decay rate doubles, so the same threshold is reached in half the time. tB/tA = 0.5.`,
      {label:'Time ratio',min:0})
  }
})

export default {'07-01':spin,'07-02':rotation,'07-03':natural,'07-04':decay} satisfies Chapter
