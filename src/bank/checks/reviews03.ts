import {calc,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '03-01-concept':({b})=>{
    const end=b?'upper':'lower',other=b?'lower':'upper',dir=b?'up':'down',reverse=b?'down':'up'
    return one(
      'A small connector joins a vertical hoist cable above it to a second cable below it. Both are taut. Which force on the connector comes from the '+end+' cable?',
      'The '+end+' cable pulling '+dir+' on the connector.',[
        ['The '+other+' cable pulling '+reverse+' on the connector.','This force belongs to the other cable. A taut cable pulls the connector toward its own free span.','direction'],
        ['The connector pulling '+reverse+' on the '+end+' cable.','That is the partner force acting on the cable. Keep the connector as the receiver of the force.','action-reaction'],
        ['The load pulling down on the lower cable.','The load contacts a cable at its far end. It does not touch the connector.','boundary']],
      'Isolate the connector and trace the named cable away from it.',
      'The cable carries tension and pulls along its own axis.',
      'Starting at the connector, the '+end+' cable runs '+dir+'. Its tension therefore pulls '+dir+' on the connector. The connector pulls the other way on that cable.',
      {assumptions:'The cables are flexible and vertical. The load hangs from the free end of the lower cable.'})
  },
  '03-01-mixed':({b})=>{
    const part=b?'crosshead':'carriage',mate=b?'carriage':'crosshead'
    return one(
      'A crosshead is bolted to a carriage. Two opposed drive cables attach directly to the '+part+', which also contacts the guide. The '+mate+' carries a sensor and clears the guide. Which single part can show both cable pulls and the guide reaction on its own force diagram?',
      'Isolate the '+part+'.',[
        ['Isolate the '+mate+'.','A bolt transmits the resultant to this part. Neither drive cable nor the guide acts directly on it.','contact'],
        ['Isolate the guide.','The guide feels the sliding contact. It has no direct cable attachments.','boundary'],
        ['Isolate one drive cable.','A single cable has endpoint pulls. The other cable and the guide contact are elsewhere.','boundary']],
      'List the two participants at each cable attachment and at the guide contact.',
      'Look for the same moving part in all three interactions.',
      'Both cables terminate on the '+part+' and its sliding face touches the guide. Isolating it exposes all three forces as well as the force from the bolted connection.',
      {assumptions:'The contact surfaces and cable attachments are exactly those described. The guide and the two cables are separate parts.'})
  },
  '03-02-concept':({b})=>{
    const dir=b?'left':'right',other=b?'right':'left'
    return one(
      'A trolley moves '+dir+' at fixed speed, then brakes smoothly while still moving '+dir+'. Its mass is unknown. What is the net horizontal force during the first phase, then its direction during braking?',
      'Zero, then '+other+'ward.',[
        ['Unknown without the mass in the first phase, then '+other+'ward.','The first acceleration is zero. Multiplying by any finite mass gives the same force sum.','equilibrium'],
        ['Zero in both phases.','The second phase has a decreasing speed. The velocity must change, so its force sum cannot vanish throughout braking.','equilibrium'],
        ['Zero, then '+dir+'ward.','A force along the direction of motion increases the speed. Braking calls for a change of velocity the opposite way.','velocity-force']],
      'Treat the constant-speed and slowing intervals separately.',
      'On a straight track a velocity that shrinks in magnitude changes in the direction opposite to motion.',
      'During the cruise, acceleration and net force vanish. While moving '+dir+' and slowing, the trolley accelerates '+other+', so the net force points '+other+' too.',
      {assumptions:'Straight horizontal track and a fixed floor frame. The mass stays positive and constant.'})
  },
  '03-03-concept':({b})=>{
    const distance=b?3:2,F=b?70:80,dir=b?'rises':'descends',W=distance*F*(b?1:-1)
    return one(
      'A stage '+dir+' '+distance+' m at steady speed. A sample rides on it without slipping. The stage pushes upward on the sample with '+F+' N. What work does that contact force do on the sample?',
      W+' J',[
        ['No work, since a support force is normal to the stage.','The support face moves vertically. Compare the force with the motion of the contact point.','moving-support'],
        [-W+' J','An upward force contributes positive work during upward motion and negative work during downward motion.','sign'],
        ['No work, since the speed stays constant.','The total work vanishes. The support and gravity can still do work of opposite signs.','net-work']],
      'Trace the vertical movement of a point on the sample’s bottom face.',
      'Multiply the upward force by the signed upward displacement of that point.',
      'The sample moves '+(b?'with':'against')+' the contact force. The contact work is '+F+' × '+(b?'':'(−')+distance+(b?'':')')+' = '+W+' J. Gravity supplies the opposite work.',
      {assumptions:'The sample translates vertically without rotation. Only gravity and the support act. Work on the sample is positive when force and motion agree.'})
  },
  '03-03-debug':({b})=>{
    const rows=b?[['Copper',60,3],['Silver',120,1],['Steel',20,6]]:[['Copper',90,2],['Silver',30,6],['Steel',70,4]]
    return one(
      'Three drive profiles recharge a test flywheel. A log labels all three stored-energy gains as equal. Which finding follows from the measured shaft powers and durations?',
      b?'Copper adds the most.':'Steel adds the most.',[
        ['The equal-gain label is accurate.','Two entries do supply equal energy. Compute the product in the third row as well.','integration'],
        [b?'Silver adds the most.':'Copper adds the most.','A high power can act for a very short time. Multiply by the number of seconds it lasts.','work-power'],
        [b?'Steel adds the most.':'Silver adds the most.','The longest command runs at the lowest power. Check the energy delivered over its full duration.','work-power']],
      'A watt is one joule per second.',
      'Find the energy added in each row from the rectangle under its power trace.',
      'The energy gains for Copper, Silver and Steel are '+(b?'180, 120 and 120':'180, 180 and 280')+' J respectively. '+(b?'Copper':'Steel')+' contributes the largest gain.',
      {figure:table(['Profile','Shaft power (W)','Duration (s)'],rows,'Three separate charging tests.'),assumptions:'Power is constant within each test. All reported shaft work goes into the flywheel. Neglect losses.'})
  },
  '03-03-exit':({b})=>{
    const m=b?24:32,v=b?6:3,u=b?2:7
    const work=m*(u*u-v*v)/2
    return calc(
      'A pallet of mass '+m+' kg passes two floor-mounted gates at '+v+' m/s and then '+u+' m/s. What signed net work is done on the pallet between the gates?',
      'J',work,[
        [m*u*u/2,'That is the final kinetic energy. The first gate also records a moving pallet. Subtract its entry energy.','initial-condition'],
        [-work,'Use final energy minus initial energy. A speed decrease calls for negative net work.','energy']],
      'Find the kinetic energy at each gate in the same reference frame.',
      'Net work equals the change in kinetic energy including the nonzero entry value.',
      'The pallet enters with '+m*v*v/2+' J and leaves with '+m*u*u/2+' J. The change is '+work+' J, which is the signed sum of all work on it.',
      {label:'Net work',assumptions:'Constant mass and pure translation in the fixed floor frame. Ignore pulley and wheel rotation. Include all forces in the net work.'})
  },
  '03-03-mixed':({b})=>{
    const rows=b?[['U',-125,1],['V',-90,3],['W',90,5]]:[['U',160,1],['V',-105,4],['W',105,3]]
    return one(
      'A motor runs three constant-power commands. Positive readings add energy to a flywheel. Which command changes the stored energy by the greatest magnitude, and in which direction?',
      b?'W adds 450 J.':'V removes 420 J.',[
        ['U has the largest transfer because its power is greatest in magnitude.','Check the duration of U. A large instantaneous rate can still transfer a small amount.','rate'],
        ['V and W tie because their power magnitudes match.','Equal rates give equal energy only when they last equally long. Compare the listed durations.','duration'],
        [b?'W removes 450 J.':'V adds 420 J.','Keep the sign of each command when you multiply watts by seconds. Compare the magnitudes of all three results.','sign']],
      'Compute the signed energy change for each command before comparing sizes.',
      'A negative transfer reduces stored energy. Its magnitude still counts in the comparison.',
      'The signed changes for U, V and W are '+(b?'−125, −270 and +450':'+160, −420 and +315')+' J. Command '+(b?'W':'V')+' has the largest magnitude and '+(b?'increases':'decreases')+' the stored energy.',
      {figure:table(['Command','Power (W)','Duration (s)'],rows,'Signed shaft power at the flywheel.'),assumptions:'The flywheel starts with enough energy to supply the recorded returns. No other transfer changes its stored energy.'})
  },
  '03-04-apply':({b})=>{
    const mass=b?5:4,v=b?-3:5,J=b?21:-30,trim=b?-4:7,p=mass*v+J+trim
    return one(
      'A capture sled of mass '+mass+' kg arrives at '+v+' m/s. A spring applies an impulse of '+J+' N·s. A damper then applies '+trim+' N·s. Which final momentum should be entered in the log?',
      p+' kg·m/s',[
        ['Zero, since the damper stops the rebound.','For a full stop the two impulses must add up to the negative of the initial momentum. Check the actual sum.','net-force'],
        [-p+' kg·m/s','The second pulse reduces the rebound. Check whether its magnitude is large enough to reverse it again.','sign'],
        [mass*v+J+' kg·m/s','That is the momentum immediately after the spring pulse. Add the damper impulse before reporting the final state.','initial-condition']],
      'Form the incoming momentum from the signed velocity and the mass.',
      'Each impulse adds directly to momentum. Keep the signs of both pulses.',
      'The initial momentum is '+mass*v+' kg·m/s. The spring leaves '+(mass*v+J)+' kg·m/s. The damper brings this to '+p+' kg·m/s, so the sled still moves '+(p>0?'right.':'left.'),
      {assumptions:'Take right as positive. The sled stays on a horizontal track. The listed impulses are the only net horizontal impulses.'})
  },
  '03-04-debug':({b})=>{
    const m=b?3:2,M=b?9:6,v=b?-8:12,u=v/4
    return one(
      'A glider of mass '+m+' kg moves at '+v+' m/s into a stationary '+M+' kg glider. They lock together. Which prediction for the pair is consistent with this contact?',
      'They move at '+u+' m/s with less kinetic energy.',[
        ['They move at '+v/2+' m/s with the original kinetic energy.','This speed would keep kinetic energy unchanged, but check the final momentum. The latch can absorb mechanical energy.','energy-momentum'],
        ['They stay at rest because the heavier glider began at rest.','The heavier vehicle receives an impulse through the latch. Rest for both would erase the initial nonzero momentum.','mass'],
        ['They move at '+v+' m/s because the moving glider sets the speed.','The final moving mass includes both gliders. Balance the momentum of the whole pair.','boundary']],
      'Draw a boundary around both gliders. The latch forces are internal.',
      'Divide the initial momentum by the combined mass, then compare the two kinetic energies.',
      'The pair carries '+m*v+' kg·m/s. Sharing it over '+(m+M)+' kg gives '+u+' m/s. Kinetic energy falls from '+m*v*v/2+' J to '+(m+M)*u*u/2+' J during capture.',
      {assumptions:'One-dimensional central collision. There is no external horizontal impulse. Positive velocity points right.'})
  },
  '03-04-mixed':({b})=>{
    const m=b?4:2,M=b?12:8,v=b?9:8,u=-v*m/M
    return one(
      'On a straight track, a test puck of mass '+m+' kg moves at +'+v+' m/s toward a second puck of mass '+M+' kg moving at '+u+' m/s. Their bumpers store and return all the kinetic energy of approach. Which signed velocities, lighter first, are possible once they separate?',
      '−'+v+' and +'+(-u)+' m/s',[
        ['Both velocities remain zero.','Zero total momentum can occur during maximum compression and again during recoil. After separation, the recovered kinetic energy must appear in motion.','momentum-energy'],
        ['−'+(-u)+' and +'+v+' m/s','Equal and opposite momenta require the lighter body to move faster. Swapping the speeds reverses this relation.','mass-ratio'],
        ['+'+v+' and '+u+' m/s','These readings still describe the two bodies approaching. They must be moving apart after a head-on rebound.','boundary']],
      'Calculate the total momentum and translational kinetic energy before contact.',
      'Opposite momenta need not imply rest. Test a reversal of both velocities against the two conserved totals.',
      'The initial momenta are +'+m*v+' and −'+m*v+' kg·m/s. Reversing both signs preserves their zero sum and the kinetic energy of '+(m*v*v+M*u*u)/2+' J. The lighter puck leaves at −'+v+' m/s and the heavier puck at +'+(-u)+' m/s.',
      {assumptions:'One-dimensional, perfectly elastic impact between test pucks. Positive is rightward, and the lighter puck starts to the left. Neglect external impulse and rotation.'})
  },
} satisfies Checks
