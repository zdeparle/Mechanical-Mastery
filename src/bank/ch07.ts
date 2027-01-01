import {withChecks} from './checks/attach'
import variations from './checks/variations07'
import reviews from './checks/reviews07'
import checks,{followups} from './checks/ch07'

import { splitStep } from './relations'
import { angular } from '../rigs/physics'
import { book, twoApplications, examRetake, diagnosticPair, laterRecord, practiceRetake, apparatus, calc, fmt, many, match, one, order, plot, table, vector } from './author'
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
  concept:twoApplications(({b})=>one(
    `A dot on the rim is ${b?3:2} times as far from the axle as a second dot on the same rotating disk. What do both dots share?`,
    'Angular velocity',
    [['Tangential speed','During one revolution the rim dot covers a longer circumference in the same time.','radius'],
     ['Centripetal acceleration magnitude','At the same angular speed, inward acceleration grows with radius.','radius'],
     ['Distance traveled per revolution','The path of the outer dot has the larger diameter.','path']],
    'Draw a radial spoke passing through both marks.',
    'A rigid spoke sweeps one common angle in a given time.',
    `The angular velocity is shared. Tangential speed v = rω is ${b?3:2} times as large at the outer mark.`,
    {source:physics+'10-3-relating-angular-and-translational-quantities'}), ()=>one(
    'A turntable rotates steadily. Dot B sits twice as far from the center as dot A. How do their linear speed magnitudes compare?',
    'B moves twice as fast.',
    [['The linear speeds match.','Both points complete a turn together, but their paths have different circumferences.','angular-linear'],
     ['B moves four times as fast.','The path length for one turn scales with the first power of radius.','distance-power'],
     ['A moves twice as fast.','Compare the distances covered in the same time. A follows the shorter path.','inversion']],
    'Measure how far each dot would travel in one full turn.',
    'The rotation period is common and a circumference is 2πr.',
    'During one period B covers a circle of twice the circumference. Linear speed doubles at the same angular velocity.')),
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
  debug:twoApplications(({b})=>one(
    `A roller spins at a constant nonzero rate. A report sets the acceleration of its ${b?'encoder tab':'rim marker'} to zero because the angular speed is steady. Which component did it miss?`,
    'Inward acceleration ω²r',
    [['Tangential acceleration αr','The angular velocity is constant. The tangential speed stays fixed.','derivative-order'],
     ['An outward acceleration of the mark in the shop frame','The velocity turns toward the center of the circular path. Identify the direction of its change.','sign'],
     ['A second angular acceleration from the radius','The mark turns with the same angular velocity as the roller. Radius does not make that rate increase.','radius']],
    'Draw two neighboring tangential velocity arrows and compare their directions.',
    'The speed is constant but the velocity vector changes direction. Its inward rate of change is v²/r.',
    'With v = rω, the inward acceleration is ω²r. Only the tangential component vanishes at constant angular velocity.',
    {source:physics+'10-3-relating-angular-and-translational-quantities',purpose:'interpretation'}), ()=>one(
    'A rotor starts from rest under positive angular acceleration. A report sets the acceleration of the rim marker to zero at startup because ω = 0. Which component survives at that instant?',
    'Tangential acceleration αr',
    [['Inward acceleration ω²r','This term depends on speed squared and vanishes at the stated instant.','radial'],
     ['An outward acceleration ω²r','At startup ω is zero. In the fixed frame the normal component points inward once the speed grows.','frame'],
     ['Neither component','The marker begins gaining speed. A nonzero speed change can occur even at zero instantaneous speed.','velocity-acceleration']],
    'Separate changes of speed from changes of travel direction.',
    'The angular acceleration is nonzero and the marker is away from the axis.',
    'At the first instant, αr changes the speed along the tangent. The radial term ω²r starts at zero and grows as the rotation speeds up.',
    {purpose:'interpretation'})),
  exit:practiceRetake(({pick})=>{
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
  },({b})=>{
    const rpm=b?180:120,dt=b?4:2,mm=b?60:150
    const omega=rpm*Math.PI/30,alpha=omega/dt,r=mm/1000,tangent=alpha*r,inward=omega**2*r
    return vector(
      `A tape drive slows uniformly from ${2*rpm} rpm to ${rpm} rpm in ${dt} s without reversing. A paint mark sits ${mm} mm from the fixed axle. Just before the slowing interval ends, what are the magnitudes of the mark’s tangential and inward accelerations?`,
      [['Tangential','m/s²',tangent,{min:0}],['Inward','m/s²',inward,{min:0}]],[
        [[inward,tangent],'The component along the rim changes speed. The one toward the axle bends the path. Check which value belongs in each field.','axis'],
        [[tangent,r*omega],'The second entry is the speed along the rim in meters per second. A second factor of angular speed converts it to inward acceleration.','dimension']],
      'The speed changes throughout the interval. Which part of acceleration depends on the speed at the requested instant?',
      'Convert rpm to rad/s. Find the rate of change of angular velocity over the interval, then evaluate r|α| and rω².',
      `At the last instant ω = ${rpm} × 2π / 60 = ${fmt(omega)} rad/s in magnitude. The drive loses that same angular speed over ${dt} s, giving |α| = ${fmt(alpha)} rad/s². With r = ${r} m, the magnitudes are r|α| = ${fmt(tangent)} m/s² and rω² = ${fmt(inward)} m/s².`,
      {source:physics+'10-3-relating-angular-and-translational-quantities'})
  }),
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const first=pick(300,320,315), last=pick(12,50,75), ms=pick(40,60,50)
    const sweep=360-first+last, speed=sweep/360*60000/ms
    return calc(
      `An inspection camera sees a single mark at ${first}° and, ${ms} ms later, at ${last}°. The shaft rotates counterclockwise at a steady rate and travels less than one turn between photos. What signed speed does the drive report in rpm?`,
      'rpm',speed,[
        [(last-first)/360*60000/ms,'This path goes clockwise. Follow the mark through the zero line in the stated direction.','wrap'],
        [speed/60,'That number counts turns per second. Convert to a minute of steady running.','time-base'],
        [speed+60000/ms,'The mark would reach the same position after an extra revolution. The measured speed bound excludes that path.','wrap']],
      'Track the mark to 360° before adding the part of the turn after zero.',
      'Convert the swept angle to a fraction of one revolution. Divide by the interval expressed in minutes.',
      `The mark sweeps +${sweep}°. In ${ms} ms that is ${sweep}/360 of a turn. Multiplying by 60000/${ms} gives +${fmt(speed)} rpm. The one-turn bound removes the ambiguity between successive photos.`,
      {label:'Shaft speed'})
  }),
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
  mixed:twoApplications(({b})=>match(
    `A circular ${b?'drive roller':'feed roller'} has a mark at radius r. Pair each angular quantity with the corresponding path quantity.`,
    [['Angular displacement θ','Signed arc displacement rθ'],['Angular speed ω','Tangential speed rω'],['Angular acceleration α','Tangential acceleration rα']],
    'An arc is a displacement. Its rate of advance has an extra factor of inverse time.',
    'Write the length of an arc for an angle in radians.',
    'Differentiate s = rθ once for speed along the path and again for tangential acceleration, with r fixed.',
    'Multiplying angular displacement, speed or acceleration by the same fixed radius gives arc displacement, speed along the arc or tangential acceleration.',
    {source:physics+'10-3-relating-angular-and-translational-quantities'}), ()=>match(
    'A test roller has a mark on its rim. Match each instant to the nonzero acceleration components in the fixed frame.',
    [['Starting from rest with α positive','Tangential only'],['Steady nonzero speed','Inward only'],['Spinning and speeding up','Tangential and inward']],
    [[0,1,'A change in speed and a change in direction contribute along perpendicular axes.'],
     [0,2,'At the instant of release the mark has zero speed. Check which term depends on the speed squared before assigning both components.','radial'],
     [1,2,'At steady speed the velocity changes direction at a fixed magnitude. Compare the tangential acceleration then with its value while the roller gains speed.','derivative-order']],
    'Check whether ω and α vanish separately.',
    'Tangential acceleration has magnitude |α|r and inward acceleration has magnitude ω²r.',
    'From rest only the tangential term survives. At steady speed only the inward term survives. A spinning roller gaining speed has both contributions.')),
  exam:examRetake(({b})=>one(
    `A roll of film unwinds onto a printer at fixed belt speed. Its working radius ${b?'falls as film leaves':'shrinks to half'}. Which speed command keeps the film taut without slip?`,
    'Raise angular speed in inverse proportion to radius.',
    [['Keep angular speed fixed.','A shrinking radius gives less film per turn. The belt continues to pull the same length per second.','radius'],
     ['Lower angular speed as the radius shrinks.','A smaller circumference already delivers less film each turn.','inversion'],
     ['Set speed from motor torque alone.','Torque affects the change of motion. Match the belt and rim velocities at their contact.','state-force']],
    'Compare the amount of film delivered by one revolution early and late in the roll.',
    'Set the instantaneous rim speed rω equal to the unchanged belt speed.',
    'The required speed is v/r. Halving the working radius doubles the required angular speed. A fixed-rate drive falls behind as the roll empties.',
    {source:physics+'10-3-relating-angular-and-translational-quantities',purpose:'model',assumptions:'Flexible film moves without slip at the instant of contact. Ignore stretch and dynamics of the tensioner.'}), ()=>one(
    'A winding drum gains radius as film builds up. Its angular speed is held constant. Which sensor record best tests whether the outer film still moves with the drum without slipping?',
    'Compare film speed with the current outer radius times angular speed.',
    [['Compare film speed with the original bare-drum radius times angular speed.','Each new layer changes where the film touches the rotating surface. The original radius describes only the first layer.','radius'],
     ['Compare motor current with the first winding trial at the same speed.','Motor current can respond to load torque and losses. It gives no direct comparison of the two surface velocities.','torque'],
     ['Compare total film length with the number of turns times the final circumference.','The circumference changes through the run. Using the last circumference for every turn can suggest false slip.','integration']],
    'Choose two measurements at the same instant on opposite sides of the film contact.',
    'Without slip, the film speed must equal the tangential speed of the drum’s current outer surface.',
    'Compare the measured film speed with ωr using the radius at that instant. A changing radius gives a changing surface speed even though the angular speed is fixed.',
    {purpose:'model',assumptions:'A taut, inextensible film contacts a circular outer surface. The drive rotates about a stationary axle. Measure angular speed in rad/s.'}))
})


