import {driveList} from '../../books/design'
import {pages} from '../../books/editions'
import {readingLink} from '../../books/readingLink'
import type {AssemblyResult,Check,Observation} from './model'

export {assemblyTitle as title} from '../brief'

export const lead='The scanner is running at speed, but the image falls behind. Choose a shaft, pulley and bearings. Will your design still hold position when the cable pulls harder?'
export const scope='AX is a separate simulated assembly. Keep its readings with the matching trial. They cannot establish a result for D1 or the B series, including B3.'
export const brief=lead+' '+scope

/** Inputs and conventions only. These can be shown before the first attempt. */
export const givens=[
  {title:'The pass',text:'The head moves in +X at 50 mm/s. Trial 01 requires a steady pull of 30 N. In trial 02 the cable route raises the required pull to 36 N. Keep the same parts, speed and datum. Analyze each pass at steady speed, away from the ramps.'},
  {title:'The belt',text:'The pitch is 5 mm. Two parallel spans pull the pulley toward −X. A take-up keeps the return span at 50 N. The moving head clamps to the tight span. Under the net carriage pull, this span stretches like a 1,500 N/mm spring relative to the pulley. Assume no slip.'},
  {title:'The motor',text:'The motor turns eight times per pulley turn. The reducer delivers 80% of its mechanical input power. Count that loss once. The motor can supply up to 2.4 W and 0.115 N·m at either required speed. Both limits apply together. Neglect other drive losses.'},
  {title:'The shaft',text:'Measure along the shaft from pulley center O. The bearing centers A and B lie at 30 and 90 mm. Each housing can react in either radial direction and lets the shaft slope freely. A flexible coupling at 160 mm applies torque only. Ignore weight, shear deflection and stress concentrations.'},
  {title:'The steel',text:'Use a uniform solid round shaft with E = 200 GPa and G = 77 GPa. Yield strength is 240 MPa, ultimate tensile strength 450 MPa and the corrected endurance limit 100 MPa. The transverse load stays fixed in the housing as the shaft turns. Torque is steady.'},
  {title:'The bearing pair',text:'Both ball bearings have the selected bore and the same rating C at one million turns. Use 550 N for the light pair or 850 N for the heavy pair, per bearing. Assume rigid seats, rotating inner rings, no thrust and basic rating conditions. Rate each steady duty separately.'},
  {title:'The position reference',text:'Freeze the zero before tensioning. Check the same independent mark at X = 300.05 mm in 22 °C air. A shift of O in X moves the belt attachment by the same amount. At this mark, datum and trigger errors can also shift the image in either direction by up to 14 and 12 µm respectively. These bounds exclude the drive. Reserve 6 µm for the eventual comparison.'},
  {title:'The decision',text:'Keep absolute registration error within 80 µm. Require factors of at least 2 against yield and 1.5 against fatigue, and at least 12,000 h of basic rating life at each bearing. Fabrication points measure workshop effort. Prefer fewer points among choices with equivalent evidence.'},
]

export const designPrompts=[
  'Sketch the load at O. Which change could improve bearing life but increase shaft twist? Predict the consequence before calculating.',
  'Record the tooth count, shaft diameter and bearing pair. Carry one calculation from the cable pull to a reaction, then to a limit. Include signs, units and the reference for any displacement.',
  'Name the alternative you would set aside. Which margin or assumption drove your choice? Give a measurement that could overturn it.',
]

export const trialPrompts=[
  'Keep the same AX identifier. Predict which terms change with cable drag and which stay fixed. Commit to a result you could check at the independent mark.',
  'Compare the measured interval with the 80 µm limit. Separately, does the signed interval agree with the predicted range? State what each comparison establishes.',
  'Give a decision for this exact trial. Identify a plausible objection, a discriminating test and the earlier checks a revision would reopen. Keep a field-wide claim separate.',
]

