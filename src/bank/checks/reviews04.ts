import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '04-01-concept':({b})=>one(
    'A vertical latch pivots at a pin. A finger pushes horizontally to the right at a point '+(b?'below':'above')+' the pin. Counterclockwise is positive. What sign does the finger’s moment have?',
    b?'Positive for any nonzero rightward push.':'Negative for any nonzero rightward push.',[
      ['Zero, because the push has no vertical component.','A horizontal force can turn a latch. Its arm is the vertical separation between its line of action and the pin.','arm'],
      ['The force reading is needed to determine the sign.','Increasing a rightward push increases the moment magnitude. The turning sense stays the same.','magnitude'],
      [b?'Negative for any nonzero rightward push.':'Positive for any nonzero rightward push.','Imagine the latch free to move. Trace the point moving right and identify its rotation around the pin.','sign']],
    'Draw the horizontal line through the point where the finger presses.',
    'About the pin, the horizontal force contributes −yFₓ when y is positive upward.',
    b?'The point lies below the pin, so y is negative. The rightward push gives a positive counterclockwise moment.':'The point lies above the pin, so y is positive. The rightward push gives a negative clockwise moment.',
    {assumptions:'Planar motion. The finger applies a single nonzero force. Evaluate that force alone about the pin.'}),
  '04-02-debug':({b})=>{
    const W=b?320:240,row=b?2:0,delta=b?-30:20,side=b?'left':'right'
    const rows=[1,2,3].map((x,i)=>[x,W*(4-x)/4+(i===row&&b?delta:0),W*x/4+(i===row&&!b?delta:0)])
    return one(
      'A trolley weighing '+W+' N stops at three positions along a rail of span 4 m. The log gives positions from the left support and the upward reactions at both ends. Which correction restores equilibrium at all three stations?',
      'At '+(row+1)+' m, '+(b?'raise':'reduce')+' the '+side+' reading by '+Math.abs(delta)+' N.',[
        ['No correction. The support sum may vary as the trolley moves.','The trolley weight stays fixed. The two upward readings must add to the same total at every station.','equilibrium'],
        ['At 2 m, reduce each reading by 10 N.','The centered trolley puts equal shares on both ends. Their recorded sum at that station already balances the weight.','symmetry'],
        ['Interchange the left and right columns.','As the trolley approaches the right support its reaction grows. Exchanging columns reverses that trend and leaves any error in the total untouched.','reverse'],
        ['At '+(row+1)+' m, '+(b?'raise the right':'reduce the left')+' reading by '+Math.abs(delta)+' N.','That restores the force sum. Take moments about an end to check which reading is wrong.','load-center']],
      'Add the left and right readings in each row to locate the suspect station.',
      'Take moments about the left support. Right reaction times span must equal trolley weight times position.',
      'At '+(row+1)+' m the readings add to '+(W+delta)+' N. Moment balance requires '+W*(row+1)/4+' N on the right, leaving '+W*(3-row)/4+' N on the left. '+(b?'Raise':'Reduce')+' the '+side+' reading by '+Math.abs(delta)+' N.',
      {figure:table(['Position (m)','Left (N)','Right (N)'],rows,'Three stationary trolley positions.'),assumptions:'Point load, negligible rail weight, pin at the left end and roller on level ground at the right.'})
  },
  '04-03-concept':({b})=>one(
    'A straight link rises to the right from pin A to pin B. It carries '+(b?'tension':'compression')+' and no intermediate load. On the isolated link, which way does pin A push or pull?',
    b?'Down and left, along the link.':'Up and right, along the link.',
    [[b?'Up and right, toward B.':'Down and left, away from B.','The two end forces pull apart in tension and push together in compression. Apply that test to the link itself.','tension'],
     ['Up and left, perpendicular to the link.','An oblique force at A would leave a moment about B. The two pin forces must lie on their common line.','line-of-action'],
     ['No force acts at A.','A single nonzero end force would leave the link unbalanced. Both pin reactions are needed.','equilibrium']],
    'Isolate the bar and mark the direction from A toward B.',
    'Decide whether the force at A must point toward the other pin or away from it.',
    b?'The tension forces point away from each other. At the lower left pin the force on the link points down and left.':'The compression forces point toward each other. At A the pin presses the link up and right toward B.'),
  '04-03-debug':({b})=>one(
    'Each of two truss cuts exposes three unknown axial forces. On cut I the two unwanted lines meet at H, off the wanted line. On cut II they are distinct and '+(b?'vertical':'horizontal')+', with a diagonal target. Which pair of balances isolates the targets?',
    'I, moments about H. II, '+(b?'horizontal':'vertical')+' forces.',
    [['I, moments on the wanted line. II, moments where the two parallel lines meet.','The first choice eliminates the very force sought. Distinct parallel lines have no finite intersection for the second choice.','line-of-action'],
     ['For both cuts, take moments where the wanted line crosses just one unwanted line.','That eliminates the target and leaves the second unwanted force. Choose a balance that eliminates both unwanted forces.','equilibrium'],
     ['I, moments about H. II, '+(b?'vertical':'horizontal')+' forces.','The first choice works. The second equation retains both unknown parallel forces.','axis']],
    'For each cut, choose an equation in which both unwanted coefficients vanish.',
    'A moment eliminates lines through its center. A force projection eliminates lines perpendicular to its axis.',
    'For I the wanted line misses H, so only its moment remains unknown about H. For II the parallel lines contribute nothing to the '+(b?'horizontal':'vertical')+' balance. The diagonal has a nonzero component there.',
    {assumptions:'Planar pin-jointed trusses, cut through straight two-force members. All applied loads and reactions on each retained part are known. Neglect member weight.'}),
  '04-03-exit':({b})=>{
    const load=b?360:280,k=b?2:1,F=load*k/(k+1)
    return one(
      'Three elastic truss bars meet at one loaded pin. One runs vertically upward. Two run up to opposite sides at 45° to vertical. All far ends are fixed. The inclined bars each have axial stiffness k and the vertical bar has stiffness '+(b?'2k':'k')+'. A downward force of '+load+' N acts at the pin. Which argument gives the vertical bar tension?',
      'Use compatible pin motion and stiffness. The vertical bar carries '+F+' N.',[
        ['Add an overall force balance to the pin balances. It supplies the missing equation.','Summing joint balances cannot give an independent force law. The pin has three unknown member forces and only two in-plane balances.','balance'],
        ['Use the three yield stresses to divide the load.','Yield stresses limit elastic behavior. The compatible extensions and elastic stiffnesses determine the forces before yield.','strength'],
        ['Treat all three bars as vertical. The vertical bar carries '+fmt(load*k/(k+2))+' N.','An inclined member stretches by only a projection of the vertical motion. Its force also needs projecting back onto the vertical.','projection']],
      'Symmetry leaves the pin with a small downward displacement δ.',
      'An inclined bar extends by δ cos 45°. Multiply its stiffness by that extension and project the resulting tension vertically.',
      'The two inclined bars supply 2kδ cos²45° = kδ upward. The vertical bar supplies '+(b?'2kδ':'kδ')+'. Together they balance '+load+' N, so the vertical bar carries '+k+'/'+(k+1)+' of it, or '+F+' N.',
      {assumptions:'Planar symmetric truss, frictionless pin, initially unstressed straight bars, small displacements and linear elasticity. Ignore gravity on the bars.'})
  },
  '04-03-mixed':({b})=>one(
    'A triangular frame has three noncollinear pins, three bars and three roller reactions. The equation count balances. The roller reaction lines are '+(b?'all vertical':'distinct and concurrent at a point O')+'. What prevents a unique planar solution for arbitrary loads?',
    b?'There is no horizontal restraint.':'The reactions cannot resist a net applied moment about O.',
    [['Nothing. Six unknowns and six joint equations guarantee uniqueness.','Matching counts leave open whether the reactions can resist every rigid-body motion.','determinacy'],
     ['The elastic moduli of the bars are unknown.','Changing material stiffness cannot supply a missing direction or moment of external restraint.','model-scope'],
     ['The bars do not have specified equal areas.','Section areas affect stresses. No area choice changes the support lines of action.','mass-geometry']],
    'Isolate the entire triangle so the bar forces disappear.',
    b?'Project all three reactions onto a horizontal line.':'Take moments of all three reactions about their intersection.',
    b?'All three support forces are vertical. None can oppose a horizontal resultant, even with the correct equation count.':'Every support line passes through O. All reaction moments there vanish, leaving an applied couple without a balancing reaction.',
    {assumptions:'Planar pin joints. Each roller supplies one reaction along the specified line. Treat the rollers as guided supports with bilateral normal reactions. No friction or other supports.'}),
  '04-04-apply':({b})=>{
    const mass=b?50:40,load=b?156.96:105.948
    const normal=mass*9.81,mu=load/normal
    return calc(
      'A horizontal load cell reads '+load+' N as a '+mass+' kg sliding shoe first slips on a level test bed. Find the static friction coefficient.',
      '',mu,[
        [load,'The load cell gives a force in newtons. A coefficient compares two forces, so its units cancel.','dimension'],
        [normal/load,'The limiting tangential force is μ times the normal reaction. Put the tangential reading in the numerator.','inversion']],
      'Find the normal load on the shoe from its mass.',
      'At the threshold μₛ = F/N. Here N = mg because the pull is horizontal.',
      'The normal load is '+fmt(normal)+' N. The ratio '+load+'/'+fmt(normal)+' gives μₛ = '+fmt(mu)+'.',
      {label:'Static friction coefficient',min:0,assumptions:'Pull horizontally at the contact plane, increasing slowly from rest. No tipping or other horizontal contacts. Use g = 9.81 m/s² and the dry Coulomb model.'})
  },
  '04-04-debug':({b})=>{
    const W=b?600:400,F=b?144:90,h=b?.50:.40
    const x=F*h/W
    return calc(
      'A crate weighing '+W+' N stands on a 1.0 m base. A horizontal push of '+F+' N acts to the right at '+h+' m above the floor. The crate remains at rest. How far to the right of the base center does the floor’s normal resultant act?',
      'm',x,[
        [0,'A normal force at the center gives no counteracting moment there. The horizontal push acts above the floor.','moment'],
        [F/W,'This uses a one-meter arm. Measure the perpendicular distance from the floor to the line of the horizontal push.','pivot']],
      'Take moments about the center of the base at floor level.',
      'Friction acts along the floor. The weight acts through the center, so W times the shift must balance the push moment.',
      'The normal force equals '+W+' N. Balancing moments gives x = '+F+' × '+h+'/'+W+' = '+fmt(x)+' m. This is inside the 0.50 m half-base, and friction can balance the push.',
      {label:'Normal reaction offset',min:0,assumptions:'Rigid planar crate, weight acting vertically through the center of the base, dry level floor, static friction coefficient 0.5. No other supports. The contact can transmit compression only.'})
  },
} satisfies Checks