const rotation=book(physics+'10-7-newtons-second-law-for-rotation',axis+' Include only the stated torques. The rotation axis is stationary in the floor frame.',{
  diagnostic:diagnosticPair(({b})=>one(
    `A removable mass moves from radius r to ${b?3:2}r on the same rotor. Treat it as a point. How does its contribution to rotational inertia change?`,
    `It grows by a factor of ${b?9:4}.`,
    [[`It grows by a factor of ${b?3:2}.`,'Radius appears once in a force moment and twice in mass moment of inertia.','distance-power'],
     ['It stays constant.','A farther mass needs more tangential acceleration to follow the same angular acceleration.','radius'],
     ['It decreases.','Hold a mass near your elbow and then at arm’s length. Compare the effort needed for the same angular change.','inversion']],
    'Consider the tangential acceleration needed at the new radius and the moment arm of that tangential force.',
    'For one point mass, I = mr².',
    `The radius factor ${b?3:2} enters twice. The inertia contribution grows by ${b?9:4} while the mass itself stays fixed.`,
    {source:physics+'10-4-moment-of-inertia-and-rotational-kinetic-energy'}),({b})=>one(
    `A balance mass moves inward from 100 mm to ${b?40:50} mm on a rotor. Treat it as a point. How does its contribution to rotational inertia change?`,
    b?'It falls to 16% of the original.':'It falls to 25% of the original.',
    [[b?'It falls to 40% of the original.':'It falls to 50% of the original.','That is the radius ratio. The mass also needs less tangential force at the new radius for the same angular acceleration.','distance-power'],
     ['It stays constant.','The mass is unchanged, but the distance to the axle affects its contribution to inertia.','radius'],
     [b?'It rises to 625% of the original.':'It rises to 400% of the original.','That increase would fit a move out toward the rim. Check the new distance from the axle.','inversion']],
    'Compare the two radii in the same units. The question asks about the small mass alone.',
    'Divide its new mr² by its original mr². The common mass cancels.',
    `The new radius is ${b?'40/100 = 0.40':'50/100 = 0.50'} of its old value. Squaring gives ${b?'0.16, or 16%':'0.25, or 25%'} of the original contribution.`,
    {source:physics+'10-4-moment-of-inertia-and-rotational-kinetic-energy'})),
  concept:twoApplications(({b})=>one(
    `A motor holds a flywheel at ${b?600:900} rpm while the bearing exerts a resisting torque. What does steady speed imply about motor torque?`,
    'It balances the bearing torque in magnitude.',
    [['It must be zero.','Zero angular acceleration requires zero net torque. The bearing is still exerting a torque.','net-force'],
     ['It exceeds the bearing torque by the flywheel inertia.','Inertia has different units from torque. An excess torque would change angular speed.','dimension'],
     ['It must act in the same direction as bearing resistance.','Torques in the same sense add and change the rotor’s speed.','sign']],
    'Draw the motor and bearing as separate torque arrows on the same shaft.',
    'At constant angular velocity, Στ = Iα = 0.',
    'The drive replaces the torque lost to the bearing. It supplies nonzero mechanical power even though rotational kinetic energy stays constant.'), ()=>one(
    'A rotor still spins counterclockwise when its drive is disconnected. Its only remaining torque comes from a resisting brake. What signs describe the rotor before it stops?',
    'Positive angular velocity and negative angular acceleration.',
    [['Both positive.','An acceleration in the direction of rotation would increase the speed.','sign'],
     ['Both negative.','A negative torque can slow a positive rotation before any reversal.','velocity-acceleration'],
     ['Positive angular velocity and zero acceleration.','The brake applies a nonzero net torque. A steady rate would require another balancing torque.','net-torque']],
    'Name the sense of the present rotation and that of the brake separately.',
    'Angular acceleration shares the sign of the net torque because inertia is positive.',
    'Counterclockwise rotation gives positive ω. A resisting torque is clockwise and therefore gives negative α. The speed falls until the rotor stops.')),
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const inertia=pick(.06,.08,.12), coast=pick(5,4,3), run=pick(18,12,9)
    const drive=inertia*(coast+run)
    return calc(
      `A mixer rotor has inertia ${inertia} kg·m². The log records two tests at the same positive speed. Bearing drag is unchanged. Find the motor torque with the drive switched on.`,
      'N·m',drive,[
        [inertia*run,'This is the accelerating torque left over after friction. The motor also supplies the bearing loss.','net-torque'],
        [inertia*(run-coast),'The coasting acceleration is negative. Subtract its signed contribution when solving for motor torque.','sign'],
        [inertia*coast,'The coast test gives the torque required to hold speed against friction. The powered run accelerates as well.','resistance']],
      'Without drive, angular acceleration reveals the bearing torque.',
      'Write one torque balance for each run. Subtract the coast balance from the powered balance.',
      `The drag torque is −${fmt(inertia*coast)} N·m. Supplying ${fmt(inertia*run)} N·m of net torque therefore takes ${fmt(drive)} N·m from the motor.`,
      {label:'Motor torque',figure:table(['Drive','Angular acceleration (rad/s²)'],[['Off',-coast],['On',run]],'Signed acceleration of the same mixer rotor.')})
  }),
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
      b?`Increasing motor torque from ${inputs[0][1]} to ${inputs[2][1]} N·m raises the shaft acceleration from 10 to 30 rad/s². The resisting torque stays constant. Find the shaft inertia.`:
        'A motor accelerates a rotor against constant drag. Use the torque measurements to determine the rotor inertia.',
      'kg·m²',I,[
        [I+drag/10,'Dividing one torque by its acceleration includes friction. Use a change between two readings.','intercept'],
        [1/I,'Divide the change in torque by the change in angular acceleration. Check that the result has units of kg·m².','inversion']],
      'Constant resistance adds the same amount to each drive reading.',
      'Subtract the first motor torque from the last and divide by the change in angular acceleration.',
      `Motor torque follows Iα + τfriction. Its slope is (${inputs[2][1]} − ${inputs[0][1]})/20 = ${I} kg·m². The remaining ${drag} N·m is resistance.`,
      {label:'Inertia',min:0,purpose:'interpretation',figure:b?undefined:plot('Angular acceleration (rad/s²)','Torque (N·m)',inputs,'Motor response above constant drag.')})
  },
  mixed:twoApplications(({b})=>many(
    `${b?'A drive needs a shorter spin-up.':'A drive must reach a higher speed in less time.'} Keep the load torque and both endpoint speeds fixed. Which changes could shorten the ramp?`,
    ['Increase available drive torque.','Move adjustable balance masses closer to the axle.'],
    [['Move the same masses outward.','Increasing inertia lowers angular acceleration at a given net torque.','radius'],
     ['Run the same torque for longer.','That extends the ramp and changes the final speed.','objective']],
    'A shorter ramp requires larger angular acceleration for the same change in speed.',
    'Compare net torque divided by inertia before and after each change.',
    'Extra drive torque raises the numerator of α = Στ/I. Moving mass inward reduces the denominator. Both shorten the commanded speed change when the motor can hold its torque.'), ()=>many(
    'A motor must follow the same positive angular acceleration command after a redesign. Which independent changes increase the required drive torque?',
    ['Move two balance masses outward by equal distances.','Raise the resisting torque at the shaft.'],
    [['Lighten the rim while leaving the axle unchanged.','Removing mass far from the axis reduces the inertia term.','inertia'],
     ['Change the initial speed while keeping inertia, acceleration and resistance fixed.','With constant resistance, the torque balance has no independent speed term.','velocity-acceleration']],
    'Separate the torque spent overcoming the load from the torque producing acceleration.',
    'Motor torque equals Iα plus the magnitude of the resisting torque.',
    'Moving masses outward raises I. Increasing resistance adds directly to the required drive torque. Both demand more torque to maintain the same acceleration.',
    {assumptions:axis+' Positive rotation throughout. Constant prescribed acceleration, rigid rotor and speed-independent resisting torque.'})),
  exam:({b,pick})=>{
    const i=laterRecord(pick,'every')
    if(i>=3){
      const torque=i===3?-2.4:1.8
      const [alphaA,alphaB]=i===3?(b?[-20,-80]:[-24,-72]):(b?[18,36]:[75,15])
      const ia=torque/alphaA,ib=torque/alphaB
      const [larger,smaller]=ia>ib?['A','B']:['B','A']
      const factor=fmt(Math.max(ia,ib)/Math.min(ia,ib))
      return one(
        'Identical net torques act on two spindles. Use their measured responses to compare inertia.',
        `${larger} has ${factor} times the inertia of ${smaller}.`,
        [[`${smaller} has ${factor} times the inertia of ${larger}.`,'Compare the sizes of the accelerations. The same net torque changes angular velocity less rapidly on a rotor with greater inertia.','inversion'],
         ['Their inertias are equal.','At equal inertia, equal net torques would give equal angular accelerations. Read the accelerations in both rows.','net-force']],
        'Both entries are net torques about the shaft. Their signs specify the direction of angular acceleration.',
        'Divide each net torque by its own signed angular acceleration. Both inertias must be positive.',
        `The inertias are ${fmt(ia)} kg·m² for A and ${fmt(ib)} kg·m² for B. Spindle ${larger} has ${factor} times the inertia of ${smaller}. Its angular acceleration has the smaller magnitude.`,
        {purpose:'interpretation',figure:table(['Rotor','Net torque (N·m)','α (rad/s²)'],[['A',torque,alphaA],['B',torque,alphaB]],'Two independent drive trials.')})
    }
    const ratio=b?3:2, M=[1.2,1.8,2.4][i], a=[30,60,90][i]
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
  diagnostic:twoApplications(({b})=>one(
    `A printer is parked with its motors idle. A tap makes the carriage ring at ${b?40:32} cycles per second. What does that reading describe in the undamped model?`,
    'A natural frequency of the carriage and support',
    [['The command frequency of the idle motor','A single tap starts the free response. No periodic command is present.','forcing'],
     ['The damping ratio','Damping ratio is dimensionless and controls decay. The reading counts cycles per second.','dimension'],
     ['The travel speed of the carriage','A speed needs a length per time. These measurements count cycles.','dimension']],
    'The tap ends before the cycles are counted.',
    'Mass and stiffness select the frequency of free oscillation.',
    `The carriage rings freely at ${b?40:32} Hz in this model. An ongoing periodic drive would introduce a separate forcing frequency.`), ({pick})=>{
    const n=pick(4,5,8), T=1/n
    return one(
      `A tapped carriage completes ${n} full cycles in one second. What is the time between successive positive displacement peaks?`,
      `${T} s`,
      [[`${T/2} s`,'This interval takes the carriage from a positive peak to a negative one. The next positive peak takes a full cycle.','half-period'],
       [`${n} s`,'A higher cycle count in one second means less time per cycle. Taking the reciprocal converts hertz to seconds.','reciprocal'],
       [`${2*T} s`,'There is one positive displacement peak in every cycle. This interval skips an entire crest.','cycle-count']],
      'Count a full cycle from a crest to the next crest.',
      'Divide one second by the number of complete cycles in that second.',
      `At ${n} Hz, T = 1/f = 1/${n} s = ${T} s. The negative trough occurs halfway between positive crests.`)
  }),
  concept:twoApplications(({b})=>one(
    `The ${b?'extruder':'toolhead'} mass doubles while its mounting stiffness stays fixed. How does the undamped natural frequency change?`,
    'Divide by √2.',
    [['Divide by 2.','Mass enters the squared frequency. Apply the square root after taking the mass ratio.','root'],
     ['Multiply by √2.','The same restoring force must accelerate more mass. Expect a slower oscillation.','inversion'],
     ['No change because the spring is the same.','The spring sets force per displacement. Mass controls the acceleration produced by that force.','mass']],
    'Imagine displacing each carriage by the same amount. The force on the heavier one is unchanged at release.',
    'Use fₙ = √(k/m)/(2π). Only m changes.',
    'Doubling mass halves k/m. Taking the square root gives f₂/f₁ = 1/√2 ≈ 0.707.'), ()=>one(
    'A flexure is redesigned with four times its former stiffness. Its moving mass stays fixed. What happens to the free-oscillation period?',
    'It halves.',
    [['It falls to one quarter.','The stiffness ratio enters the frequency through a square root.','root'],
     ['It doubles.','A stiffer support makes each cycle faster. The period is time per cycle.','frequency-period'],
     ['It stays fixed.','At the same displacement the new spring supplies a greater restoring acceleration.','stiffness']],
    'Compare how rapidly the mass returns toward equilibrium after equal displacements.',
    'Period is proportional to √(m/k).',
    'Four times the stiffness gives twice the natural frequency. Twice as many cycles fit into each second, so one cycle takes half as long.')),
  apply:({pick})=>{
    const m=pick(.4,.5,.25), k=pick(16000,12500,9000)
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
  transfer:twoApplications(({pick})=>{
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
  }, ({pick})=>{
    const mm=pick(3,5,2), a=pick(30,80,45), w=Math.sqrt(1000*a/mm)
    return calc(
      `A speaker diaphragm is held ${mm} mm away from equilibrium, then released. At release its acceleration toward equilibrium is ${a} m/s². Find the small-motion frequency in hertz.`,
      'Hz',w/(2*Math.PI),[
        [w,'That value is angular frequency. Each complete cycle uses 2π radians.','angular-frequency'],
        [w/(Math.sqrt(1000)*2*Math.PI),'The acceleration reading uses meters. Express the displacement in meters too.','prefix'],
        [w*w/(2*Math.PI),'Acceleration divided by displacement has units of inverse seconds squared. Recover a frequency before converting to cycles.','root']],
      'At release the support is stretched. The restoring force divided by moving mass sets the acceleration.',
      'The magnitude ratio |a|/|x| equals k/m. Its square root is the angular frequency.',
      `The acceleration per meter of displacement is ${fmt(w*w)} s⁻². Its square root is ${fmt(w)} rad/s. Dividing by 2π gives ${fmt(w/(2*Math.PI))} Hz. The inward acceleration has the restoring sign.`,
      {label:'Frequency',min:0})
  }),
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
    const m=pick(.2,.4,.5), k1=pick(6000,9000,12500), k2=b?2*k1:k1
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
  mixed:twoApplications(({b})=>one(
    `A carriage and its support both change during a redesign. The mass and stiffness are each multiplied by ${b?'1.5':'2'}. What happens to the free-oscillation period?`,
    'It stays the same.',
    [['It gets longer because mass increased.','Account for the increase in restoring force at the same displacement.','mass'],
     ['It gets shorter because stiffness increased.','The new mount also has more mass to accelerate.','stiffness']],
    'Compare m/k before and after the redesign.',
    'The period is 2π√(m/k).',
    'The common factor cancels between mass and stiffness. The free period stays fixed even though static flexibility changes.'), ()=>one(
    'A payload change triples the moving mass. Which mounting change restores the original free-oscillation period?',
    'Triple the stiffness.',
    [['Reduce stiffness to one third.','More mass already lengthens the period. A softer support would lengthen it further.','inversion'],
     ['Multiply stiffness by nine.','The period depends on the ratio before the square root. Match the two changes inside that ratio.','root'],
     ['Keep stiffness unchanged and halve the release distance.','The small-motion period of a linear oscillator is independent of release amplitude.','amplitude']],
    'Identify the ratio that sets the time scale.',
    'A fixed period requires constant m/k.',
    'Tripling both m and k leaves the ratio unchanged. Reducing the initial displacement changes the amplitude while the period stays set by that ratio.')),
  exam:({b,pick})=>{
    const i=laterRecord(pick,'every')
    const f=[30,45,60,b?36:28,b?50:48][i]
    const target=i===3?(b?48:56):i===4?(b?40:60):(b?f*2/3:f/2)
    const ratio=(f/target)**2
    return one(
      'A replacement tool is fitted without changing the mount stiffness. Use the frequency record to infer the ratio of new to original effective mass.',
      `${fmt(ratio)} times`,
      [[`${fmt(f/target)} times`,'This is the inverse frequency ratio. Mass enters beneath the square root.','root'],
       [`${fmt(1/ratio)} times`,target>f?'The replacement oscillates faster at the same stiffness. Is that consistent with an increase in effective mass?':'The slower response under unchanged stiffness is consistent with greater effective mass.','inversion']],
      'Compare the measured free frequencies. The same stiffness and factor 2π appear in both.',
      'At fixed stiffness, m₂/m₁ = (f₁/f₂)².',
      `The new assembly rings ${target>f?'faster':'more slowly'}. Its inferred effective mass is (${f}/${target})² = ${fmt(ratio)} times the old mass.`,
      {purpose:'interpretation',figure:table(['Tool','Free frequency (Hz)'],[['Original',f],['Replacement',target]],'Measurements in the same mode.')})
  },
})


