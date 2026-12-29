import {calc,fmt,table} from '../author'
import type {Checks} from './attach'

export default {
  '05-01-exit':({b})=>{
    const n=b?8:5,d=b?14:12,total=b?138:85
    const area=Math.PI*(d/2)**2,per=total*1000/n,stress=per/area
    return calc(
      `A lifting frame hangs from ${n} identical round rods. A load equalizer distributes a total tensile force of ${total} kN evenly among them. Each solid rod has a diameter of ${d} mm. What nominal tensile stress acts in one rod?`,
      'MPa',stress,[
        [n*stress,'That estimate sends the entire load through one rod. Count the parallel load paths before using one rod’s area.','boundary'],
        [stress/4,'The circular area uses the square of the radius. Recheck the stated diameter.','radius']],
      'Choose either the whole bundle or a single rod. Use force and area for that same choice.',
      'For one rod, divide the total tension by the rod count. Divide that force in newtons by πd²/4 in square millimeters.',
      `The equalizer puts ${fmt(per)} N in each rod. Its cross section is π(${d/2})² = ${fmt(area)} mm². The nominal stress is ${fmt(stress)} N/mm², or ${fmt(stress)} MPa.`,
      {label:'Tensile stress',min:0})
  },
  '05-03-apply':({b})=>{
    const x=b?.25:.24,y=b?.4:.34,f=b?8.5:5.5,g=b?14.65:8
    const k=(g-f)/(y-x)
    return calc(
      'A guide carriage presses a linear elastic return element. The gauge was zeroed before seating and now has an unknown fixed offset. Both readings are after seating. What is the stiffness over this interval?',
      'kN/mm',k,[
        [f/x,'A constant gauge offset changes the ratio of force to a single reading. Use both observations to remove that offset.','origin'],
        [1/k,'Travel per force is compliance. Check how many kilonewtons correspond to a millimeter of additional travel.','inversion']],
      'Draw a straight line through the two reported points. The gauge origin may lie off that line.',
      'Subtract the forces and the displacements separately. Divide the force change by the displacement change.',
      `The load increases by ${fmt(g-f)} kN over ${fmt(y-x)} mm. The slope is ${fmt(k)} kN/mm. Adding an arbitrary constant to both position readings would leave this slope unchanged.`,
      {label:'Incremental stiffness',min:0,figure:table(['Gauge (mm)','Force (kN)'],[[x,f],[y,g]],'Both readings lie on the same linear loading branch.'),
        assumptions:'The gauge measures displacement at the loaded element. Ignore friction, frame deflection and hysteresis.'})
  },
  '05-03-debug':({b})=>{
    const early=b?18:14,late=b?32:24,stroke=b?.64:.45,gap=b?.23:.15
    const a=early*stroke,c=late*(stroke-gap)
    return calc(
      `A stop-load report assumes both pads compress equally. The first pad touches at zero travel and has stiffness ${early} kN/mm. The second has stiffness ${late} kN/mm and starts with a gap of ${gap} mm. Correct the reported total force at ${stroke} mm travel.`,
      'kN',a+c,[
        [(early+late)*stroke,'The pad behind the gap is unloaded at the start. Only travel after first contact compresses it.','gap'],
        [a,'The stop has traveled farther than the gap. By this point the second pad also contributes.','gap']],
      'Sketch each contact event on the same travel axis.',
      'The first pad takes the full travel. The second takes the excess beyond the initial gap. Add their forces.',
      `The first pad carries ${early} × ${stroke} = ${fmt(a)} kN. The second compresses ${fmt(stroke-gap)} mm and carries ${fmt(c)} kN. The total is ${fmt(a+c)} kN.`,
      {label:'Total force',min:0,assumptions:'The stop translates without rotation. Both pads are linear elastic in compression and carry no load before contact. Ignore all other resistance.'})
  },
  '05-04-apply':({b})=>{
    const before=b?18:30,after=21,factor=after/before
    return calc(
      `An instrument uses a solid round torsion bar of diameter ${before} mm. A prototype uses diameter ${after} mm with unchanged length and shear modulus. For the same imposed twist angle, what is the ratio of prototype torque to original torque?`,
      '',factor**4,[
        [factor**3,'The cubic diameter power arises when surface shear stress is fixed. Here the end rotation is fixed.','stress-twist'],
        [factor**2,'That is the area ratio. Material farther from the axis also has a longer moment arm in torsion.','mass-geometry'],
        [factor**-4,'Check which torque belongs on top. The ratio starts with the prototype at a fixed angle.','inversion']],
      'Express the torque needed for a specified end rotation in terms of torsional stiffness.',
      'The torque is GJθ/L. Only J changes, with J = πd⁴/32.',
      `The length, rotation and shear modulus cancel. The torque ratio is (${after}/${before})⁴ = ${fmt(factor**4)}. The prototype therefore needs ${b?'more':'less'} torque for the same angle.`,
      {label:'Prototype / original',min:0})
  },
} satisfies Checks
