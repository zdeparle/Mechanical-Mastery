import {withChecks} from './checks/attach'
import variations from './checks/variations08'
import reviews from './checks/reviews08'
import checks from './checks/ch08'

import { axial, joint, gearPair, preloadBounds } from '../rigs/physics'
import { goodman, stressCycle } from './relations'
import { book, twoApplications, examRetake, practiceRetake, calc, design, fmt, many, match, one, sketch, slider, table, vector } from './author'
import type { Chapter } from './author'

const pair='External spur gears with fixed parallel shafts and no tooth skipping. View both shafts from the same side. Counterclockwise is positive. Use speed and torque magnitudes in power calculations.'
const gearbox=book('https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt7.html',pair,{
  diagnostic:twoApplications(({b})=>one(
    `A wheel with ${b?48:36} teeth turns clockwise and directly drives a pinion with ${b?24:18} teeth. How does the pinion turn?`,
    'Counterclockwise at twice the speed',
    [['Clockwise at twice the speed','The teeth push on opposite sides of the two shaft centers. Trace the motion at the mesh.','sign'],
     ['Counterclockwise at half the speed','The smaller wheel has fewer teeth to pass through the mesh per turn.','inversion'],
     ['Counterclockwise at the same speed','The two pitch circles share a tangential speed. Their radii differ.','radius']],
    'Follow the tooth leaving the contact point on each wheel.',
    'Each turn of the driver feeds two full pinions’ worth of teeth through one external mesh.',
    'The pinion turns counterclockwise because there is one external mesh. A full pass of the large wheel carries twice the pinion’s tooth count.'), ({pick})=>{
    const n=pick(18,20,24), factor=pick(3,2,4), fraction=pick('third','half','quarter'), turns=pick('Three','Two','Four')
    return one(
      `A pinion with ${n} teeth turns counterclockwise through one full turn. It meshes directly with a wheel of ${factor*n} teeth. What rotation does the wheel complete?`,
      `One ${fraction} of a turn clockwise.`,
      [[`One ${fraction} of a turn counterclockwise.`,'One external mesh reverses direction when both gears are viewed from the same side.','direction'],
       [`${turns} turns clockwise.`,'A larger wheel has more teeth to move past the mesh per revolution. The pinion advances only a fraction of that count.','ratio'],
       ['One full turn clockwise.','Equal turns would require equal tooth counts. Count teeth passing the contact on each wheel.','tooth-count']],
      'Follow the passage of teeth through one mesh.',
      `One input turn advances ${n} teeth on each gear. Divide by the output tooth count.`,
      `${n} of the wheel’s ${factor*n} teeth pass the contact. That is one ${fraction} of a turn, clockwise because the external mesh reverses rotation.`)
  }),
  concept:twoApplications(({pick})=>many(
    `The input shaft is speed controlled and delivers constant torque. The same gear pair warms up and its efficiency falls from 96% to ${pick(91,88,90)}%. Which readings change at steady state?`,
    ['Output torque falls','Power lost in the drive rises'],
    [['Output speed falls','Each input turn still advances the same number of teeth. The shafts remain engaged.','power-speed'],
     ['Input power rises','The motor is delivering the same torque at the same speed. Multiply the two.','boundary']],
    'Separate the measurements set by the mesh from those set by power flow.',
    'At fixed ratio and input speed, lower delivered power means less output torque.',
    'Each revolution still advances the same teeth. With fixed input power and output speed, a larger share of the power becomes loss and less torque reaches the load.'), ()=>many(
    'A motor pinion drives an output gear directly. A technician moves the shafts apart so only an external idler connects them. The end gears keep their tooth counts. Input speed and torque stay the same. Each mesh passes 95% of its incoming power. Which changes follow?',
    ['The output reverses relative to its old direction.','The output torque magnitude falls.'],
    [['The output speed magnitude falls by 5%.','Power loss enters torque at a fixed kinematic speed ratio. Tooth counts still determine speed.','loss-speed'],
     ['The idler tooth count now sets the overall ratio.','Its tooth count appears once above and once below the line when the two ratios are multiplied.','idler'],
     ['The output power stays unchanged.','The second mesh passes only 95% of the power remaining after the first.','efficiency']],
    'First count the external meshes. Then track one unit of input power through them.',
    'The end-to-end speed magnitude ratio stays fixed. Efficiency changes from 0.95 to 0.95².',
    'Two meshes give the same sense as the input, reversing the previous output. Less power at the same speed magnitude gives less delivered torque.')),
  apply:({pick})=>{
    const z=pick(18,20,24), r=pick(3,4,2), w=pick(90,120,100), T=pick(4,3,6), eta=pick(.9,.85,.8)
    const out=gearPair({driver:z,driven:z*r,speed:w*30/Math.PI,torque:T,efficiency:eta,idler:0})
    return vector(
      `A driver with ${z} teeth takes ${T} N·m at +${w} rad/s. The driven wheel has ${z*r} teeth. Mesh efficiency is ${100*eta}%. Find the signed output rate and delivered torque magnitude.`,
      [['Output rate','rad/s',out.out],['Torque','N·m',out.outputTorque,{min:0}]],[
        [[out.out,r*T],'The second reading assumes the mesh delivers all the input power. Deduct the loss.','efficiency'],
        [[-out.out,out.outputTorque],'One external mesh reverses the shaft direction. Keep torque as a magnitude.','sign'],
        [[out.out*eta,r*T],'Efficiency changes the available torque. Tooth count still determines the speed.','power-speed']],
      'Follow one tooth around the wheel. Then balance power at the two shafts.',
      'Use ω₂ = −ω₁N₁/N₂ and T₂|ω₂| = ηT₁|ω₁|.',
      `The rate is −${w}/${r} = ${fmt(out.out)} rad/s. Of ${w*T} W entering, ${fmt(w*T-out.loss)} W reaches the load. Divide by ${fmt(-out.out)} rad/s for ${fmt(out.outputTorque)} N·m.`)
  },
  debug:({pick})=>{
    const i=pick(30,36,42), rpm=pick(600,900,1200)
    return calc(
      `An encoder reads +${rpm} rpm on a 20-tooth gear. It drives a ${i}-tooth idler which drives a 60-tooth output. A spreadsheet stops at the idler. Give the signed output reading.`,
      'rpm',rpm/3,[
        [-rpm*20/i,'That is the speed between the two meshes. Feed it into the second pair.','boundary'],
        [-rpm/3,'There are two external contacts, each reversing direction.','sign'],
        [3*rpm,'More output teeth require more input revolutions for one output turn.','inversion']],
      'The same idler teeth carry the motion into the second contact.',
      `Multiply both signed ratios, (−20/${i}) × (−${i}/60).`,
      `The idler count cancels. Two reversals give the input direction again. The last encoder should read +${rpm/3} rpm.`,
      {label:'Output rate',purpose:'interpretation'})
  },
  exit:({pick})=>{
    const z=pick(18,20,22), speed=pick(1800,2400,3000)
    return calc(
      `A motor pinion with ${z} teeth turns at ${speed} rpm and drives a wheel with ${3*z} teeth. A 24-tooth pinion fixed to that wheel’s shaft turns a 48-tooth gear. Find the final speed magnitude.`,
      'rpm',speed/6,[
        [speed*z/48,'The two middle gears share a shaft but have different tooth counts. Their factors do not cancel.','idler'],
        [speed/3,'That is the speed of the intermediate shaft. Include the final pair.','boundary'],
        [speed/5,'Each reduction acts on the output of the previous pair. Combine ratios by multiplication.','compound']],
      'Mark both center gears with the same angular velocity.',
      'The first mesh divides speed by three. The second acts on that lower speed.',
      `The intermediate shaft turns at ${speed/3} rpm. Its pinion has half as many teeth as the final wheel, giving ${speed/6} rpm.`,
      {label:'Final speed',min:0})
  },
  transfer:twoApplications(({pick})=>{
    const d=pick(80,60,100), force=pick(180,240,200), eta=pick(.9,.8,.85)
    const demand=force*d/2000
    return calc(
      `A rack slides under a resisting force of ${force} N. Its pinion has a pitch diameter of ${d} mm. A reducer makes the motor turn five times per pinion turn and delivers ${100*eta}% of shaft power. Find motor torque at steady speed.`,
      'N·m',demand/(5*eta),[
        [demand,'That torque acts at the rack pinion. Follow the power upstream to the faster shaft.','boundary'],
        [demand*eta/5,'The motor must supply more than the load power. Work backward through the loss.','efficiency'],
        [demand*2/(5*eta),'The rack force acts at the pitch radius. Halve the diameter.','radius']],
      'First replace the force at the tooth with a moment about the output shaft.',
      'The pinion torque is five times the motor torque times efficiency.',
      `The pinion needs ${force} × ${d/2000} = ${fmt(demand)} N·m. The corresponding motor torque is ${fmt(demand)}/(5 × ${eta}) ≈ ${fmt(demand/(5*eta))} N·m.`,
      {min:0,label:'Motor torque',assumptions:'Steady motion. The reducer efficiency includes all drive losses upstream of an ideal rack and pinion.'})
  }, ({pick})=>{
    const driver=pick(20,18,24), wheel=pick(60,72,84), ticks=pick(1200,1600,2800), angle=pick(45,36,54)
    const command= -ticks*angle*wheel/(360*driver)
    return calc(
      `A rotary table must index +${angle}°. Its ${wheel}-tooth wheel meshes directly with a motor pinion of ${driver} teeth. The motor encoder gives ${ticks} counts per turn. What signed motor count commands this move?`,
      'counts',command,[
        [-command,'One external mesh reverses the rotation. The pinion must turn clockwise for this table move.','sign'],
        [-ticks*angle/360,'That is the encoder count for an equal-angle motor turn. The larger output gear moves through a smaller angle.','ratio'],
        [command*(driver/wheel)**2,'One turn of the small pinion only advances the large gear partway. The motor sweeps the greater angle.','inversion']],
      'Compare tooth travel around the two pitch circles. The same number of teeth must pass the contact.',
      'Motor turns equal the negative table turns multiplied by wheel teeth over pinion teeth. Then apply the counts per motor turn.',
      `The table rotates ${angle}/360 of a turn. The motor must turn −${wheel}/${driver} times that amount, giving ${fmt(command)} counts. Efficiency changes the needed torque while the tooth counts set this command.`,
      {label:'Motor command',abs:0,rel:0,assumptions:'One external gear mesh without backlash. View both shafts from the same side. Counterclockwise is positive. The encoder counts directly on the motor shaft.'})
  }),
  test1:({b,pick})=>{
    const r=b?3:4, T=pick(2,4,6), eta=b?pick(.8,.78,.88):pick(.9,.85,.93), t=Number(fmt(T*r*eta))
    return calc(
      b?'Use the two dynamometer records to estimate transmission efficiency as a percentage.':
        `An input delivers ${T} N·m at 1200 rpm. The output supplies ${t} N·m at 300 rpm. Find steady transmission efficiency as a percentage.`,
      '%',100*eta,[
        [100*T/t,'This compares input torque with output torque. Include the speed of each shaft in its power.','power-speed'],
        [100/r,'That is the speed ratio. The two torque readings also enter the power ratio.','power-speed'],
        [100*(1-eta),'This is the fraction lost. Report the part that arrives at the load.','reference']],
      'Power on either shaft is proportional to torque times rpm.',
      `Divide ${t} × ${1200/r} by ${T} × 1200. Both rpm conversion factors cancel.`,
      `The motor supplies ${fmt(T*40*Math.PI)} W. The load receives ${fmt(t*40*Math.PI/r)} W. The ratio is ${eta}, or ${fmt(eta*100)}%.`,
      {label:'Efficiency',min:0,max:100,...(b?{figure:table(['Shaft','Torque (N·m)','Speed (rpm)'],[['Motor',T,1200],['Load',t,400]],'Steady motor input and load output, all magnitudes.')}:{})})
  },
  test2:({b,pick})=>{
    const z=pick(18,20,22), rpm=b?1600:1200, r=b?4:3, T=b?3:4, min=b?370:360
    const options=[r-1,r,r+1]
    return one(
      b?`The motor pinion has ${z} teeth. Choose one wheel from the stock list to meet both output minimums.`:
        `A driver with ${z} teeth supplies 4 N·m at 1200 rpm. Efficiency is 90%. Which mating gear delivers at least 10 N·m and at least 360 rpm?`,
      r*z+' teeth',[
        [(r-1)*z+' teeth',`This wheel delivers only ${fmt((r-1)*T*.9)} N·m after losses. Check torque as well as speed.`,'constraint'],
        [(r+1)*z+' teeth',`The output slows to ${fmt(rpm/(r+1))} rpm. Compare it with the lower speed bound.`,'constraint']],
      'A larger wheel raises torque while the speed falls.',
      `For each candidate ratio r = N₂/${z}, check ${rpm}/r ≥ ${min} and 0.9 × ${T}r ≥ 10.`,
      `${r*z} teeth give a ratio of ${r}, ${rpm/r} rpm and ${fmt(.9*T*r)} N·m. The smaller wheel misses torque. The larger one misses speed.`,
      {purpose:'model',...(b?{figure:table(['Stock (teeth)','Input','Efficiency','Required output'],[[options.map(x=>x*z).join(', '),'3 N·m at 1600 rpm','90%','≥ 10 N·m and ≥ 370 rpm']],'Candidate driven wheels and minimum torque and speed.')}:{})})
  },
  mixed:({pick})=>{
    const P=pick(2,3,1.5), t=pick(3,4,5)
    return calc(
      `Two successive stages pass 90% and 80% of the power entering each. A motor feeds ${P} kW for ${t} minutes. How much energy does the gearbox dissipate?`,
      'kJ',P*t*60*.28,[
        [P*t*60*.3,'The second loss applies to the power left after the first stage.','compound'],
        [P*t*60*.72,'This portion leaves on the output shaft. Subtract it from the energy entering.','reference'],
        [P*t*.28,'Power is energy per second. The timing record uses minutes.','scale']],
      'Start with one kilojoule entering and follow it through both stages.',
      'The output gets 0.90 × 0.80 of the input. The rest is dissipated.',
      `The motor delivers ${P*t*60} kJ. Of this, 28% or ${fmt(.28*P*t*60)} kJ becomes loss.`,
      {label:'Energy lost',min:0})
  },
  exam:examRetake(({b})=>one(
    `A contact microphone detects a tone at the tooth engagement frequency of a ${b?20:24}-tooth pinion driving a ${b?60:48}-tooth gear. How does the frequency counted at the wheel compare with that at the pinion?`,
    'The counts per second agree.',
    [[`The wheel counts ${b?'three':'two'} times as many contacts per second.`,'The wheel has more teeth per turn but makes fewer turns each second.','reference'],
     [`The wheel counts ${b?'a third':'half'} as many contacts per second.`,'That ratio compares shaft revolutions. One revolution can include many engagements.','power-speed'],
     ['The counts differ by the power loss fraction.','Energy loss reduces delivered torque at a fixed speed. The two members share one mesh.','efficiency']],
    'Listen to a single pair of mating teeth enter contact.',
    'Every event belongs to both wheels. Compare teeth per turn times turns per second.',
    'Each new engagement involves a tooth from each gear. The slower wheel brings more teeth around per turn, so both products give the same frequency.'), ()=>one(
    'A pickup records one pulse per revolution from a marked input tooth. A second pickup records one pulse each time any input tooth enters the mesh. The pinion has 20 teeth. How do the pulse rates compare?',
    'The mesh pickup counts twenty times as fast.',
    [['The two pickup rates agree.','One sensor counts complete input turns. The other counts all engagements within each turn.','event'],
     ['The marked-tooth pickup counts twenty times as fast.','The marked tooth arrives once while twenty distinct teeth pass the mesh. Check the order of the comparison.','inversion'],
     ['The output gear tooth count determines the ratio of these pulse rates.','Both observed events occur on the input pinion. The driven gear changes output speed but does not change the input tooth count.','boundary']],
    'Follow one complete rotation of the marked tooth.',
    'Count how many different teeth pass the contact before the original mark returns.',
    'One complete turn gives one marked-tooth pulse and twenty mesh pulses. Multiplying both counts by the same input rotation rate preserves their ratio.')),
})