export const rule:Record<Check,{title:string,criterion:string,why:string}>={
  power:{title:'Motor power',criterion:'At most 2.4 W',why:'The steady demand includes the reducer loss. A pass leaves startup, reversal and heating to separate checks.'},
  torque:{title:'Motor torque',criterion:'At most 0.115 N·m',why:'The motor must meet the torque limit at the speed set by the belt. The larger pulley needs more torque at the same pull.'},
  yield:{title:'First yield',criterion:'Factor ≥ 2',why:'Use simultaneous bending and torsion at the outer fiber above A. The smooth-shaft estimate omits local shoulders, keyways and assembly loads.'},
  fatigue:{title:'Repeated loading',criterion:'Factor ≥ 1.5',why:'Follow one rotating material point. Bending reverses every turn and torsion stays steady. The factor scales both stresses together.'},
  life:{title:'Bearing life',criterion:'Each L₁₀ ≥ 12,000 h',why:'Use the magnitude of each reaction. L₁₀ describes a population at the stated duty. A short successful trial cannot establish that life.'},
  position:{title:'Registration budget',criterion:'Guarded prediction ≤ 80 µm',why:'Count drive motion, datum, timing and one comparison reserve. A shortfall in a conservative budget calls for more evidence or a change.'},
}

type Step={text:string,math?:string}
type Reference={label:string,href:string}
export type Method={stage:'design'|'trial',title:string,steps:Step[],readings:Reference[]}
function study(term:1|2,number:number):Reference{
  const course='capstone'+term
  const item=driveList[course][number-1]
  return {
    label:'Design '+(term===1?'I':'II')+' · Week '+item.week+' · Shigley’s 11th ed. §'+item.section+' · '+pages(item),
    href:readingLink(course,item),
  }
}

