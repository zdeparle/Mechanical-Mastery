import figures from '../figures/mechanisms/06'
import {discrete} from '../discrete'
import type {Week} from '../types'

export default {
  figures,
  id:'06', title:'Compound and planetary trains',
  question:'A planetary carrier turns slowly even while the sun runs fast. Which shaft supplies power and which shaft absorbs it?',
  goals:['Combine signed stage ratios and distinguish a compound shaft from a simple idler.','Use carrier-relative velocities to solve a planetary train with one or two prescribed inputs.','Reconcile steady external torques with signed power at every port.'],
  needs:['Pitch velocity of a gear mesh','Angular velocities measured about parallel axes','Torque, power and efficiency'],
  workshop:'08-01',
  onPaper: {
    after:"Label external torques on the gearset",
    title:"Follow power through a driven ring and a lossy carrier",
    ask:"An unlocked planetary transmission has 24 sun teeth and 96 internal ring teeth. The sun runs at +120 rad/s with +6 N·m applied to it. A speed-controlled machine holds the ring at −20 rad/s. A separate housing drag applies 1 N·m against the carrier’s motion. A load at the carrier absorbs the remaining output. Assume steady speeds, ideal meshes and no other losses. Derive the ring torque and the useful load torque, then account for every watt. Use torques applied to the train and one positive sense.",
    steps:[
      {text:"The tooth constraint fixes the carrier speed. Since it is positive, the drag contributes −1 N·m at that port.",
        math:"\\omega_C=\\frac{24(120)+96(-20)}{24+96}=8\\ \\mathrm{rad/s}"},
      {text:"Apply the ideal torque ratio to the gearset itself. Its carrier torque includes both the useful load and the housing drag.",
        math:"T_R=6(96/24)=24\\ \\mathrm{N\\,m},\\qquad T_C=-6-24=-30\\ \\mathrm{N\\,m}"},
      {text:"The load applies −29 N·m to the carrier. The ring machine applies positive torque at negative speed, so it absorbs 480 W. The load absorbs 232 W and the housing dissipates 8 W.",
        math:"P_{\\rm sum}=720-480-232-8=0\\ \\mathrm W"},
      {text:"The carrier load receives only about 32.2% of the sun input. Most of the remaining power goes through the other shaft, even though the meshes are ideal."},
    ],
    verify:"Subtract the carrier speed from both gear speeds. The relative power sum is 6(112) + 24(−28) = 0 W. Omitting the drag from the absolute power ledger would leave an unexplained 8 W.",
  },
  sections:[
    {title:'Reduce a fixed-axis train one mesh at a time',steps:[
        {text:'Use one positive rotation direction viewed from the same end of all parallel shafts. External meshes reverse direction. An internal ring and its mating pinion rotate in the same sense when their axes are fixed. Both laws follow from the common velocity at the pitch point.',math:String.raw`\frac{\omega_{\rm driven}}{\omega_{\rm driver}}=\begin{cases}-z_{\rm driver}/z_{\rm driven}&\text{external}\\+z_{\rm driver}/z_{\rm driven}&\text{internal}\end{cases}`},
        {text:'A single idler gear appears once as driven and once as driver. Its tooth count cancels in the overall ratio, although it changes direction, geometry and bearing loads. A compound shaft holds two gears with the same angular velocity but usually different tooth counts.'},
        {text:'For a two-port drive at steady speed, multiply stage efficiencies along the power path. With known input power, the delivered torque magnitude follows from output power divided by output angular speed magnitude. A change of efficiency alone leaves the ideal tooth-count speed ratio unchanged.'},
      ]},
    {title:'Freeze the carrier mathematically',steps:[
        {text:'A simple planetary set has a sun S, internal ring R and one or more identical planets mounted on carrier C. For a standard unshifted common-module set with concentric sun and ring, equal center distances imply zᵣ = zₛ + 2zₚ. This condition checks radial fit. Multiple planets also require compatible spacing and tooth phasing.'},
        {text:'The planet axes move with the carrier. In coordinates turning with the carrier those axes are fixed. Subtract the carrier angular velocity from every gear angular velocity before applying the ordinary mesh rules.',math:String.raw`\frac{\omega_P-\omega_C}{\omega_S-\omega_C}=-\frac{z_S}{z_P},\qquad \frac{\omega_R-\omega_C}{\omega_P-\omega_C}=+\frac{z_P}{z_R}`},
        {text:'Eliminate planet spin and write the relation without dividing by a speed that could be zero. This form also covers all members turning together. Two independent speeds normally determine the third.',math:String.raw`z_S(\omega_S-\omega_C)+z_R(\omega_R-\omega_C)=0`},
        {text:'A fixed ring sets its absolute speed to zero. Its speed in the carrier frame is generally nonzero. Locking two coaxial members together instead forces the entire set into a common rotation.'},
      ]},
    {title:'Label external torques on the gearset',steps:[
        {text:'For an ideal steady gearset with negligible inertia changes, external moments about the common axis sum to zero. Power supplied by a port equals the external torque on the train times that port’s signed speed. For a lossless model their sum also vanishes.',math:String.raw`T_S+T_R+T_C=0,\qquad T_S\omega_S+T_R\omega_R+T_C\omega_C=0`},
        {text:'Subtract ωC times the torque balance from the power balance. Then TS(ωS − ωC) + TR(ωR − ωC) = 0. Compare this with the speed equation above. When the sun and ring speeds differ, the coefficients of the two relative speeds must be proportional to zS and zR. Recover the carrier torque by equilibrium. The signs refer to applied torques on the train.',math:String.raw`T_S:T_R:T_C=z_S:z_R:-(z_S+z_R)`},
        {text:'An ideal stationary ring transmits a reaction torque at zero power. A moving ring carrying torque becomes a power port. For three moving ports with losses, a single multiplier on the sun power cannot generally determine every output. Specify a loss model and the actual power paths.'},
      ]},
    {title:'Do equal speeds prove a planetary train is locked?',steps:[
      {text:'An ideal planetary set has 24 sun teeth and 80 ring teeth. All three ports turn at 16 rad/s. A proposed steady set of external torques on sun, ring and carrier is (9, 4, −13) N·m. Both the sum of torques and the sum of powers vanish. Are those checks independent here?'},
      {text:'At equal speeds the power sum is just 16 times the torque sum in SI units. For an unlocked, frictionless set with negligible inertial effects, test a second possible small motion. The gear constraint permits the following virtual rotations even if the measured motion is different.',
        math:'13\\,\\delta\\theta_C=3\\,\\delta\\theta_S+10\\,\\delta\\theta_R,\\qquad (\\delta\\theta_S,\\delta\\theta_R,\\delta\\theta_C)=(13,0,3)\\epsilon'},
      {text:'Internal ideal contact forces do no net virtual work. The proposed torques give 78ε joules on that motion, so they cannot balance. Requiring zero work instead gives 13Tₛ − 39 = 0, hence (3, 10, −13) N·m.'},
      {text:'A physical sun-to-ring lock removes the relative motion. It could apply −6 N·m to the sun and +6 N·m to the ring internally, making the original external readings possible.'}
    ]},
  ],
  worked:[
    {title:'Insert a compound reduction',prompt:'A 20-tooth gear turning steadily at +1500 rpm drives a 60-tooth gear. On the same intermediate shaft a 16-tooth pinion drives an 80-tooth output gear. Both meshes are external. Input torque is 4 N·m. Use stage efficiencies 0.96 and 0.95. Find the output speed, delivered torque magnitude and power loss.',
      steps:[
        {text:'Intermediate speed is −1500(20/60) = −500 rpm. The second mesh reverses again, giving +100 rpm at the output.'},
        {text:'The total speed reduction factor is 15. Efficiency along the path is 0.96(0.95) = 0.912. Delivered torque magnitude is 4(15)(0.912) = 54.72 N·m.'},
        {text:'Input power is 628.3 W and delivered power about 573.0 W. The remaining 55.3 W represents losses at this operating point.'},
      ],check:'The intermediate gears share a shaft speed. Canceling their tooth counts as though they were a single idler would give a different ratio.'},
    {title:'Find the stationary ring reaction',prompt:'An ideal simple planetary gear has sun 20 teeth, ring 60 teeth and a fixed ring. A motor applies +5 N·m to the sun turning steadily at +1200 rpm. Determine carrier speed and the torques applied to the gearset by the load and ring restraint.',
      steps:[
        {text:'The carrier speed is 20(1200)/(20 + 60) = +300 rpm.'},
        {text:'Power balance gives the carrier load torque on the train as −20 N·m. The motor input of 5 N·m is smaller because the sun turns four times as fast.'},
        {text:'Torque equilibrium requires the ring restraint to apply +15 N·m to the train. The train applies the opposite torque to its mount.'},
      ],check:'The ring supports three times the sun motor torque while supplying no power at zero speed.'},
    {
      title:"A planet that orbits without turning in the room",
      prompt:"A simple planetary train has a 24-tooth sun and a 60-tooth internal ring, with one standard planet of the same module. All axes are parallel and positive rotation is the same viewed from one end. The sun runs at +1400 rpm. An inspection camera fixed in the room must see a painted line on the planet face keep its orientation as the center orbits. Find the required carrier and ring speeds. Does the planet bearing on the carrier then have zero relative speed?",
      steps:[
        {text:"A painted line fixed in the room direction requires zero absolute planet spin. The planet center is still free to orbit. The common center distance sets its tooth count.",math:"Z_p=(60-24)/2=18,\\qquad n_p=0"},
        {text:"Subtract carrier speed C in rpm at the external mesh. The planet then spins at −C relative to the carrier. The opposite signs in this frame give the first speed equation.",math:"24(1400-C)=-18(0-C)\\qquad\\Rightarrow\\qquad C=800\\ \\mathrm{rpm}"},
        {text:"The internal mesh keeps the same relative sense. Solve for ring speed R. The ring runs forward, slower than the carrier.",math:"60(R-800)=18(0-800)\\qquad\\Rightarrow\\qquad R=560\\ \\mathrm{rpm}"},
        {text:"The planet rotates at −800 rpm relative to a pin fixed in the carrier. The camera condition leaves the bearing in motion."},
      ],
      check:"A body with zero absolute spin translates instantaneously. Both planet pitch points must share the velocity of the planet center. After removing the common radius and rpm conversion factors, the speeds are 24(1400) = (24 + 18)(800) = 60(560).",
    },
  ],
  practice:[
    {kind:'number',label:'Output speed',unit:'rpm',value:600,abs:0.2,slips:[
        {value:-600,feedback:'Two external meshes reverse the rotation twice.'},
      ],prompt:'Three external gears on separate fixed axes have 24, 37 and 60 teeth in sequence. The 24-tooth gear turns at +1500 rpm. Find signed output speed.',hint:'Multiply the two signed mesh ratios. The same middle gear participates in both.',
      solution:[
        {text:'The speed ratio is (−24/37)(−37/60) = +24/60.'},
        {text:'The output turns at +600 rpm.'},
      ],check:'Changing the idler tooth count would affect the center layout even though it cancels from this ratio.'},
    discrete({kind:'number',label:'Planet tooth count',unit:'teeth',value:24,abs:0.001,slips:[
        {value:48,feedback:'The ring-to-sun tooth difference spans two planet pitch radii on each side of the common center.'},
      ],prompt:'A simple standard planetary set uses an 18-tooth sun and a 66-tooth ring with one common module. Find the tooth count of each identical planet from radial geometry alone.',hint:'Match the distance from the sun center to the planet center using both pitch meshes.',
      solution:[
        {text:'The sun and planet pitch radii add to the difference of the ring and planet radii.'},
        {text:'Thus 2zₚ = 66 − 18 = 48. Each planet has 24 teeth.'},
      ],check:'This calculation establishes a radial fit. It leaves clearance and multiple-planet spacing to be checked.'},{count:['tooth','teeth']}),
    {kind:'choice',correct:2,options:[
        {text:'The ring absorbs all the power lost by the sun.',feedback:'Ring speed is zero, so its mechanical power is zero regardless of its torque.'},
        {text:'The mounting requires no strength check.',feedback:'A zero-speed mount can still transmit a substantial reaction torque.'},
        {text:'The support carries torque at zero power.',feedback:'The rigid housing has no angular displacement through which that torque can do work.'},
      ],prompt:'An ideal planetary gearset has a stationary ring with a measured nonzero reaction torque. What does this mean for the ring support?',hint:'Multiply the torque on the train by the signed angular velocity in the fixed laboratory frame.',
      solution:[
        {text:'The support moment is an essential term in the external torque balance.'},
        {text:'Its power contribution is the reaction torque multiplied by zero speed.'},
      ],check:'If the ring were driven at a nonzero speed it could instead supply or absorb power.'},
    {kind:'number',label:'Sun speed',unit:'rpm',value:-900,abs:0.2,slips:[
        {value:900,feedback:'The external sun-to-planet mesh reverses direction while the internal mesh preserves direction.'},
      ],prompt:'A simple planetary has a 30-tooth sun and a 90-tooth ring. The carrier is held motionless while the ring rotates at +300 rpm. Find the signed sun speed.',hint:'With a stationary carrier the planet centers are fixed. There is one external and one internal mesh.',
      solution:[
        {text:'Set carrier speed to zero in the weighted relation.'},
        {text:'The sun speed is −90(300)/30 = −900 rpm.'},
      ],check:'The sun turns faster in magnitude because it has the smaller pitch radius.'},
  ],
  assignment:{title:'Audit a three-port transmission',brief:'An ideal simple planetary gearset has a 24-tooth sun, a 72-tooth ring and one representative planet. Assume concentric shafts, standard unshifted gears and a common module. The sun turns at +1800 rpm and the ring at −200 rpm. The applied sun torque is +8 N·m. The turn rates are steady. Ignore losses and assume ideal bearings supply no additional moment about the common axis.',
    deliverables:['Find the planet tooth count, carrier speed and planet spin in both the carrier and laboratory frames.','Compute all three signed torques on the train and signed powers. Identify the supplying and absorbing ports.','Keep the same sun speed and torque but hold the ring stationary. Repeat the carrier speed and power calculation and explain the change in housing demand.'],
    review:[
        {text:'The planet has 24 teeth. The weighted speed gives carrier +300 rpm. Relative to the carrier the planet spins at −1500 rpm, giving −1200 rpm in the laboratory frame.'},
        {text:'Applied torques are +8, +24 and −32 N·m for sun, ring and carrier. They sum to zero. Powers are about +1508, −503 and −1005 W. Both ring and carrier absorb part of the sun input.'},
        {text:'With the ring stationary the carrier turns at +450 rpm. Its −32 N·m load absorbs all 1508 W in this idealization. The ring still requires +24 N·m applied to the train.'},
        {text:'The housing now provides the reaction instead of a moving output device. A stationary mount can carry that moment without acting as an energy sink in the rigid model.'},
      ]},
  readings:[
    {title:'Carnegie Mellon, mechanisms, ordinary gear trains',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt7.html',lookFor:'Distinguish a compound shaft speed equality from two separate mesh ratios.'},
    {title:'Ohio University ME 301, kinematics and dynamics of machines',url:'https://people.ohio.edu/williams/html/PDF/NotesBook3011.pdf',lookFor:'Follow the carrier-relative method for an epicyclic train and convert back to absolute speeds.'},
    {title:'MIT 2.72, belt and friction drives',url:'https://ocw.mit.edu/courses/2-72-elements-of-mechanical-design-spring-2009/resources/mit2_72s09_lec12/',lookFor:'Locate the restrictions behind ideal rolling speed relations at contacting pitch surfaces.'},
  ],
} satisfies Week