const hardware='https://ntrs.nasa.gov/citations/19900009424'
const stretch=book(hardware,'Elastic axial loading with the empirical nut-factor model. Diameter means nominal thread diameter. Neglect seating losses unless specified. All sizes and loads describe a classroom fixture.',{
  diagnostic:({pick})=>{
    const F=pick(10,12,18), k=pick(200,150,300)
    return calc(
      `A bolt has an axial stiffness of ${k} kN/mm. How much does it lengthen as its tension increases from zero to ${F} kN?`,
      'mm',F/k,[
        [k/F,'Stiffness is force per displacement. Check that the force units cancel.','inversion'],
        [F/k*1000,'Both readings use kilonewtons. A second force conversion changes the length by a factor of a thousand.','prefix']],
      'A millimeter of stretch would take the full numerical stiffness in kilonewtons.',
      'Solve F = kδ for the extension δ.',
      `${F} kN divided by ${k} kN/mm gives ${fmt(F/k)} mm of elastic stretch.`,
      {min:0,label:'Stretch'})
  },
  concept:twoApplications(({b})=>one(
    `Two nominally identical bolts reach the same final torque. One had ${b?'a different washer finish':'a lubricant on the threads'}. Why can their measured stretches differ?`,
    'The change can alter friction and the torque needed for a given preload.',
    [['Final torque fixes the stored elastic energy regardless of friction.','The wrench also does work against thread and seating friction. Final torque is only one point on the tightening curve.','friction'],
     ['The nominal diameter must have changed when the surface condition changed.','The torque relation lets K change even when nominal diameter stays fixed.','boundary'],
     ['The bolt with less friction must develop less axial force.','At fixed T and d, lowering K increases T/(Kd).','inversion']],
    'Trace where the wrench work goes at the sliding surfaces.',
    'For fixed diameter, a change in K alters the ratio of torque to bolt tension.',
    'Thread and bearing friction affect how much torque produces a given tension. Even at the same setting, the two bolts can stretch by different amounts.'), ()=>one(
    'Two bolts of the same material and effective section reach the same measured tension. One has twice the elastic length. How do their elastic extensions compare?',
    'The longer bolt extends twice as far.',
    [['They extend equally because the tensions match.','Equal tension over equal area gives equal stress and strain. Extension also uses the original length.','strain-extension'],
     ['The longer bolt extends half as far.','Lengthening the same section makes it more compliant. Compare changes in length under equal load.','inversion'],
     ['The shorter bolt must have greater stress.','The two cross sections and applied forces match. Length does not enter average axial stress.','stress']],
    'Imagine two short sections connected end to end.',
    'Each section stretches by FL/(EA) under the same force.',
    'Doubling the elastic length doubles extension at a given tension. Stretch measurements must be interpreted with the correct elastic length.',
    {source:'https://mechref.engr.illinois.edu/sol/axial.html'})),
  apply:({pick})=>{
    const T=pick(24,32,30), d=pick(10,8,12), K=pick(.2,.25,.16)
    const load=preloadBounds(T,K,0,d/1000).nominal/1000
    return calc(
      `The installation log gives ${T} N·m on a bolt of nominal diameter ${d} mm. The fixture calibration gave K = ${K}. Estimate the installed tension.`,
      'kN',load,[
        [T/d,'Leaving out the nut factor treats all installations as K = 1.','factor'],
        [load/1000,'If diameter stays in millimeters, N·m divided by mm already gives kilonewtons.','prefix'],
        [load*2,'This empirical relation uses the nominal diameter. It does not use the radial arm of a single force.','radius']],
      'Use the fixture calibration to convert a torque reading to a tension estimate.',
      `Put the nominal size into T/(Kd) as ${d/1000} m for an answer in newtons.`,
      `F ≈ ${T}/(${K} × ${d/1000}) N = ${fmt(load)} kN. This estimate depends on how well the test surfaces match the calibration.`,
      {min:0,label:'Estimated tension'})
  },
  debug:({pick})=>{
    const low=pick(.16,.15,.18), high=pick(.24,.2,.25), T=pick(32,30,36), d=10
    const bounds=preloadBounds(T,(low+high)/2,(high-low)/(low+high),.01), f1=bounds.low/1000, f2=bounds.high/1000
    return vector(
      `The sheet puts the smallest K beside the smallest force. Correct the low and high preload estimates for ${T} N·m on a bolt of diameter ${d} mm when K ranges from ${low} to ${high}.`,
      [['Low preload','kN',f1,{min:0}],['High preload','kN',f2,{min:0}]],[
        [[f2,f1],'K is in the denominator. Increasing it at constant torque decreases tension.','inversion'],
        [[2*T/(d*(low+high)),2*T/(d*(low+high))],'The average nut factor erases the scatter. Evaluate the two endpoints separately.','uncertainty']],
      'Hold the torque and nominal diameter fixed. Increase only K.',
      `The low preload uses K = ${high}. The high preload uses K = ${low}.`,
      `At K = ${high}, F ≈ ${fmt(f1)} kN. Reducing K to ${low} raises the estimate to ${fmt(f2)} kN, even though the wrench has the same setting.`,
      {purpose:'interpretation'})
  },
  exit:({pick})=>{
    const L=pick(60,80,50), A=pick(36,48,50), x=pick(.075,.1,.05)
    const k=axial(200e9,A*1e-6,L/1000)
    const F=k*x/1e6
    return calc(
      `A tie bolt with a grip length of ${L} mm stretches uniformly by ${x} mm. Its effective area is ${A} mm² and E = 200 GPa. Infer the tension from the stretch.`,
      'kN',F,[
        [F*1000,'A calculation in N/mm² returns newtons. Convert the final force to kilonewtons.','scale'],
        [200*x/L,'Stress is force per area. Multiply by the effective section before reporting tension.','force-stress']],
      'The original grip length converts measured elongation to average strain.',
      'Use F = EAδ/L with E = 200 kN/mm².',
      `The axial stiffness is ${fmt(k/1e6)} kN/mm. A stretch of ${x} mm therefore corresponds to ${fmt(F)} kN.`,
      {min:0,label:'Bolt tension',assumptions:'A uniform elastic section represents the whole measured length. The temperature is fixed and the elongation is tensile.'})
  },
  transfer:twoApplications(({pick})=>{
    const k=pick(180,250,150), F=pick(15,18,12), settlement=pick(12,20,16)
    const loss=k*settlement/1000
    return calc(
      `A tie rod between rigid blocks has ${F} kN initial tension and ${k} kN/mm stiffness. A soft coating beds in by ${settlement} μm. The nut stays put. Find the remaining tension.`,
      'kN',F-loss,[
        [loss,'This is the change in force. Subtract the loss from the initial reading.','reference'],
        [F+loss,'The coating gets thinner. That gives the stretched rod room to contract.','sign'],
        [F,'The nut stays put relative to the thread, but the grip gets shorter.','compatibility']],
      'Shortening the stack lets the tensioned rod relax.',
      `The rod contracts by ${settlement/1000} mm. Multiply this by its stiffness for the force lost.`,
      `Settlement removes ${fmt(loss)} kN. The remaining tension is ${F} − ${fmt(loss)} = ${fmt(F-loss)} kN.`,
      {min:0,label:'Remaining tension',assumptions:'The blocks and seated coating are rigid except for the specified permanent thickness loss. Temperature is constant and the faces stay in contact.'})
  }, ({pick})=>{
    const initial=pick(14,10,18), growth=pick(32,45,24), bolt=pick(12,18,9), k=pick(160,150,200)
    const add=k*(growth-bolt)/1000
    return calc(
      `A preloaded bolt starts at ${initial} kN tension. During warmup the clamped stack grows ${growth} μm, while a free bolt would grow ${bolt} μm. Its axial stiffness is ${k} kN/mm. Find the new tension.`,
      'kN',initial+add,[
        [initial+k*growth/1000,'Some of the extra length comes from stress-free expansion of the bolt itself. Only the difference creates extra elastic strain.','thermal-strain'],
        [initial-add,'The stack grows more than the free bolt. Holding the ends against the stack stretches the bolt farther.','sign'],
        [add,'That is the tension increase. The initial tension still acts.','initial-condition']],
      'Compare the new head-to-nut distance with the length the heated bolt would choose without load.',
      'Deduct the free bolt growth from the imposed stack growth. Convert the remaining extension to millimeters before using stiffness.',
      `The additional elastic extension is ${growth-bolt} μm, giving ${fmt(add)} kN more tension. The total becomes ${fmt(initial+add)} kN. Equal free thermal growths would leave the preload unchanged.`,
      {label:'Warm tension',min:0,assumptions:'The stack imposes its thermal growth without elastic compression. Fixed nut, constant bolt stiffness, closed faces and no relaxation. All readings describe a teaching fixture.'})
  }),
  test1:({b,pick})=>{
    const k=pick(150,180,200), d=b?8:10, T=b?24:30, minimum=b?10:12, K=.2
    const initial=preloadBounds(T,K,0,d/1000).nominal/1000
    const allowance=(initial-minimum)*1000/k
    return calc(
      b?'The surface coating can settle after tightening. Use the test record to find the largest thickness loss that still leaves the required bolt tension.':
        `An installation uses ${T} N·m on a bolt of nominal diameter ${d} mm with K = 0.20. Bolt stiffness is ${k} kN/mm. Find the greatest permanent settlement that still leaves at least ${minimum} kN of tension.`,
      'μm',allowance,[
        [initial*1000/k,'That settlement would use up the entire installed stretch. Some stretch must remain to maintain tension.','preload'],
        [minimum*1000/k,'That is the stretch needed after settlement. Find how much of the installed stretch can be lost.','reference'],
        [allowance/1000,'This length is in millimeters. Convert to micrometers or include the length unit.','prefix']],
      'Start with the installed tension estimated from the tightening torque. Only the excess over the minimum can be lost.',
      'Use F₀ = T/(Kd). Divide the permissible tension loss by bolt stiffness to find the allowed shortening.',
      `The initial tension is ${T}/(0.20 × ${d}) = ${fmt(initial)} kN. Settlement can remove ${fmt(initial-minimum)} kN. At ${k} kN/mm this permits ${fmt(allowance)} μm of permanent shortening.`,
      {label:'Settlement limit',min:0,assumptions:'The nut stays fixed. The grip is rigid except for permanent coating settlement. The elastic bolt shortens by the same amount. Use the stated nut factor without scatter.',...(b?{figure:table(['Trial quantity','Value'],[['Nominal diameter',d+' mm'],['Bolt stiffness',k+' kN/mm'],['Torque',T+' N·m'],['K','0.20'],['Required tension',minimum+' kN']],'Installation record for a coated fixture.')}:{})})
  },
  test2:({b,pick})=>{
    const d=pick(10,12,8), Fmin=b?10:12, Fmax=b?16:20, low=b?.18:.16, high=b?.25:.22
    const a=Fmin*d*high, z=Fmax*d*low
    return vector(
      b?'Set lower and upper torque limits that keep every preload inside the listed band. Give the widest permissible interval.':
        `The bolt diameter is ${d} mm. K ranges from 0.16 to 0.22 and the tension must stay between 12 and 20 kN. Find the full torque interval that works for every K.`,
      [['Lower torque','N·m',a,{min:0}],['Upper torque','N·m',z,{min:0}]],[
        [[Fmin*d*low,Fmax*d*high],'This pairs both ends in the same direction. The worst low tension occurs at the largest K.','uncertainty'],
        [[Fmin*d*(low+high)/2,Fmax*d*(low+high)/2],'The mean nut factor leaves both tails unchecked.','uncertainty']],
      'Identify which surface condition requires the greatest torque to achieve the minimum tension.',
      `The lower limit must deliver ${Fmin} kN at K = ${high}. The upper limit must stay within ${Fmax} kN at K = ${low}.`,
      `T ≥ ${high} × ${Fmin} × ${d} = ${fmt(a)} N·m and T ≤ ${low} × ${Fmax} × ${d} = ${fmt(z)} N·m. The overlap covers both extremes.`,
      {purpose:'model',...(b?{figure:table(['Diameter','K range','Required tension'],[[d+' mm','0.18–0.25','10–16 kN']],'Installation limits for the classroom fixture.')}:{})})
  },
  mixed:twoApplications(({b})=>many(
    `An operator wants to transfer a torque calibration to a new batch of ${b?'coated washers':'plated screws'}. Which observations would directly check the resulting preload?`,
    ['A calibrated force washer in a representative test stack','Elastic stretch measured over a section of known stiffness'],
    [['Another torque wrench reads the same final torque.','Two agreeing wrenches can share the same unknown conversion from torque to tension.','friction'],
     ['The two batches have the same nominal thread diameter.','The diameter is one factor. The coefficient can change when the surface treatment changes.','factor']],
    'Seek an independent measurement along the bolt axis.',
    'One instrument measures force. The other gives force after multiplying deformation by stiffness.',
    'A representative force measurement and a calibrated stretch measurement each test the tension estimate. Matching torque or size alone cannot check the new friction conditions.',
    {purpose:'model'}), ()=>many(
    'A torque-controlled fixture must hit the same nominal tension after a hardware change. Which changes alone increase the torque predicted by T = KFd?',
    ['A larger measured nut factor K','A larger nominal thread diameter d'],
    [['A longer elastic length at the same K and d','That increases extension at a given force. Length does not enter this empirical torque estimate.','stiffness'],
     ['A lower K after a coating change','The torque scales directly with K at the specified tension.','inversion']],
    'Hold F fixed and compare each product with the original one.',
    'Compare the ratios Knew/Kold and dnew/dold one at a time.',
    'Increasing K or d raises the predicted torque for fixed tension. The estimate still needs calibration if the coating or hardware changes.',
    {purpose:'model'})),
  exam:({pick})=>{
    const d=pick(10,8,12), F=pick(14,16,12), K=pick(.18,.22,.16), T=K*d*F
    return calc(
      `The fixture reads ${F} kN of tension at ${fmt(T)} N·m on a bolt of diameter ${d} mm. Infer the dimensionless nut factor for this trial.`,
      '',K,[
        [1/K,'That ratio increases as more tension appears per unit torque. K describes torque per force–diameter product.','inversion'],
        [2*K,'The calibration is based on nominal diameter, even though a single force moment uses a radius.','radius'],
        [1000*K,'Use newtons with meters or kilonewtons with millimeters. Both products equal N·m.','scale']],
      'Torque and the product of tension and nominal diameter have matching dimensions.',
      'Divide measured torque by Fd to isolate K.',
      `The force–diameter product is ${F*d} N·m. K = ${fmt(T)}/${F*d} = ${K}. One run cannot establish a scatter band.`,
      {label:'Nut factor',min:0})
  },
})