export const method:Method[]=[
  {
    stage:'design',title:'Trace one turn of the pulley',
    steps:[
      {text:'Count z teeth of pitch p past a fixed point. Their total pitch length is the distance advanced in one turn. Use millimeters for p and mm/s for the head speed v. The factor 60 converts turns per second to rpm.',math:String.raw`2\pi r=zp,\qquad n_O=\frac{60v}{zp}`},
      {text:'The net pull F acts at pitch radius r. Convert r to meters for torque and v to m/s for power. The reducer trades eight motor turns for one pulley turn.',math:String.raw`T_O=Fr,\qquad n_m=8n_O`},
      {text:'With efficiency η = 0.80 the required input must replace the losses. As a check, multiply the motor torque by 2π times its revolutions per second. The result should be the same motor power.',math:String.raw`T_m=\frac{T_O}{8\eta},\qquad P_m=\frac{Fv}{\eta}`},
    ],readings:[study(1,1),study(1,5)],
  },
  {
    stage:'design',title:'Cut the shaft free',
    steps:[
      {text:'At O both forces point toward the return pulley. One acts above the axis and one below, so their torques oppose each other. Let S be the return tension, T the tight tension and Q the magnitude of the total transverse load.',math:String.raw`T-S=F,\qquad Q=T+S`},
      {text:'Take +X toward the driven pulley in the belt view. The belt acts on the shaft in −X. About A the load at O has arm a = 30 mm. The second bearing is b = 60 mm beyond A. Keep the reaction signs until you draw both arrows.',math:String.raw`aQ+bR_B=0,\qquad R_A+R_B=Q`},
      {text:'Cut immediately beside A. The largest bending moment magnitude is Qa. No transverse force acts between B and the coupling. Torque still crosses that length.'},
    ],readings:[study(1,7)],
  },
  {
    stage:'design',title:'Follow a mark on the rotating steel',
    steps:[
      {text:'Express both bending moment and pulley torque in N·mm here. With diameter d in mm, the outer-fiber stresses are in MPa. Bending peaks at A. Torsion is uniform along the ideal shaft.',math:String.raw`\sigma_b=\frac{32M}{\pi d^3},\qquad \tau=\frac{16T_O}{\pi d^3}`},
      {text:'At a peak of the bending cycle the surface sees both stresses. Compare their von Mises equivalent with yield strength Sᵧ.',math:String.raw`n_y=\frac{S_y}{\sqrt{\sigma_b^2+3\tau^2}}`},
      {text:'A marked fiber crosses from tension to compression every half-turn. Its alternating equivalent stress equals the peak bending stress. Its mean equivalent stress comes from steady torsion. Use the distortion-energy Goodman screen with corrected endurance Sₑ and ultimate strength Sᵤₜ.',math:String.raw`\frac{1}{n_f}=\frac{\sigma_b}{S_e}+\frac{\sqrt{3}\,\tau}{S_{ut}}`},
      {text:'This fatigue factor describes a proportional increase of both stress components. The cable change leaves the return tension fixed. Recalculate the components for that load.'},
    ],readings:[study(1,14),study(2,8),study(2,10)],
  },
  {
    stage:'design',title:'Convert turns into service hours',
    steps:[
      {text:'Take the magnitude of one bearing reaction as its equivalent radial load P. The ball-bearing exponent is three. First find the rated revolutions, then divide by the turns per hour of the output shaft.',math:String.raw`L_{10h}=\frac{10^6}{60 n_O}\left(\frac{C}{P}\right)^3`},
      {text:'Reverse the calculation before choosing a different pair. What minimum dynamic rating would meet the specified hours h at this speed? A negative reaction still has a positive load magnitude.',math:String.raw`C_{\min}=P\sqrt[3]{\frac{60n_Oh}{10^6}}`},
      {text:'Apply the check to both bearings. At the basic rating life, 90% of a comparable bearing population is expected to survive under the rating assumptions. The pair has no separate reliability guarantee here. Real reversals, contamination and mounting errors need their own review.'},
    ],readings:[study(2,7)],
  },
  {
    stage:'design',title:'Find the motion of the pulley center',
    steps:[
      {text:'The shaft bends over the bearing pair. Use the full belt load Q at O. Measure distance s along the shaft from O. The magnitude of bending moment per unit load is s up to A, then it falls linearly to zero at B. Beyond B it vanishes.'},
      {text:'Imagine applying Q slowly from zero. The force grows in proportion to deflection, so the area under the force–displacement line is half the final force times final motion. Equate that work to the stored bending energy.',math:String.raw`\frac{Qu_O}{2}=\int_0^{a+b}\frac{M(s)^2}{2EI}\,ds`},
      {text:'Divide through by Q²/2. The moment per unit load forms two triangles, of lengths a and b and equal height a. Integrating the square of either linear ramp gives its length times a²/3.',math:String.raw`\int_0^{a+b}\!\left(\frac{M(s)}{Q}\right)^2 ds=\frac{a^2(a+b)}{3}`},
      {text:'Multiply by Q and divide by flexural rigidity EI. Using N, mm and MPa returns millimeters. The pulley center moves toward the two spans. The original datum was set before belt tension, so include the whole displacement.',math:String.raw`I=\frac{\pi d^4}{64},\qquad u_O=\frac{Qa^2(a+b)}{3EI}`},
    ],readings:[study(1,7),study(1,8)],
  },
  {
    stage:'design',title:'Refer every lag to the same point',
    steps:[
      {text:'The full torque acts from the coupling to O, over L = 160 mm. Use the polar second moment J and shear modulus G. Keep the pulley torque in N·mm for this step. The angle is in radians.',math:String.raw`J=2I,\qquad \phi=\frac{T_O L}{GJ}`},
      {text:'At the head, center translation, rim lag and stretch act in the same direction. The effective belt stiffness k relates net pull to extension relative to the pulley. This excludes the center motion already counted.',math:String.raw`u=u_O+r\phi+\frac{F}{k}`},
      {text:'Convert u to µm. The signed error is actual minus intended position. Other errors can add or subtract up to 26 µm in total. The worst magnitude is u + 26. Reserve the 6 µm comparison allowance once to find the design margin.',math:String.raw`M_d=80-(u+26+6)\quad[\mu\mathrm m]`},
      {text:'A stiffer shaft changes both bending and twist. It cannot remove belt extension, correct a bad datum or restore a missed trigger.'},
    ],readings:[study(1,9),study(2,14)],
  },
  {
    stage:'trial',title:'Test a prediction against one independent mark',
    steps:[
      {text:'The simulated instrument reports registered X error e at one held-out mark. Its total symmetric bound is 6 µm. Compare the measured magnitude interval with 80 µm. Equality at the upper endpoint still supports that observation.',math:String.raw`[\max(0,|e|-6),\ |e|+6]`},
      {text:'An interval entirely above the limit establishes a miss at this point. A straddling interval leaves the comparison open. Neither a prediction nor an unrelated trial can change that interval.'},
      {text:'Now restore the signs. Compare the true residual predicted by the mechanical model with the readings allowed by the instrument. Overlap means the trial could fit the model. A gap calls for checking the model, conditions and measurement chain.',math:String.raw`[-u-26,\,-u+26]\quad\text{and}\quad[e-6,\,e+6]`},
      {text:'The observed registration already contains the drive motion. Adding the prediction to that reading counts the same lag twice. Enter the result for this AX trial only. A field-wide decision needs more marks, conditions and independent checks.'},
    ],readings:[study(2,14)],
  },
]

