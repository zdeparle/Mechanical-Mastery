import {calc,fmt,table,vector} from '../author'
import type {Checks} from './attach'

export default {
  '06-01-apply':({b})=>{
    const x=b?1.2:1.6,m=b?-74:95,v=b?18:-80,w=b?54:-20
    const delta=x*(v+w)/2
    return calc(
      `At the entrance to a beam segment the bending moment is ${m} N·m. Shear changes linearly from ${v} N to ${w} N over the next ${x} m, with no concentrated couple in the interval. What is the signed moment at its far end?`,
      'N·m',m+delta,[
        [delta,'The area under the shear record gives the change in bending moment. The entrance reading is part of the final value.','initial-condition'],
        [m+(b?w:v)*x,'The largest shear magnitude acts at one end only. Use the mean of the two readings for this straight segment.','integration']],
      'Treat the given entrance station as the start of this segment. Retain its moment.',
      'With this sign convention dM/dx = V. The signed area under a straight shear line is width times mean height.',
      `The average shear is (${v} + ${w})/2 = ${(v+w)/2} N. The moment changes by ${fmt(delta)} N·m. Adding that to ${m} N·m gives ${fmt(m+delta)} N·m at the far end.`,
      {label:'End moment'})
  },
  '06-02-apply':({b})=>{
    const area=b?33:18,pitch=b?10:14,offset=pitch/2
    const one=area*offset**2
    return calc(
      `Two identical stiffeners each have cross-sectional area ${area} mm². Their centers lie one above the other, ${pitch} mm apart. A horizontal reference axis lies halfway between them. Find the sum of their parallel-axis offset terms about that axis. Exclude the local centroidal moments.`,
      'mm⁴',2*one,[
        [0,'The signed first moments cancel by symmetry. The area offset terms here depend on squared distances.','sign'],
        [one,'That accounts for one stiffener. The matching one contributes another term of equal size.','sum'],
        [8*one,'Use the distance from each center to the reference axis. The given pitch spans both offsets.','distance']],
      'Mark the two centers, then draw the axis midway between them.',
      'Each contribution is area times the square of half the center spacing.',
      `Both centers are ${offset} mm from the axis. Each offset contributes ${area} × ${offset}² = ${one} mm⁴. Together they add ${2*one} mm⁴, before any local centroidal terms.`,
      {label:'Offset contribution',min:0})
  },
  '06-02-exit':({b})=>{
    const area=b?800:600,y=b?28:42,cut=b?160:100,h=b?34:26
    const shift=cut*(y-h)/(area-cut)
    return calc(
      `A flat plate has area ${area} mm² with centroid ${y} mm above the drawing datum. A through-hole removes ${cut} mm² centered ${h} mm above that same datum. Where is the remaining plate’s centroid, measured up from the datum?`,
      'mm',y+shift,[
        [y-shift,'Removing material shifts the centroid away from the hole. Check the sign of the removed first moment.','sign'],
        [y,'The hole’s center lies away from the original centroid. The remaining material no longer balances about the old axis.','axis']],
      'Predict whether the center moves up or down when this patch disappears.',
      'Subtract the hole’s first moment and its area from the corresponding plate totals. Divide the remaining first moment by the remaining area.',
      `The remaining first moment is ${area} × ${y} − ${cut} × ${h} = ${area*y-cut*h} mm³. Dividing by ${area-cut} mm² gives ${fmt(y+shift)} mm above the datum. The center moves ${shift>0?'up':'down'} as material is removed ${h<y?'below':'above'} it.`,
      {label:'Centroid height',source:'https://engineeringstatics.org/Chapter_07.html'})
  },
} satisfies Checks

export const followups:Checks={
  '06-03-debug':({b})=>{
    const stress=b?18:30, sag=b?.45:.6
    const c=b?18:10, next=b?12:15, I=b?48000:12000, replacement=b?24000:36000
    const change=I/replacement, surface=change*next/c
    return vector(
      `A beam worksheet reports peak stress ${stress} MPa and center sag ${sag} mm for section A. Its author uses one common scale factor for both predictions when switching to section B. Enter the corrected values for B.`,
      [['Peak stress','MPa',stress*surface,{min:0}],['Center sag','mm',sag*change,{min:0}]],[
        [[stress*change,sag*change],'Sag fits. The outer surface moves relative to the neutral axis. Include the ratio of the two outer distances in the stress.','section-stress'],
        [[stress*surface,sag*surface],'Stress fits. The distance from the neutral axis enters outer stress. Sag depends on the flexural rigidity EI.','section-sag'],
        [[stress*change,sag*surface],'The scaling factors have traded places. Separate the outer surface reading from the beam’s curvature.','section-pair']],
      'The bending moment diagram stays the same. Which reading also depends on the distance to the outer fiber?',
      'Stress scales as c/I. Sag scales as 1/I here because load, span, supports and E are unchanged.',
      `The sag ratio is ${I}/${replacement} ≈ ${fmt(change)}, giving ${fmt(sag*change)} mm. The stress ratio includes the distance ratio ${next}/${c}, so the new stress is ${stress} × (${next}/${c}) × (${I}/${replacement}) = ${fmt(stress*surface)} MPa.`,
      {assumptions:'Same simply supported span, center load and modulus. Neglect shear and self-weight. Use small elastic bending with I about the bending axis and c the greatest distance from that axis.',
        figure:table(['Section','I (mm⁴)','c (mm)'],[['A',I,c],['B',replacement,next]],'Section properties from the beam drawings.')})
  }
}