const bolted='https://ntrs.nasa.gov/citations/19930003224'
const axialJoint='One concentric elastic joint. C is the fraction of an added separating force taken by the bolt while the faces touch. Report tension and remaining compression as positive magnitudes. Ignore prying and any transverse load unless specified.'
const contact=book(bolted,axialJoint,{
  diagnostic:({pick})=>{
    const preload=pick(12,9,16)
    return one(
      `A bolt is tightened to ${preload} kN tension. With no service load, what compressive force acts across the joint interface?`,
      `${preload} kN`,[
        ['Zero','The bolt already pulls the members together before an external load arrives.','preload'],
        [`${2*preload} kN`,'The head and nut act at opposite ends. Isolate one member to avoid counting the same load path twice.','boundary'],
        [`${preload/2} kN`,'The same force passes through both members in series. The force does not split between them.','series']],
      'Isolate the top clamped member and include the bolt head force.',
      'Balance the head force with compression on the interface.',
      `The bolt pulls with ${preload} kN. The faces push back with ${preload} kN. These forces balance before the outside pull begins.`)
  },
  concept:({pick})=>{
    const C=pick(.2,.3,.4)
    return one(
      `A joint remains closed as the outside pull rises by 1 kN. C = ${C}. What happens to the rest of the load after the bolt takes ${C} kN?`,
      `Compression falls by ${fmt(1-C)} kN.`,[
        [`Compression rises by ${fmt(1-C)} kN.`,'A separating force reduces the squeeze between faces.','sign'],
        ['Compression stays constant.','Extra bolt tension alone would account for only a fraction of the new external load.','equilibrium'],
        [`Compression falls by ${C} kN.`,'The bolt fraction goes to extra tension. The complementary fraction comes from relieving compression.','load-share']],
      'Opening the joint slightly lets the compressed members spring back.',
      'The difference between bolt tension and remaining compression must increase by the whole outside pull.',
      `Bolt tension rises by ${C} kN. Releasing ${fmt(1-C)} kN of compression accounts for the remaining increase in separating force.`)
  },
  apply:practiceRetake(({pick})=>{
    const P=pick(12,15,10), C=pick(.25,.2,.3), F=pick(8,10,6)
    const {bolt,clamp}=joint(P*1000,C,F*1000)
    return vector(
      `The gearbox mount starts with ${P} kN of preload. A separating pull of ${F} kN acts with C = ${C}. Find the bolt tension and remaining clamp force.`,
      [['Tension','kN',bolt/1000,{min:0}],['Clamp','kN',clamp/1000,{min:0}]],[
        [[P+F,P],'The whole increment would reach the bolt only after contact opens. Check the change in compression.','load-share'],
        [[C*F,(1-C)*F],'The first value is the increase in bolt tension. Add it to the installed tension. Check the remaining compression separately.','preload'],
        [[P+C*F,P-C*F],'The fraction that relieves compression is 1 − C. Check that tension minus clamp equals the outside pull.','load-share'],
        [[P+C*F,0],'The installed tension already compressed the members before the pull began. Check how much of that compression the pull relieves.','preload']],
      'Start with equal bolt tension and member compression.',
      'Increase tension by CF and reduce compression by (1 − C)F. Stop if compression reaches zero.',
      `The bolt now carries ${P} + ${fmt(C*F)} = ${fmt(bolt/1000)} kN. The faces retain ${P} − ${fmt((1-C)*F)} = ${fmt(clamp/1000)} kN. The difference is ${F} kN, as required.`)
  },({b})=>{
    const load=b?22:7,C=b?.2:.3,variation=.05,required=b?5.5:1.85,maximum=b?32:12.35
    const low=(required+(1-C)*load)/(1-variation),high=(maximum-C*load)/(1+variation)
    const first=Math.ceil(low),last=Math.floor(high)
    const clamp=(setting:number)=>joint(1000*setting*(1-variation),C,load*1000).clamp/1000
    const tension=(setting:number)=>joint(1000*setting*(1+variation),C,load*1000).bolt/1000
    return design(
      `A single tie bolt holds a filter cap against its seal. The service pull is ${load} kN and C = ${C}. Installation can leave the actual preload 5% above or below the setting. Choose a whole-kilonewton setting that keeps at least ${required} kN on the seal and at most ${maximum} kN in the bolt throughout that range.`,
      'mount',[load,C,variation,required,maximum],[slider('Nominal preload','kN',5,28,1,7)],[first],[
        [[first-1],`At nominal preload the seal would pass. At the low end only ${fmt(clamp(first-1))} kN remains on it. Include the installation spread.`,'uncertainty'],
        [[last+1],`The seal stays compressed. At the high end the bolt carries ${fmt(tension(last+1))} kN. Check the tension limit too.`,'constraint']],
      'Check the seal on a lightly tightened cap and the bolt on a heavily tightened one.',
      'For setting S the least remaining clamp is 0.95S − (1 − C)F while the joint stays closed. Find the greatest tension from 1.05S + CF.',
      `The seal needs S ≥ (${required} + ${fmt((1-C)*load)}) / 0.95 = ${fmt(low)} kN. The bolt requires S ≤ (${maximum} − ${fmt(C*load)}) / 1.05 = ${fmt(high)} kN. Any whole setting from ${first} through ${last} kN works. At ${first} kN the lowest clamp is ${fmt(clamp(first))} kN and the greatest tension is ${fmt(tension(first))} kN.`,
      {purpose:'calculation'})
  }),
  debug:({pick})=>{
    const P=pick(9,12,15), F=pick(16,20,24), C=.25, estimate=P+C*F
    return calc(
      `A worksheet extrapolates the closed-joint line to a negative clamp force. Preload is ${P} kN, C = 0.25 and the pull is ${F} kN. Correct the bolt tension after the faces lift apart.`,
      'kN',joint(P*1000,C,F*1000).bolt/1000,[
        [estimate,'The closed-joint line crosses zero compression before this load. It no longer describes the final state.','contact'],
        [P+F,'Once the faces open, no compressive reaction remains to balance an added preload term.','preload'],
        [P/.75,'That is the load at first separation. The pull continues to increase.','threshold']],
      'Isolate one half of the open joint. Remove the interface reaction.',
      'After separation only the bolt can oppose the outside pull.',
      `Contact ends at ${fmt(P/.75)} kN. At ${F} kN the clamp force is zero and the bolt must carry ${F} kN by itself.`,
      {label:'Tension',min:0,purpose:'model'})
  },
  exit:({pick})=>{
    const P=pick(12,9,16), C=pick(.25,.4,.2)
    const F=joint(P*1000,C,0).threshold/1000
    return calc(
      `A pull test begins at preload ${P} kN with C = ${C}. What external load first brings the contact pressure to zero in the uniform spring model?`,
      'kN',F,[
        [P,'Some of the pull adds tension to the bolt. Only the remainder unloads the faces.','load-share'],
        [P/C,'C multiplies the increment of bolt tension. Use the other fraction for the decrease in compression.','load-share'],
        [P*(1-C),'Reaching zero compression takes a pull greater than the initial preload for positive C.','inversion']],
      'Write the remaining compression as a function of the applied pull.',
      `Set ${P} − ${fmt(1-C)}F equal to zero.`,
      `F = ${P}/${fmt(1-C)} = ${fmt(F)} kN. At that point the bolt tension also equals ${fmt(F)} kN.`,
      {min:0,label:'Opening load'})
  },
  transfer:twoApplications(({pick})=>{
    const A=pick(5000,8000,10000), C=pick(.2,.25,.3), P=pick(8,10,12), needed=2
    const p=(P-needed)*1000/((1-C)*A)
    return calc(
      `In a tabletop pressure cell, a single tie holds a lid over a projected area of ${A} mm². Initial squeeze is ${P} kN and C = ${C}. Find the highest gauge pressure that leaves at least ${needed} kN on the seal.`,
      'MPa',p,[
        [P*1000/((1-C)*A),'That is the pressure for complete unloading. The exercise requires some compression to remain.','constraint'],
        [(P-needed)*1000/A,'Only part of the pressure thrust relieves the seal. The tie stretches and takes the remaining share.','load-share'],
        [p/1000,'Pressure in MPa corresponds to N/mm². Convert the force before dividing by area.','scale']],
      'The pressure difference pushes the lid upward over its projected area.',
      `The seal can lose ${P-needed} kN of squeeze. Set (1 − C)pA equal to that loss in newtons.`,
      `The allowed thrust is ${P-needed}/${fmt(1-C)} = ${fmt((P-needed)/(1-C))} kN. Over ${A} mm² this gives ${fmt(p)} MPa gauge. The model omits leakage and local lid bending.`,
      {min:0,label:'Gauge pressure',assumptions:'Classroom model of a rigid lid with uniform pressure, a central load path and a specified spring fraction. Atmospheric pressure acts outside. The seal criterion is fictional.'})
  }, ({pick})=>{
    const pull=pick(38,60,48), initial=pick(10,12,8), C=pick(.2,.25,.3), keep=pick(2,3,2)
    const n=Math.ceil((1-C)*pull/(initial-keep))
    return calc(
      `A rigid flange uses identical bolts at ${initial} kN preload each. A central pull of ${pull} kN divides equally among them. With C = ${C}, what minimum number of bolts leaves at least ${keep} kN of clamp per bolt?`,
      'bolts',n,[
        [n-1,'This arrangement gives each bolt a larger share of the pull. Check the remaining clamp per bolt against the stated minimum.','rounding'],
        [Math.ceil(pull/(initial-keep)),'Only part of each external load share relieves compression. The remainder increases bolt tension.','load-share'],
        [Math.ceil(C*pull/(initial-keep)),'C is the bolt’s share of each added load. Use the complementary share for the loss of compression.','load-share']],
      'Divide the central pull equally among n bolts before evaluating one joint region.',
      `Require ${initial} − (1 − ${C}) × ${pull}/n ≥ ${keep}. Find the first whole count that meets this condition.`,
      `Each bolt may lose at most ${initial-keep} kN of clamp. The pull relieves ${fmt((1-C)*pull)} kN in total before separation. Dividing and rounding upward gives ${n} bolts, each with ${fmt(initial-(1-C)*pull/n)} kN left. With ${n-1}, the model misses the required minimum.`,
      {label:'Bolt count',min:1,rel:0,abs:0,assumptions:'Ideal equal-load spring model, no eccentricity or prying. C is the fraction of each pull share that increases bolt tension while closed. Only residual compression enters this exercise.'})
  }),
  test1:({b,pick})=>{
    const P=pick(10,12,14), F=b?10:8, rise=b?pick(3,4,2):pick(2,1,3), relieved=F-rise, C=rise/F
    return calc(
      b?'Infer the closed-joint load fraction C from the bolt load cell.':
        `At zero pull, the clamp reads ${P} kN. Under an 8 kN pull the clamp reads ${P-relieved} kN. The faces stay together. Find C.`,
      '',C,[
        [1-C,'The amount of compression released per added load is 1 − C. Bolt tension increases by the complementary share.','load-share'],
        [b?rise/(P+rise):relieved/P,'The change in force must be divided by the applied pull increment. The readings include the initial preload.','reference']],
      'Use the change in a single instrument reading and compare it with the pull increment.',
      b?'Bolt tension rises by CF. Subtract the initial preload before dividing.':'Clamp drops by (1 − C)F. Subtract the observed drop fraction from one.',
      b?`Bolt tension rises by ${rise} kN over ${F} kN of pull. C = ${rise}/${F} = ${C}.`:`Clamp falls by ${relieved} kN over ${F} kN of pull. The bolt takes ${F} − ${relieved} = ${rise} kN, so C = ${rise}/${F} = ${C}.`,
      {label:'Load fraction',min:0,max:1,...(b?{figure:table(['External pull (kN)','Bolt reading (kN)'],[[0,P],[F,P+rise]],'Closed joint with a load cell in series with the bolt.')}:{})})
  },
  test2:({b,pick})=>{
    const load=b?pick(16,18):pick(12,10), limit=b?pick(24,28):pick(21,16), minimum=b?pick(3,4):2, feasible=b?pick(17,20):pick(14,12)
    return design(
      b?'Set a nominal preload that meets both limits across the full scatter band on this fixture.':
        `Select a preload for a ${load} kN pull and C = 0.25. Actual preload can differ from nominal by ±10%. Keep at least ${minimum} kN of compression and at most ${limit} kN of bolt tension.`,
      'mount',[load,.25,.1,minimum,limit],[slider('Nominal preload','kN',8,24,1,10)],[feasible],[
        [[10],'The preload at the low end of the band can let the joint lose too much compression.','uncertainty'],
        [[load===18?24:20],'Check the high end of the installation range against the bolt tension limit.','constraint']],
      'Check the least compression at low preload and the greatest bolt tension at high preload.',
      `For nominal setting P, require 0.90P − ${load*.75} ≥ ${minimum} and 1.10P + ${load*.25} ≤ ${limit}, in kN.`,
      `Any whole setting from ${Math.ceil((minimum+.75*load)/.9)} through ${Math.floor((limit-.25*load)/1.1)} kN works. At ${feasible} kN nominal, minimum squeeze is ${fmt(.9*feasible-.75*load)} kN and maximum bolt tension is ${fmt(1.1*feasible+.25*load)} kN.`,
      {version:2,...(b?{figure:table(['Pull','C','Scatter','Least clamp','Bolt limit'],[[load+' kN','0.25','±10%',minimum+' kN',limit+' kN']],'Symmetric scatter around the nominal setting.')}:{})})
  },
  mixed:({pick})=>{
    const P=pick(9,12,15), step=P/1.5
    const xs=[0,step,2*step,3*step], force=xs.map(x=>joint(P*1000,.25,x*1000).bolt/1000)
    return sketch(
      `Trace bolt tension as the separating load rises. Start with ${P} kN preload and C = 0.25. Use both sides of the point where the faces lose contact.`,
      'Pull (kN)',xs,'Bolt tension','kN',force,[
        [xs.map(x=>P+x*.25),'That slope requires a compressive reaction. Change slope once the contact force falls to zero.','contact'],
        [xs.map(x=>x),'At zero outside pull the bolt already has tension. The two quantities coincide only after opening.','preload']],
      'The line starts at the installed tension. Watch for the point at which bolt force equals the applied pull.',
      `The faces open at ${2*step} kN. Before that point use ${P} + 0.25F. Beyond it the bolt alone carries F.`,
      `The tension readings are ${force.join(', ')} kN. The slope increases from a quarter to one when the compressed members stop unloading.`,{min:0})
  },
  exam:examRetake(({b})=>one(
    `On a ${b?'motor foot':'bearing pedestal'}, a load applied beyond the bolt line lifts one edge while the opposite edge stays pressed down. Which model can examine this observation?`,
    'A bending plate with an offset force and contact that can open locally',
    [['One axial spring pair with a higher fitted preload','One average compression cannot represent simultaneous opening and contact at different positions.','boundary'],
     ['A rigid assembly with both edges constrained against lift','A vertical restraint at the lifting edge rules out the motion being investigated.','constraint'],
     ['A friction-only slider with constant normal force','The evidence concerns normal separation and a moment. A sliding law leaves that load path unspecified.','contact']],
    'The two edges of the same foot have different normal displacements.',
    'Represent the moment from the offset load and allow the pressure distribution to change.',
    'An offset pull bends or rotates the foot. A model with deformable geometry and contact that carries compression only can show one edge lifting while the other still bears.',
    {purpose:'model',assumptions:'An eccentric service load acts on an initially compressed interface. The recorded edge motions are simultaneous.'}), ()=>one(
    'A thin pressure cover seals around a perimeter gasket. The total bolt tension exceeds the total separating force, yet a sensor shows a local pressure drop between neighboring bolts. What calculation directly tests the sealing concern?',
    'Find the contact-pressure distribution along the gasket.',
    [['Compare the sum of all bolt forces with the separating load again.','The global check permits load to concentrate near the bolts while a short span loses contact pressure.','local-global'],
     ['Replace the gasket by a rigid surface and suppress any gap.','A permanently tied contact removes the possible opening that the model needs to test.','boundary'],
     ['Use the mean bolt tension as the contact pressure everywhere.','Pressure requires force per unit area. The local area and distribution both matter for sealing.','dimension']],
    'The reading comes from one location midway between fasteners.',
    'Account for cover bending and gasket compression between the bolt locations. Compare the local minimum with the required pressure.',
    'The force sum constrains the integral of the contact pressure. A flexible cover and compressible gasket can still have low-pressure regions between bolts. The distribution tests the local requirement.',
    {purpose:'model',assumptions:'An elastic cover and compressible gasket can deform locally. Steady separating pressure acts on the cover. The exercise concerns local seal pressure.'})),
})


