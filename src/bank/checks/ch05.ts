import {apparatus,calc,fmt,table} from '../author'
import type {Checks} from './attach'

export default {
  '05-01-exit':({b})=>{
    const span=b?900:800,load=b?24:32,arm=b?300:500,d=b?10:12
    const force=load*1000*arm/span,area=Math.PI*(d/2)**2,stress=force/area
    return calc(
      `Two vertical rods suspend a horizontal bar at pins ${span} mm apart. A ${load} kN load hangs between them, ${arm} mm from the left pin. The right rod has a solid circular section of diameter ${d} mm. What is its average tensile stress?`,
      'MPa',stress,[
        [load*1000/area,'The left rod also carries load. Take moments about its pin to isolate the tension on the right.','boundary'],
        [stress/4,'The stated dimension runs all the way across the rod. Check the radius used in the area.','radius']],
      'Sketch the two upward tensions and the load. Where can you sum moments to remove the unknown left tension?',
      'Balance moments about the left pin. Divide the right reaction in newtons by the circular area in square millimeters.',
      `The right rod supplies ${load*1000} × ${arm}/${span} = ${force} N. Its area is π × ${d/2}² = ${fmt(area)} mm². The average stress is ${force}/${fmt(area)} = ${fmt(stress)} MPa. The remaining ${load*1000-force} N acts at the left pin.`,
      {figure:apparatus('hanger',[['Pin spacing (mm)',span],['Load (kN)',load],['From left pin (mm)',arm],['Right rod diameter (mm)',d]],
        'Two vertical rods hold a horizontal bar at the end pins. The downward load acts at the marked distance from the left pin. A circular section belongs to the right rod.'),
        label:'Right rod stress',min:0,assumptions:'The light bar is at rest. Ignore the weights of the bar and rods. The rods carry axial loads only. Use nominal rod dimensions away from the pins.'})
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

export const followups:Checks={
  '05-04-apply':({b})=>{
    const diameter=b?128:120, divisions=b?720:600, count=b?5:3
    const degrees=360*count/divisions
    const distance=Math.PI*diameter*count/divisions
    return calc(
      `An indexing wheel has ${divisions} equal divisions per revolution. Under torque its timing mark falls ${count} divisions behind. On the ${diameter} mm diameter rim, what arc length separates the two positions?`,
      'mm',distance,[
        [degrees*diameter/2,'The angle is in degrees. A radius multiplied by an angle gives arc length only in radians.','angle'],
        [distance*2,'The wheel size spans the whole disc. Use half that length as the radius.','radius']],
      'Each division covers the same fraction of a circumference.',
      'Multiply π times the diameter by the number of missed divisions divided by the total number.',
      `The lag is ${count}/${divisions} of a turn, or ${fmt(degrees)}°. The arc covers π × ${diameter} × ${count}/${divisions} ≈ ${fmt(distance)} mm.`,
      {label:'Arc length',min:0,assumptions:'The wheel is rigid. The marks lie on its circular rim. Elastic shaft twist accounts for the entire discrepancy.'})
  }
}
