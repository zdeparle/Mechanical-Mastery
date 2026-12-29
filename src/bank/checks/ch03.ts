import {calc,fbd,fmt} from '../author'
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
    const mass=b?8:3,x=b?60:24,y=b?32:45,resultant=Math.hypot(x,y)
    return calc(
      `A platform of mass ${mass} kg floats on an air bearing. Two thrusters act in the horizontal plane, one east at ${x} N and one north at ${y} N. No other horizontal forces act. Find the magnitude of its acceleration.`,
      'm/s²',resultant/mass,[
        [(x+y)/mass,'Adding the magnitudes assumes parallel thrust. The platform has perpendicular acceleration components.','vector-sum'],
        [x/mass,'That is the acceleration toward the east. Include the northward component in the magnitude.','axis']],
      'Treat east and north as independent perpendicular axes.',
      'Combine the thrusts by the Pythagorean theorem, then divide by platform mass.',
      `The resultant is √(${x}² + ${y}²) = ${resultant} N. Dividing by ${mass} kg gives ${fmt(resultant/mass)} m/s². It exceeds either individual acceleration component.`,
      {label:'Acceleration magnitude',min:0,assumptions:'Rigid platform translating without rotation. Vertical reactions balance the weight. Treat the laboratory as inertial.'})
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