const fatigue=book('https://digital.library.unt.edu/ark:/67531/metadc899202/m1/31/',
  'Use the stated uniaxial stress history. Tension is positive. Each exercise is a simplified fatigue comparison. Actual life depends on load sequence, local geometry, environment and material scatter.',{
  diagnostic:({pick})=>{
    const lo=pick(40,20,60), hi=pick(160,180,200)
    return calc(
      `A strain gauge indicates a repeated stress between ${lo} and ${hi} MPa. Find the alternating stress amplitude.`,
      'MPa',(hi-lo)/2,[
        [hi-lo,'That is the excursion from trough to peak. Amplitude is the excursion from the midline.','range'],
        [(hi+lo)/2,'That value locates the center of the cycle. Measure from the center to a peak.','mean'],
        [hi,'The cycle never reaches an equally large compressive peak. Measure from the actual midline.','reference']],
      'Mark the midpoint between the two readings.',
      'Take half the peak-to-trough range.',
      `The stress swings through ${hi-lo} MPa. It moves ${(hi-lo)/2} MPa on either side of the mean.`,
      {label:'Amplitude',min:0})
  },
  concept:({b})=>match(
    `Classify the stress histories of three ${b?'drive links':'hinge pins'} by the signs at their extrema.`,
    [[`−${b?70:80} to +${b?70:80} MPa`,'Fully reversed'],[`0 to +${b?120:90} MPa`,'From zero to tension'],[`+${b?35:40} to +${b?95:110} MPa`,'Tensile throughout']],
    'A fully reversed cycle crosses zero and reaches equal magnitudes on both sides.',
    'Read the minimum before comparing the peak stresses.',
    'Look for equal opposite extremes, a minimum of zero or a positive minimum.',
    'Equal opposite extremes center the cycle on zero. A zero trough unloads completely. A positive trough leaves the member in tension throughout.'),
  apply:({pick})=>{
    const lo=pick(60,40,80), hi=pick(240,220,260), Se=200, Su=600
    const {mean,amplitude}=stressCycle(lo*1e6,hi*1e6)
    const U=goodman(mean,amplitude,Se*1e6,Su*1e6)
    return calc(
      `A link cycles from ${lo} to ${hi} MPa. Evaluate the Goodman sum σₐ/Sₑ + σₘ/Sᵤ using an exercise fatigue strength of ${Se} MPa and ultimate strength of ${Su} MPa.`,
      '',U,[
        [U+amplitude/(Se*1e6),'The alternating term uses half the stress range. Using the full range doubles that term.','range'],
        [amplitude/(Se*1e6),'The link also carries a tensile mean stress. Include its contribution to the sum.','mean'],
        [1/U,'That is the load multiplier to reach unity under proportional scaling. Report the current sum.','inversion']],
      'Center the two extreme stresses and find the swing around that center.',
      `Divide the amplitude by ${Se} MPa and the mean by ${Su} MPa, then add the dimensionless terms.`,
      `Amplitude is ${amplitude/1e6} MPa and mean is ${mean/1e6} MPa. The sum is ${amplitude/1e6}/${Se} + ${mean/1e6}/${Su} ≈ ${fmt(U)}. This number alone cannot establish service life.`,
      {label:'Goodman sum',min:0})
  },
  debug:({pick})=>{
    const peak=pick(120,100,150), r=pick(-.5,-.2,-.4), lo=peak*r
    return vector(
      `A report lists a peak of +${peak} MPa and R = σmin/σmax = ${r}. The exported minimum lost its minus sign. Recover mean stress and amplitude.`,
      [['Mean stress','MPa',(peak+lo)/2],['Amplitude','MPa',(peak-lo)/2,{min:0}]],[
        [[(peak-lo)/2,(peak+lo)/2],'The negative ratio places the lower peak in compression. Retain its sign in both calculations.','sign'],
        [[(peak+lo)/2,peak-lo],'The first value locates the midline. The second must measure only half the range.','range']],
      'Use the signed ratio to recover the minimum stress before averaging.',
      `σmin = ${r} × ${peak} MPa. Add the extrema for twice the mean and subtract them for twice the amplitude.`,
      `The minimum is ${lo} MPa. The center is ${(peak+lo)/2} MPa and the amplitude is ${(peak-lo)/2} MPa. Subtracting the amplitude from the mean reproduces the negative trough.`,
      {purpose:'interpretation'})
  },
  exit:({pick})=>{
    const A=pick(40,50,60), preload=pick(10,12,14), lo=pick(2,4,2), hi=pick(10,12,16), C=.25
    const a=joint(preload*1000,C,lo*1000), z=joint(preload*1000,C,hi*1000)
    return calc(
      `A mount stays clamped at ${preload} kN initial preload. The pull cycles from ${lo} to ${hi} kN. C = 0.25 and bolt area is ${A} mm². Find the nominal alternating bolt stress.`,
      'MPa',(z.bolt-a.bolt)/(2*A),[
        [(hi-lo)*1000/(2*A),'The full outside force swing reaches the bolt only in the open regime. The faces here stay together.','load-share'],
        [(z.bolt-a.bolt)/A,'This is the full stress excursion. Divide by two to find amplitude.','range'],
        [z.bolt/A,'The peak includes the constant preload. Subtract the trough to isolate the cyclic part first.','preload']],
      'While contact lasts, the bolt takes one quarter of each change in pull.',
      'Multiply the external load range by C and divide by twice the bolt area.',
      `Bolt force moves from ${fmt(a.bolt/1000)} to ${fmt(z.bolt/1000)} kN. The half-range is ${(z.bolt-a.bolt)/2} N. Over ${A} mm² that gives ${fmt((z.bolt-a.bolt)/(2*A))} MPa.`,
      {label:'Alternating stress',min:0})
  },
  transfer:twoApplications(({pick})=>{
    const a=pick(110,90,100), offset=pick(40,25,35), Su=pick(480,540,600)
    return calc(
      `A flexure sees ±${a} MPa before assembly. A constant installation bend adds ${offset} MPa tensile stress. In a linear Goodman comparison with Sᵤ = ${Su} MPa, how much does the dimensionless sum increase?`,
      '',offset/Su,[
        [a/Su,'The oscillating part already existed. Compare the cycle centers before and after installation.','reference'],
        [2*offset/Su,'Both extrema rise by the same amount, so their average rises by that amount once.','mean'],
        [0,'The range stays fixed. The mean term changes when both extrema shift upward.','mean']],
      'Write both extrema after adding the steady bending stress.',
      'The amplitude cancels in the difference. Only the change in σₘ/Sᵤ remains.',
      `The new extremes are ${offset-a} and ${offset+a} MPa. Amplitude remains ${a} MPa, while mean rises by ${offset} MPa. The sum increases by ${offset}/${Su} ≈ ${fmt(offset/Su)}.`,
      {label:'Increase',min:0})
  }, ({pick})=>{
    const mean=pick(120,180,150), Su=pick(600,720,500), Se=pick(200,240,160), limit=pick(.7,.8,.75)
    const amplitude=Se*(limit-mean/Su)
    return calc(
      `A leaf spring carries mean stress ${mean} MPa. For this comparison, fatigue strength is ${Se} MPa and ultimate strength ${Su} MPa. The team limits σₐ/Sₑ + σₘ/Sᵤ to ${limit}. What is the largest full stress range it permits?`,
      'MPa',2*amplitude,[
        [amplitude,'This is the distance from the mean to one peak. The specified range extends from minimum to maximum.','range-amplitude'],
        [2*Se*limit,'The tensile mean already uses some of the comparison limit. Subtract its contribution before sizing the range.','mean-stress'],
        [2*Se*(1-mean/Su),'This reaches a sum of one. The exercise specifies a lower target.','constraint']],
      'Determine the portion of the allowed index already consumed by the tensile mean.',
      'Multiply the remaining index by the fatigue strength to obtain amplitude. The full range is twice the amplitude.',
      `The mean term is ${fmt(mean/Su)}. That leaves ${fmt(limit-mean/Su)} for the alternating term, or ${fmt(amplitude)} MPa amplitude. The corresponding full range is ${fmt(2*amplitude)} MPa, centered at ${mean} MPa.`,
      {label:'Full stress range',min:0})
  }),
  test1:({b,pick})=>{
    const s=pick(180,160,200), m=b?180:120, u=b?600:480
    return calc(
      b?'For the listed positive mean stress, find the greatest alternating stress on or below the exercise’s linear Goodman boundary.':
        `An exercise sets σₐ/${s} + σₘ/480 ≤ 1, with stresses in MPa. The mean stress stays at 120 MPa. Find the largest permitted amplitude.`,
      'MPa',s*(1-m/u),[
        [s,'This is the intercept at zero mean stress. The specified tensile mean takes part of the allowance.','mean'],
        [s*m/u,'This is the reduction from the zero-mean amplitude. Subtract it from the intercept.','reference'],
        [u-m,'The two axes have different intercepts. Scale the available fraction by the alternating strength.','inversion']],
      'Place the working point on the boundary at its given mean stress.',
      'Use σₐ = Sₑ(1 − σₘ/Sᵤ).',
      `The mean contribution is ${m}/${u} = ${fmt(m/u)}. The remaining fraction of ${fmt(1-m/u)} permits an amplitude of ${fmt(s*(1-m/u))} MPa under the stated rule.`,
      {label:'Maximum amplitude',min:0,...(b?{figure:table(['Sₑ (MPa)','Sᵤ (MPa)','Mean (MPa)'],[[s,u,m]],'Use σₐ/Sₑ + σₘ/Sᵤ ≤ 1 for the stated exercise.')}:{})})
  },
  test2:({b,pick})=>{
    const F=pick(19,20,22), P=b?12:9, C=.25, area=b?60:50
    const lo=joint(P*1000,C,0), hi=joint(P*1000,C,F*1000)
    return calc(
      b?'The pull cycles between the first and last readings in this mount log. Find the nominal alternating stress in the bolt.':
        `The pull on a 50 mm² bolt cycles from zero to ${F} kN. Preload is 9 kN and C = 0.25. The faces can separate. Find the bolt stress amplitude.`,
      'MPa',(hi.bolt-lo.bolt)/(2*area),[
        [F*1000*C/(2*area),'Check the clamp at the peak pull before using C across the full cycle.','contact'],
        [F*1000/(2*area),'The bolt already carries preload when the external pull returns to zero.','preload'],
        [(hi.bolt-lo.bolt)/area,'The stress range spans twice the alternating amplitude.','range']],
      'Check the state of contact independently at each end of the cycle.',
      `Contact ends at ${fmt(P/.75)} kN of pull. Above that load the bolt carries the whole pull.`,
      `At zero pull the bolt carries ${P} kN. At the peak it carries ${F} kN because the joint has opened. Amplitude is ${1000*(F-P)}/(2 × ${area}) ≈ ${fmt(1000*(F-P)/(2*area))} MPa.`,
      {label:'Amplitude',min:0,assumptions:axialJoint,...(b?{figure:table(['Pull (kN)','Area (mm²)','Preload (kN)','C'],[[0,area,P,C],[F,area,P,C]],'One elastic cycle. The faces can separate.')}:{})})
  },
  mixed:({pick})=>{
    const limit=pick(1000000,500000,800000), lower=limit/2, upper=limit*2
    return one(
      `Three simulated fatigue coupons ran under one stress amplitude. Which conclusion follows from this log?`,
      `The third specimen survived at least ${upper} cycles.`,[
        [`The third specimen failed at ${upper} cycles.`,'The rig stopped while the specimen was intact. The record contains no failure event for this test.','censoring'],
        [`Mean life equals ${fmt((lower+limit+upper)/3)} cycles.`,'An intact specimen contributes a lower bound. Its exact lifetime is unknown.','uncertainty'],
        ['The amplitude is below a fatigue limit for every specimen.','Two specimens broke at the same test amplitude.','evidence']],
      'Compare the reason each run ended with the counter reading.',
      'A run stopped by the operator while the part is intact has a lower bound on life.',
      `The third test ended at ${upper} cycles with no fracture observed. Its failure time could be much later. The two fractures show that this stress level did cause failures.`,
      {purpose:'interpretation',figure:table(['Specimen','Cycles','Stop reason'],[['A',lower,'Fracture'],['B',limit,'Fracture'],['C',upper,'Operator stop, intact']],'Simulated constant-amplitude tests on nominally identical coupons.')})
  },
  exam:examRetake(({b})=>one(
    `A ${b?'pump shaft':'roller axle'} spins under a fixed downward transverse load. At one stationary cross section the bending moment is steady. What does a material point on the rotating outer surface experience from bending alone?`,
    'Alternating tension and compression each turn',
    [['Constant tensile stress because the applied load is steady','The point rotates through both sides of the bending axis. Track it through half a turn.','reference'],
     ['Zero bending stress because the cross section is circular','Circular symmetry keeps the bending stiffness constant. The surface point can still be far from the neutral axis.','geometry'],
     ['Steady shear stress set by the bending moment','The bending contribution at a fiber is a normal stress. Torsion would supply a different component.','model']],
    'Mark a point at the top of the shaft and follow it to the bottom.',
    'The distance from the neutral axis changes sign once the point moves to the opposite side.',
    'At one extreme the marked fiber is in tension. Half a turn later it is in compression. A steady load in the room gives a reversing bending stress in the rotating material.',
    {assumptions:'Straight circular shaft under a bending moment fixed in space. Elastic small-deflection bending. Ignore axial force, torsional stress and residual stresses.'}), ()=>one(
    'A tie rod holds a constant axial tension throughout every machine cycle. The rod does not bend or rotate. What does the ideal axial stress history contain?',
    'A tensile mean and zero alternating stress.',
    [['A zero mean and a nonzero alternating stress.','That history would cross from tension to compression. The specified load never changes sign.','mean'],
     ['Equal mean and alternating stresses.','Equal positive values would imply a minimum stress of zero. This tie stays loaded.','range'],
     ['A nonzero alternating stress equal to half the fixed tension divided by area.','Half-range uses the difference between the maximum and minimum stresses. Both are equal here.','amplitude']],
    'Write the two extreme tensile stresses from one cycle.',
    'Their average is the mean. Half their difference is the amplitude.',
    'The maximum and minimum both equal F/A. The mean is F/A and the alternating stress is zero. A repeated machine motion alone need not cycle every component’s stress.',
    {assumptions:'Constant force and cross section in a uniform elastic tie. Ignore thermal changes, vibration and load introduction effects.'})),
})

export default withChecks({'08-01':gearbox,'08-02':stretch,'08-03':contact,'08-04':fatigue} satisfies Chapter,checks,variations,reviews)