const chapter='https://web.eng.fiu.edu/LEVY/images/EML4220/Mechanical%20Vibration%20CH%20'
const harmonic=chapter+'3%20Harmonically%20excited%20systems.pdf'
const decay=book(chapter+'2%20Free%20vibration%20of%20SDOF%20System%20%281%29.pdf','One linear mode with viscous damping and damping ratio ζ. Free traces have no continuing drive. Forced response refers to displacement under a harmonic force of fixed amplitude after transients have decayed.',{
  diagnostic:twoApplications(({b})=>one(
    `The drive is switched off after a ${b?'step move':'short tap'}. Successive peaks shrink while their spacing stays almost constant. Which measurement describes the decay most directly?`,
    'The ratio of successive peaks on the same side of equilibrium',
    [['The distance in time between successive peaks alone','Peak spacing measures a period. Check the peak heights to measure decay.','frequency-decay'],
     ['The largest recorded displacement alone','The initial amplitude depends on the tap. A decay estimate needs at least two readings.','initial-condition'],
     ['The drive’s previous command rate','A former command does not determine how fast vibration energy leaks from the unpowered system.','forcing']],
    'Compare the height of the first crest with the one a full cycle later.',
    'For viscous underdamped motion, same-side peak magnitudes form a geometric sequence.',
    'A consistent peak ratio describes how much amplitude survives each cycle. Peak spacing measures the period of the damped oscillation.'), ()=>one(
    'A carriage starts away from equilibrium and is released from rest. Its free response crosses equilibrium repeatedly at a fixed amplitude. Which damping ratio fits the ideal trace?',
    'ζ = 0',
    [['0 < ζ < 1','This range permits repeated crossings, but each successive peak would be smaller.','decay'],
     ['ζ = 1','Critical damping returns this release toward equilibrium without overshoot.','critical'],
     ['ζ > 1','An overdamped release from rest approaches equilibrium without repeated crossings.','overdamped']],
    'Repeated crossings rule out two regimes. Inspect the peak heights to distinguish the others.',
    'Positive viscous damping removes mechanical energy whenever the carriage moves.',
    'A constant free amplitude requires the oscillator to recover the same energy every cycle. With no continuing drive, the ideal viscous damping ratio is zero.')),
  concept:twoApplications(({b})=>one(
    `A force-driven stage has damping ratio ${b?'0.25':'0.15'}. On a slow frequency sweep, does the displacement peak occur at exactly the undamped natural frequency?`,
    'No. The peak is slightly below the undamped natural frequency.',
    [['Yes. The two frequencies are always identical.','For a viscously damped force-driven system the maximum displacement shifts with damping.','resonance'],
     ['It occurs exactly at the damped free frequency.','After a tap the drive is absent. The forced-response peak describes a different experiment.','frequency-decay'],
     ['There is no displacement peak at this damping.','The peak disappears for ζ ≥ 1/√2 in this force-driven displacement model. Compare with the given ratio.','model-scope']],
    'Distinguish the peak during an ongoing drive from a ring-down after the drive stops.',
    'For ζ below 1/√2, the force-driven displacement peak occurs at fₙ√(1−2ζ²).',
    'Viscous damping shifts the force-driven displacement peak below fₙ. The free oscillation instead uses fₙ√(1−ζ²). Different response quantities can peak elsewhere.',
    {source:harmonic}), ()=>one(
    'Two mounts have equal undamped frequency. After a tap, A has ζ = 0.20 and B has ζ = 0.60. Which has the greater interval between positive crests?',
    'B has a longer interval.',
    [['A has a longer interval.','Lower damping leaves the oscillation rate closer to the higher undamped rate.','inversion'],
     ['The intervals match.','Equal undamped frequencies still allow different free frequencies when the damping ratios differ.','frequency-decay'],
     ['B cannot oscillate.','A damping ratio of 0.60 remains below the critical value of one.','critical-damping']],
    'Both ratios are below one, so both mounts ring after release.',
    'The free angular frequency is ωₙ√(1 − ζ²). A longer period belongs to a smaller frequency.',
    'B rings at 0.80 times the undamped frequency. A rings at about 0.98 times that frequency. The slower cycles of B have wider crest spacing.')),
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
  debug:twoApplications(({pick})=>{
    const n=pick(3,4,2), ratio=2**n
    return calc(
      `The first positive crest is ${ratio} mm above equilibrium. Positive crest ${n+1} is 1 mm above it. A log reports ln(${ratio}) as the logarithmic decrement per cycle. Correct it.`,
      '',Math.log(2),[
        [Math.log(ratio),'The log ratio covers the entire record. Divide it by the number of complete cycles.','interval-count'],
        [Math.log(ratio)/(n+1),'There is one fewer complete interval than recorded crests.','interval-count'],
        [2,'That is the amplitude ratio between crests. The decrement is its natural logarithm.','logarithm']],
      'Count complete cycles from the first crest to the last one named.',
      `The per-cycle decrement is ln(Afirst/Alast) divided by ${n}.`,
      `The peaks are ${n} cycles apart. The decrement is ln(${ratio})/${n} ≈ 0.693. Each cycle leaves half the previous peak amplitude.`,
      {purpose:'interpretation',label:'Logarithmic decrement',min:0})
  }, ({pick})=>{
    const first=pick(9,12,16), last=pick(1,3,4), periods=pick(2,3,4)
    const ratio=Math.pow(last/first,1/periods)
    return calc(
      `An accelerometer record has a first positive peak of ${first} m/s² and a positive peak ${periods} full cycles later of ${last} m/s². The report calls the full ratio the per-cycle ratio. What fraction remains after one cycle?`,
      '',ratio,[
        [last/first,'The two readings span several cycles. A fixed fraction applies once per cycle.','interval-count'],
        [1-ratio,'This is the fraction lost in one cycle. The question asks for the fraction retained.','reference']],
      'Repeated decay by the same factor is a product of equal factors.',
      `If r is the retained fraction, r raised to the power ${periods} equals ${last}/${first}.`,
      `Taking the ${periods===2?'square':periods===3?'cube':'fourth'} root gives r ≈ ${fmt(ratio)}. Multiplying the original peak by this factor ${periods} times recovers ${last} m/s².`,
      {purpose:'interpretation',label:'Cycle ratio',min:0,max:1,assumptions:'One underdamped mode in free motion with viscous damping. Use positive acceleration peaks above the equilibrium reading.'})
  }),
  exit:({pick})=>{
    const z=pick(.1,.2,.25), F=pick(8,12,9), k=pick(20,30,12)
    const x=F/(2*z*k)
    return calc(
      `A force of amplitude ${F} N drives a mount of stiffness ${k} kN/m exactly at its undamped natural frequency. With ζ = ${z}, find the steady displacement amplitude.`,
      'mm',x,[
        [F/k,'That is static displacement. At this drive rate the dynamic magnification is 1/(2ζ).','resonance'],
        [2*x,'The viscous term at frequency ratio one contains 2ζ. Keep the factor of two.','coefficient']],
      'Use the forced displacement response. At frequency ratio one, the elastic and inertial terms cancel.',
      'The remaining magnification is 1/(2ζ). Multiply it by F₀/k.',
      `The static displacement is ${fmt(F/k)} mm. At ω = ωₙ the amplitude becomes ${fmt(F/k)}/(2 × ${z}) = ${fmt(x)} mm. A frequency sweep would locate the true displacement peak.`,
      {label:'Amplitude',min:0,source:harmonic})
  },
  transfer:twoApplications(({pick})=>{
    const v=pick(100,120,150), pitch=pick(2,3,2.5)
    const first=pick(.32,.25,.36), last=pick(.04,.09,.16), cycles=pick(3,2,3)
    const {delay,residual,initial}=splitStep(v,pitch,first,last,cycles)
    const ms=1000*delay
    return vector(
      `A printer leaves fading ridges after a corner. Use the test print to split the next corner command into two positive steps that cancel this vibration. Find the shortest delay and the fraction of the command to send first.`,
      [['Delay','ms',ms,{min:0}],['First fraction','',initial,{min:0,max:1}]],[
        [[2*ms,initial],'That interval brings the free swing back to the same phase. The two steps must excite opposite phases.','step-phase'],
        [[ms,.5],'The two steps would be equal with no decay. Compare the first swing remaining at the delay with the response to the second step.','step-decay'],
        [[ms,1-initial],'That is the smaller, delayed fraction. The first swing loses amplitude before the second step arrives.','step-order'],
        [[ms,1/(1+last/first)],'That uses the decay over the entire print record. Count the half cycles between the measured crests.','step-interval']],
      'One crest spacing represents a full damped period. How much does the amplitude fall in half a period?',
      `There are ${2*cycles} half cycles between the measured crests. If a is the fraction left after one half cycle and u is sent first, cancellation requires au = 1 − u.`,
      `One period is ${pitch}/${v} s. The first opposite phase occurs ${fmt(ms)} ms after the first step. The fraction left is a = (${last}/${first})^(1/${2*cycles}) ≈ ${fmt(residual)}. Set au = 1 − u to get u = 1/(1 + a) ≈ ${fmt(initial)}. Send the remaining ${fmt(1-initial)} after the delay.`,
      {revision:2,seconds:150,
        assumptions:'One linear, viscously damped mode rings freely. Crest height above the mean is proportional to the amplitude. Travel speed is constant. The steps add to the original command and excite the same mode in proportion to their size.',
        figure:apparatus('ripple',[['Speed (mm/s)',v],['Crest spacing (mm)',pitch],['First crest height (mm)',first],['Complete cycles between readings',cycles],['Last crest height (mm)',last]],'A surface profile measured along the print path after a corner.')})
  }, ({pick})=>{
    const stat=pick(.4,.6,.45), peak=pick(2,1.5,1.25), z=stat/(2*peak)
    return calc(
      `A lens mount deflects ${stat} mm under a constant test force. A sinusoid with that same force amplitude drives it at its undamped natural frequency. The steady displacement swings from −${peak} to +${peak} mm. Estimate the damping ratio.`,
      '',z,[
        [2*z,'This is the static-to-dynamic displacement ratio. At this particular drive frequency that ratio equals twice the damping ratio.','factor-two'],
        [z/2,'The stated extremes are a full swing apart. Dynamic amplitude runs from the center to one extreme.','range-amplitude'],
        [1/(2*z),'This is the displacement gain. Larger gain at this frequency corresponds to smaller damping.','inversion']],
      'Use the static deflection as the displacement scale for that same force amplitude.',
      'At the undamped natural frequency, dynamic amplitude divided by static deflection is 1/(2ζ).',
      `The dynamic amplitude is ${peak} mm. Dividing ${stat} mm by twice that value gives ζ = ${fmt(z)}. This uses the known drive frequency. The largest response on a sweep may occur at a different frequency.`,
      {label:'Damping ratio',min:0,source:harmonic})
  }),
  test1:({b,pick})=>{
    const m=pick(.5,.25,1), w=b?160:100,z=pick(.1,.24,.15)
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
  mixed:twoApplications(({b})=>match(
    `A ${b?'belt carriage':'lens stage'} has a lightly damped mode. Match each test result to its frequency definition.`,
    [['Calculated from k/m with damping set to zero','Undamped natural frequency'],['Reciprocal of crest spacing in time after a tap','Damped free frequency'],['Largest sustained displacement on a force sweep','Displacement peak frequency']],
    'After a tap, damping still acts even though the drive has stopped. The k/m calculation removes damping.',
    'Identify which measurement requires a continuing periodic force.',
    'The free trace and driven sweep have different formulas. Compare √(1−ζ²) with √(1−2ζ²).',
    'The undamped value sets a reference. Free oscillations ring below it, while the lightly damped force-driven displacement response peaks lower still.',
    {source:harmonic}), ()=>match(
    'Three carriages are released from a positive displacement at zero speed. Match each ideal damping ratio to its free response.',
    [['ζ = 0','Repeats at fixed amplitude'],['ζ = 0.25','Crosses equilibrium with shrinking peaks'],['ζ = 1','Returns without crossing at critical damping']],
    [[0,1,'Both oscillations cross equilibrium. Compare the peak heights one cycle apart. With positive damping the carriage loses mechanical energy each cycle.','decay']],
    'Separate zero damping, positive damping below one and critical damping.',
    'At ζ = 1 the ideal response from rest approaches equilibrium on its original side.',
    'With no damping, stored energy cycles without loss. At 0.25 some energy leaves each cycle. Critical damping removes the repeated crossings for this release condition.')),
  exam:({pick})=>{
    const a=pick(.05,.08,.1), b=pick(.1,.12,.25)
    return calc(
      `Two mounts have the same undamped natural frequency. A has ζ = ${a} and B has ζ = ${b}. Starting from equal envelope amplitudes, find the ratio of their times tB/tA to reach 10% of the initial amplitude.`,
      '',a/b,[
        [b/a,'The larger decay rate reaches the same fraction sooner. Put the time for B in the numerator.','inversion'],
        [1,'The undamped frequency is shared. The envelope rate also depends on the damping ratio.','frequency-decay']],
      'The free-displacement envelope decays as exp(−ζωₙt).',
      'At the same remaining fraction, ζωₙt is shared. The time ratio is ζA/ζB.',
      `B’s exponential decay constant is ${fmt(b/a)} times that of A because both have the same undamped frequency. For a shared threshold, the times are inversely proportional to those constants. Thus tB/tA = ${a}/${b} ≈ ${fmt(a/b)}.`,
      {label:'Time ratio',min:0})
  }
})

export default withChecks({'07-01':spin,'07-02':rotation,'07-03':natural,'07-04':decay} satisfies Chapter,checks,variations,reviews,followups)
