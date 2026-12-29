import {calc,fmt,one} from '../author'
import type {Checks} from './attach'

export default {
  '08-01-apply':({b})=>one(
    'A 20-tooth pinion runs at 1000 rpm and supplies 10 N·m. The mesh passes 80% of input power. Which driven gear supplies at least '+(b?'18 N·m at 375 rpm or faster?':'15 N·m at 450 rpm or faster?'),
    b?'49 teeth':'39 teeth',
    [[b?'42 teeth':'33 teeth','The faster option fails the torque requirement once the mesh loss is included.','constraint'],
     [b?'55 teeth':'51 teeth','This option raises output torque but turns too slowly. Check the speed threshold independently.','constraint']],
    'For each option calculate both the speed reduction and the delivered torque.',
    'For z teeth, output speed is 20,000/z rpm. The torque magnitude is 0.80 × 10 × z/20 N·m.',
    b?'With 49 teeth the output is about 408 rpm at 19.6 N·m. A 42-tooth wheel gives only 16.8 N·m and a 55-tooth wheel only about 364 rpm.':'With 39 teeth the output is about 513 rpm at 15.6 N·m. A 33-tooth wheel gives only 13.2 N·m and a 51-tooth wheel only about 392 rpm.',
    {assumptions:'A single external gear mesh at steady speed, no tooth slip. All three gears fit at suitable center distances. Compare speed and torque magnitudes.'}),
  '08-01-debug':({b})=>one(
    'A '+(b?'30':'16')+'-tooth pinion turns at 4 revolutions per second and drives a wheel with twice as many teeth. One sensor sees the marked pinion tooth once per turn. Another counts every tooth entering contact on the wheel. Which pair of rates follows?',
    b?'Marked tooth 4 Hz, wheel engagements 120 Hz.':'Marked tooth 4 Hz, wheel engagements 64 Hz.',
    [[b?'Marked tooth 4 Hz, wheel engagements 240 Hz.':'Marked tooth 4 Hz, wheel engagements 128 Hz.','The wheel has twice the teeth but turns half as fast. Each engagement involves a tooth on each gear.','reference'],
     ['Both sensors read 4 Hz.','One channel records a single mark. The other counts every engagement, including those involving unmarked teeth.','event'],
     ['The efficiency is needed to calculate the two counts.','Losses change transmitted power. The tooth counts and rotation rate fix the frequencies when teeth remain engaged.','efficiency']],
    'Determine the rate at which the marked tooth returns. Then count all teeth passing through the mesh.',
    'Multiply pinion revolutions per second by pinion teeth per revolution.',
    b?'The marked tooth returns four times per second. Each of the 30 teeth engages once per pinion revolution, giving 120 engagements per second on either gear.':'The mark returns at 4 Hz. The 16 teeth produce 16 × 4 = 64 engagements per second, observed on either side of the mesh.',
    {assumptions:'A single external pair at steady speed with no missing teeth or slip. Each tooth entering the mesh produces one count, even with overlapping contact.'}),
  '08-01-mixed':({b})=>{
    const pin=b?24:18,wheel=b?36:54,angle=b?135:240,dir=b?'clockwise':'counterclockwise',opposite=b?'counterclockwise':'clockwise'
    const teeth=pin*angle/360,movement=angle*pin/wheel
    return one(
      'An indexing pinion with '+pin+' teeth turns '+angle+'° '+dir+'. It directly drives an external wheel with '+wheel+' teeth. How far and in which direction does the wheel turn?',
      movement+'° '+opposite,[
        [angle+'° '+opposite,'Equal angular travel would carry different numbers of teeth through this mesh. Count the teeth passing contact on each wheel.','tooth-count'],
        [angle*wheel/pin+'° '+opposite,'The larger wheel travels through a smaller angle for the same number of tooth passages. Check which tooth count divides the result.','ratio'],
        [movement+'° '+dir,'At the pitch point the two pitch circles have the same tangential velocity. An external mesh therefore requires opposite senses of turn.','direction']],
      'Convert the pinion angle to a fraction of a revolution.',
      'Multiply that fraction by the pinion tooth count. Divide by the driven tooth count to get the fraction of an output revolution.',
      'The pinion advances '+teeth+' teeth. The driven wheel turns through '+teeth+'/'+wheel+' of a revolution, or '+movement+'° '+opposite+'.',
      {assumptions:'Fixed parallel shafts with external spur gears. View both from the same side. Treat the pitch circles as rolling without slip. Ignore backlash.'})
  },
  '08-03-concept':({b})=>{
    const F=b?9:15
    return one(
      'One through-bolt holds three plates in a stack. Bolt tension is '+F+' kN before the assembly enters service. What compressive force crosses the interface between the middle and bottom plates?',
      F+' kN of compression',[
        [2*F+' kN of compression','The head and nut apply forces at opposite ends of the stack. Isolate the bottom plate to count the load crossing this particular cut.','boundary'],
        [fmt(F/3)+' kN of compression','These plates sit in series. An internal interface carries the full load to the next plate.','series'],
        ['No compression until an external load acts.','Tightening has already put the bolt in tension. The plates supply the balancing compression.','preload']],
      'Isolate the bottom plate and identify what pushes on its two faces.',
      'Balance the force from the nut against the interface force from the middle plate.',
      'The nut presses the bottom plate toward the stack with '+F+' kN. The middle plate must push back with '+F+' kN, so compression at that interface equals the preload.',
      {assumptions:'No service load or other supports, full face contact, negligible weight, central bolt with the nut on the bottom. Use total force across the interface.'})
  },
  '08-03-debug':({b})=>one(
    'An offset pull bends a seal cover. A bending model that permits local opening predicts pressures of '+(b?'0.12, 0.36 and 0.62':'0, 0.28 and 0.64')+' MPa at three seal stations. Every station must exceed 0.10 MPa. A single axial spring pair predicts positive total clamp. What can the engineer conclude?',
    b?'All three sampled pressures pass. The regions between samples still need checking.':'The first station fails the pressure requirement even with positive total clamp.',
    [['The spring pair proves every part of the seal passes.','Positive total force can coexist with local unloading. The spring pair cannot give a pressure distribution.','boundary'],
     ['Tie the faces together to stop them separating in the analysis.','Preventing opening would suppress the effect of plate bending that the test needs to examine.','constraint'],
     ['Use the mean bolt tension in newtons as the pressure at every station.','Pressure is force per area. A mean bolt force gives neither the units nor the local load distribution.','dimension'],
     [b?'At least one predicted station fails.':'All three stations pass because the mean pressure exceeds the limit.','The stated criterion applies separately at each station. Compare the smallest predicted pressure with 0.10 MPa.','contact']],
    'Identify the output that describes a particular point rather than the whole joint.',
    'Find the minimum of the three station pressures. Keep the spatial sampling limit in mind.',
    b?'The minimum is 0.12 MPa, above 0.10 MPa. The three sampled stations pass. Those samples alone do not establish the full perimeter minimum.':'At the first station the pressure is zero. The other two stations still carry compression, so the joint can have positive total clamp and still fail locally.',
    {assumptions:'Static classroom fixture. The gasket carries compression only. Use the given local pressure predictions to screen those three positions. The single axial spring model is under review.'}),
  '08-03-exit':({b})=>{
    const start=b?6:4,before=b?21.4:19.2,rise=b?4.2:3.2,after=before+rise
    return calc(
      'A test frame increases the axial separating pull on a closed joint from '+start+' to '+(start+10)+' kN. Over the same interval the tie bolt tension rises from '+before+' to '+fmt(after)+' kN. What fraction C of each added unit of pull reaches the bolt?',
      '',rise/10,[
        [rise/after,'The final bolt tension includes the original tightening force. Compare the rise with the increase in external pull.','reference'],
        [1-rise/10,'This fraction measures the reduction in clamp force. The bolt takes the rest of the increase.','load-share']],
      'Subtract the first reading from the second for each instrument.',
      'C is the slope of bolt tension against external pull while the joint stays closed.',
      'The bolt gains '+rise+' kN as the outside pull grows by 10 kN. The ratio is '+fmt(rise/10)+'. The remaining '+fmt(10-rise)+' kN relieves the clamp.',
      {label:'Bolt fraction',min:0,max:1,assumptions:'The bolt and clamped parts remain linear elastic. The faces remain in contact at both loads.'})
  },
  '08-04-apply':({b})=>{
    const lower=b?80:90,upper=b?240:270,S=b?230:255,U=b?500:600,mean=(lower+upper)/2,loss=S*mean/U
    return calc(
      'A flexure cycles from '+lower+' to '+upper+' MPa. Its mean stress will stay fixed while the stroke increases. An exercise sets the linear boundary σₐ/'+S+' + σₘ/'+U+' ≤ 1 for stresses in MPa. Find the greatest allowed amplitude.',
      'MPa',S-loss,[
        [loss,'This much alternating capacity is lost to the mean stress. Find the amount left on the amplitude axis.','reference'],
        [S,'The full alternating intercept belongs to a cycle centered on zero. This cycle has a tensile mean.','mean']],
      'Average the two stress readings to find the fixed mean.',
      'Subtract the mean stress divided by its intercept from one. Multiply the remainder by the alternating intercept.',
      'The fixed mean is '+mean+' MPa. It uses '+fmt(mean/U*100)+'% of the allowance. The amplitude limit falls from '+S+' MPa by '+fmt(loss)+' MPa to '+fmt(S-loss)+' MPa.',
      {label:'Amplitude limit',min:0,assumptions:'Use only the stated classroom Goodman model. The alternating amplitude is half the stress range.'})
  },
  '08-04-debug':({b})=>one(
    'A shaft rotates under a fixed transverse load. A surface gauge initially measures the maximum tensile bending stress, '+(b?'36':'24')+' MPa. A separate straight tie carries constant axial stress of 40 MPa. Which pair gives their stress amplitudes?',
    b?'Shaft 36 MPa, tie 0 MPa.':'Shaft 24 MPa, tie 0 MPa.',
    [['Both amplitudes are zero because both external loads are steady.','The gauge travels from the tensile side to the compressive side while the applied bending moment stays fixed in space.','reference'],
     ['The gauge stays on the neutral axis because the shaft is circular.','The gauge is on the outside. Its signed distance from the fixed bending axis changes as the shaft turns.','geometry'],
     ['The gauge measures a constant shear stress from bending.','Bending gives axial normal stress. A torsional shear calculation would require a separately applied torque.','model'],
     [b?'Shaft 36 MPa, tie 20 MPa.':'Shaft 24 MPa, tie 20 MPa.','The tie never cycles from zero to 40 MPa. Its maximum and minimum are both 40 MPa.','amplitude']],
    'Compare each gauge reading with its value half a turn later.',
    'Stress amplitude is half the difference between the largest and smallest readings over a cycle.',
    'The surface reading changes from +'+(b?'36 to −36':'24 to −24')+' MPa. The amplitude equals the initial tensile magnitude. The tie stays at 40 MPa, so its alternating component is zero.',
    {assumptions:'Linear elastic bending of a circular shaft. The load direction and neutral axis are fixed in the laboratory. Neglect axial load and torque on the shaft. The tie does not rotate or bend.'}),
} satisfies Checks
