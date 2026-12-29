import {calc,fmt,one} from '../author'
import type {Checks} from './attach'

export default {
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
