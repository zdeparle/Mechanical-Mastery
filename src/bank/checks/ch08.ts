import {calc,fmt} from '../author'
import type {Checks} from './attach'

export default {
  '08-02-apply':({b})=>{
    const k=b?240:175,start=b?12:10.5,end=b?48:31.5
    const stretch=(end-start)/k
    return calc(
      `A tie bolt is already in tension at ${start} kN. A tensioner increases the reading to ${end} kN. Its measured axial stiffness is ${k} kN/mm throughout the interval. How much extra length does the bolt gain?`,
      'mm',stretch,[
        [1/stretch,'Axial stiffness tells you the force change per millimeter. The ratio is upside down for a length.','inversion'],
        [stretch*1000,'The stiffness and both force readings already use kilonewtons. Check whether a force conversion belongs on only one side.','prefix']],
      'The question asks about the change between two loaded states.',
      'Divide the tension increase in kilonewtons by the axial stiffness in kilonewtons per millimeter.',
      `The tension increases by ${fmt(end-start)} kN. Dividing by ${k} kN/mm gives ${fmt(stretch)} mm of additional stretch. The initial extension cancels in the difference.`,
      {label:'Additional stretch',min:0})
  },
  '08-02-exit':({b})=>{
    const torque=b?65:48,d=b?10:12,nut=b?.2:.16,k=b?200:250,keep=b?20:16.5
    const installed=torque/(nut*d),limit=(installed-keep)*1000/k
    return calc(
      `A bolt of nominal diameter ${d} mm is tightened to ${torque} N·m using nut factor K = ${nut}. Its axial stiffness is ${k} kN/mm. A washer may settle permanently after tightening. How much settlement can occur while leaving at least ${keep} kN of tension?`,
      'μm',limit,[
        [1000*installed/k,'That amount would remove the entire initial tension. The washer must leave some elastic stretch in the bolt.','preload'],
        [1000*keep/k,'That much stretch must remain after settlement. The washer can take up only the difference from the installed stretch.','reference'],
        [limit/1000,'The computed loss of stretch is in millimeters. Convert it to micrometers or type a length unit with the number.','prefix']],
      'Find the installation tension, then determine how much of it may be lost.',
      'Use T = KFd. With T in N·m and d in mm, F is in kN. Divide the allowed loss in tension by the axial stiffness.',
      `Installation gives ${torque}/(${nut} × ${d}) = ${fmt(installed)} kN. The allowed drop is ${fmt(installed-keep)} kN. The bolt may shorten by ${fmt(limit/1000)} mm, so the settlement limit is ${fmt(limit)} μm.`,
      {label:'Maximum settlement',min:0,assumptions:'Use the stated nut factor exactly. Treat the grip as rigid except for washer settlement. The nut stays fixed, so the elastic bolt shortens by the full settlement. No external pull acts.'})
  },
  '08-04-exit':({b})=>{
    const preload=b?15.4:13.6,pull=b?31.6:26,area=b?90:80,c=b?.3:.2
    const onset=preload/(1-c),amplitude=500*(pull-preload)/area
    return calc(
      `A test cap uses one bolt of tensile area ${area} mm² with preload ${preload} kN. The axial separating pull cycles between zero and ${pull} kN. While the cap is closed, the bolt takes fraction C = ${c} of any added pull. The faces may lift apart. What nominal stress amplitude does the bolt experience?`,
      'MPa',amplitude,[
        [500*c*pull/area,'A constant load fraction applies only while the faces touch. Check the remaining compression at the upper load.','contact'],
        [500*pull/area,'At zero outside pull the bolt still carries preload. Retain that tension when computing the range.','preload'],
        [2*amplitude,'The difference between the two extreme stresses is the range. Amplitude measures one side of the cycle about the mean.','range']],
      'Find the pulling force that would just remove the initial compression. Compare it with the peak pull.',
      'While closed the compression is preload minus (1 − C) times pull. After separation the bolt alone carries the pull. Use half the stress range.',
      `The clamp falls to zero at ${fmt(onset)} kN, below the peak. Bolt tension therefore ranges from ${preload} to ${pull} kN. The amplitude is 1000(${pull} − ${preload})/(2 × ${area}) = ${fmt(amplitude)} MPa.`,
      {label:'Stress amplitude',min:0,assumptions:'Ideal elastic bolt and clamped members under a concentric load. The bolt is the only tensile load path. Ignore prying, contact hysteresis and stress concentration.'})
  },
} satisfies Checks