function display(value:number,places=2){
  return value.toFixed(places).replace(/^-/, '−')
}

/** Read these only after the student has predicted and calculated. */
export function explainDesign(r:AssemblyResult):string[]{
  const force='The head needs '+r.pullN+' N. Both spans pull on the shaft, giving '+r.radialN+' N in −X. Moment balance about A gives a signed reaction of '+display(r.reactionBN,0)+' N at B. Bearing A opposes both loads and carries '+display(r.reactionAN,0)+' N.'
  const position=r.checks.position?
    'The guarded prediction leaves '+display(r.marginUm)+' µm. An unmodeled shift of a bearing seat beyond that allowance in the direction of lag would use up the margin.':
    'The guarded prediction exceeds the allocation by '+display(-r.marginUm)+' µm. Compare the '+display(r.bendUm)+' µm motion of O with the '+display(r.twistUm)+' µm from twist before proposing a change.'
  const bearing=r.checks.life?
    'Bearing A sets the shorter rating life. Check how a change in pulley speed trades service hours against required torque.':
    'At '+r.pulleyRpm+' rpm, bearing A falls short by '+display(12000-r.lifeH,0)+' h. A larger rating can help. Slower shaft rotation also helps, but costs more torque and rim displacement.'
  const conclusion=r.passes?
    'This configuration clears all six modeled checks at this duty. Keep the test mark and the rest of the field as open evidence until measured.':
    'The shaft clears the specified stress checks. That alone cannot establish motion accuracy or bearing life. Record the unmet screen before revising the design.'
  return [force,position,bearing,conclusion]
}

export function explainTrial(r:AssemblyResult,o:Observation):string[]{
  if(r.trial!==o.trial)return ['This reading belongs to '+o.trial+'. Match its configuration and load before comparing it with '+r.trial+'.']
  const result=o.comparison==='within'?
    'The guarded magnitude is '+o.upperUm+' µm. This mark meets the limit with '+o.marginUm+' µm left.':
    o.comparison==='outside'?
      'Even the smallest supported magnitude is '+o.lowerUm+' µm. This point alone defeats a claim that every mark meets the limit.':
      'The supported magnitudes run from '+o.lowerUm+' to '+o.upperUm+' µm. The interval crosses 80 µm. Reduce the uncertainty or revise the drive before claiming conformity at this mark.'
  const agreement=o.consistent?
    'The signed intervals overlap. The reading is compatible with the model, but one mark cannot identify which contribution produced the error.':
    'The signed intervals miss each other by '+display(o.discrepancyUm)+' µm. Verify the reference zero and actual cable force. Then measure motion at O and at the head separately. This one observation cannot identify the bearing as the cause.'
  const decision=!r.checks.life?
    'The rating life at A remains below the target. A registration trial cannot repair that shortfall.':
    !r.checks.position?
      'Keep the conservative design shortfall in the record even if this single observation meets the limit. Determine whether the remaining conditions can realize the adverse combination.':
      !o.consistent?
        'Hold the decision for '+r.trial+'. Repeat at the same mark with an independent reference before changing parts. Preserve both traces.':
        'Before extending this result, repeat the test across the field with the same hardware, thermal state and trigger settings. Preserve the current record under '+r.trial+'.'
  return [result,agreement,decision]
}
