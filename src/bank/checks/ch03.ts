import {apparatus,calc,fbd,fmt,table} from '../author'
import type {Checks} from './attach'

export default {
  '03-01-apply':({b})=>{
    const dx=b?5/13:-12/13,dy=b?-12/13:5/13
    const direction=b?'right':'left',height=b?'below':'above'
    const normal=54-26*dy
    return fbd(
      `A puck weighing 54 N glides on a smooth horizontal air table. A light cord pulls its projecting eye toward a guide ${b?'5 cm to the right and 12 cm below':'12 cm to the left and 5 cm above'} the eye. Cord tension is 26 N. The puck stays level on the table. Construct the force diagram for the puck with one arrow per force.`,
      'puck',[
        ['Weight',0,-1,'Which interaction pulls the puck toward Earth?'],
        ['Table reaction',0,1,'What keeps the puck from accelerating vertically?'],
        ['Cord tension',dx,dy,'Which interaction acts along the segment leading to the guide?']],[
        [['Sliding friction',-Math.sign(dx),0],'The air table exerts only a normal reaction in this model. An extra tangential force would require a specified source of drag.','support'],
        [['Pull on cord',-dx,-dy],'The puck pulls on the cord in that direction. For the isolated puck, follow the cord from the eye toward the guide.','boundary'],
        [['Vertical component of tension',0,Math.sign(dy)],'The inclined tension already includes its vertical component. A second arrow for that component counts it twice.','projection']],
      'List the objects that interact with the puck. Include the Earth and the supporting air film.',
      'Use a single inclined arrow pointing from the eye toward the cord guide. A smooth table supplies no horizontal drag.',
      `The weight points down, the table reaction points up and the tension points ${direction} and ${height} the horizontal. The cord’s vertical component is ${fmt(26*dy)} N, so the table supplies ${fmt(normal)} N. The remaining horizontal force accelerates the puck to the ${direction}.`,
      {assumptions:'Use a particle model at this instant, with right and up positive. The cord clears the table edge. The air film supports the puck without friction. Ignore all drag.'})
  },
  '03-02-apply':({b})=>{
    const m=b?9:7,v0=b?5:-4,v1=b?-6:2,dt=b?3.5:2.5
    const impulse=m*(v1-v0)
    return calc(
      `A test fixture of mass ${m} kg reverses on a straight track. The encoder records ${v0} m/s initially and ${v1} m/s after ${dt} s. The net drive force is constant. What signed horizontal force acts on the fixture?`,
      'N',impulse/dt,[
        [m*v1/dt,'This force would produce the final velocity from rest. The fixture enters the interval in motion.','initial-condition'],
        [impulse,'That is the signed momentum change in N·s. The requested force acts over the measured interval.','dimension']],
      'Subtract the signed readings even though the fixture reverses.',
      'Compute the change in momentum and divide it by the duration.',
      `The velocity changes by ${v1} − (${v0}) = ${v1-v0} m/s. The momentum change is ${impulse} N·s. Over ${dt} s this requires a net force of ${fmt(impulse/dt)} N, pointing ${b?'left':'right'}.`,
      {label:'Net force'})
  },
  '03-02-exit':({b})=>{
    const m=b?6:4,east=b?30:12,drift=b?2:0.5,goal=b?13:5
    const required=m*goal,north=Math.sqrt(required**2-east**2),thrust=north+m*drift
    return calc(
      `With its drives off, a ${m} kg platform on an air bearing accelerates south at ${drift} m/s². An east thruster now supplies ${east} N. How much north thrust will give an acceleration of magnitude ${goal} m/s² with a northward component?`,
      'N',thrust,[
        [required,'That is the magnitude of the net force. The east drive supplies one component. How much of the net force points north, and what is opposing the north thruster?','component'],
        [north,'That is the net northward component. The southward force you measured with the drives off still acts.','initial-condition'],
        [required-east+m*drift,'That difference treats east and north as collinear. Draw the net force as the hypotenuse and the east force as one leg.','vector-sum'],
        [required+m*drift,'Only the part of the required acceleration along the north axis comes from net north force. The east drive is already contributing.','axis']],
      'First use the unpowered test to find the persistent southward force.',
      'Resolve the required net force into east and north components. The north thruster must also overcome the original southward force.',
      `The unpowered test gives ${m*drift} N south. The target resultant is ${m} × ${goal} = ${required} N. Its north component is √(${required}² − ${east}²) = ${north} N. The motor must supply ${north} + ${m*drift} = ${thrust} N north.`,
      {figure:apparatus('platform',[['Platform mass (kg)',m],['South drift (m/s²)',drift],['East thrust (N)',east],['Target magnitude (m/s²)',goal]],
        'Top view. The unpowered platform accelerates south. The powered test adds an east thrust and an unknown north thrust through the mass center.'),
        label:'North thrust',min:0,assumptions:'The horizontal disturbance measured in the unpowered test stays constant. The drives act through the mass center. The platform stays level and does not rotate. Use an inertial floor frame.'})
  },
  '03-03-apply':({b})=>{
    const peak=b?670:420,mm=b?24:18,stroke=mm/1000
    return calc(
      `A flexure starts unloaded. An actuator bends it slowly through ${mm} mm, increasing the applied force linearly with displacement from zero to ${peak} N. How much energy does the flexure store?`,
      'J',peak*stroke/2,[
        [peak*stroke,'That rectangle assumes the actuator applies its final load from the very start. The force rises throughout the bend.','integration'],
        [peak/stroke,'Force divided by displacement measures spring rate. Energy requires the area beneath the force record.','operation']],
      'Picture the force versus displacement record and mark the initial load.',
      'For a linear ramp from zero the mean force is half the peak. Use displacement in meters.',
      `The displacement is ${stroke} m. A straight ramp has mean force ${peak/2} N, giving ${peak/2} × ${stroke} = ${fmt(peak*stroke/2)} J of work. The elastic flexure stores that energy.`,
      {label:'Elastic energy',min:0,assumptions:'The force acts along the imposed displacement. The flexure remains elastic. Neglect losses, gravity and kinetic energy changes.'})
  },
} satisfies Checks

export const followups:Checks={
  '03-04-apply':({b})=>{
    const start=b?-8.8:6, a=b?35:-45, c=b?-32:35
    const first=start+a*.4, end=first+c*.5
    return calc(
      `A linear motor acts on a shuttle arriving with signed momentum ${start} kg·m/s. The controller records two consecutive force commands. Find the shuttle’s signed momentum at the end of the run.`,
      'kg·m/s',end,[
        [-end,'The size fits the log. Check the final direction after adding both signed areas to the arriving momentum.','final-sense'],
        [Math.sign(end)*Math.abs(first),'The sign fits. The size is the one reached before the last command. Include the area under both force intervals.','last-pulse'],
        [-Math.sign(end)*Math.abs(first),'This is the first interval’s endpoint. The second force can reverse the motion. Account for its full duration.','pulse-record']],
      'Think of the record as a pair of rectangles on a force versus time plot.',
      'Each force multiplied by its duration gives a signed change of momentum. Start from the incoming value.',
      `The first command adds ${fmt(a*.4)} N·s and leaves ${fmt(first)} kg·m/s. The second adds ${fmt(c*.5)} N·s and leaves ${fmt(end)} kg·m/s. The shuttle ends up traveling ${end<0?'left':'right'}.`,
      {label:'Final momentum',assumptions:'Right is positive. Each listed force is the constant net force along the straight guide for its full interval.',
        figure:table(['Command','Force (N)','Duration (s)'],[['I',a,.4],['II',c,.5]],'The motor switches directly from I to II.')})
  }
}
