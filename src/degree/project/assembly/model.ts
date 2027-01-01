/**
 * AX is a separate fictional test article. Its choices, calculated envelopes and
 * simulated readings never amend the D1 definition or any B-series evidence.
 *
 * Units follow the field suffixes. Internal beam and shaft calculations use
 * N, mm and MPa. Rounding belongs in the presentation, after all comparisons.
 */
export const shafts=[10,12,14] as const
export const drives=[20,25] as const
export const bearings=['light','heavy'] as const
export const conditions=['scan','drag'] as const
export type Shaft=typeof shafts[number]
export type Drive=typeof drives[number]
export type Bearing=typeof bearings[number]
export type Selection={shaft:Shaft,drive:Drive,bearing:Bearing}
export type Condition=typeof conditions[number]
export const defaultSelection:Selection={shaft:12,drive:20,bearing:'light'}

/** One cartridge choice supplies two matched, bore-compatible ball bearings. */
export const cartridges={
  light:{ratingN:550,cost:8},
  heavy:{ratingN:850,cost:15},
} as const
/** Fabrication points apply once per part or pair. They have no monetary value. */
export const shaftCost={10:12,12:16,14:23} as const
export const driveCost={20:9,25:13} as const

export const spec={
  /** Constant carriage speed in the two trials, mm/s. */
  speedMmS:50,
  /** Net carriage resistance in N, including guide and cable drag. */
  pullN:{scan:30,drag:36},
  /** A take-up holds the return tension at 50 N in either trial. */
  slackN:50,
  pitchMm:5,
  /** Loaded-span tangent stiffness referred to the carriage, N/mm. */
  beltNmm:1500,
  /** Motor turns per pulley turn and mechanical output/input power ratio. */
  reduction:8,efficiency:0.8,
  /** Simultaneous continuous limits at either required input speed. */
  powerLimitW:2.4,torqueLimitNm:0.115,
  /** O at z = 0, A at 30 mm, B at 90 mm, coupling at 160 mm. */
  overhangMm:30,spanMm:60,shaftLengthMm:160,
  E_MPa:200000,G_MPa:77000,
  yieldMPa:240,ultimateMPa:450,enduranceMPa:100,
  minYieldFactor:2,minFatigueFactor:1.5,
  /** Per bearing, constant load and speed at each condition, hours. */
  minLifeH:12000,
  /** Separate, bounded contributions to the true residual at the check mark. */
  datumUm:14,triggerUm:12,otherUm:26,
  /** Comparison uncertainty is used once on either route to the limit. */
  boundUm:6,limitUm:80,
} as const

export const checkOrder=['power','torque','yield','fatigue','life','position'] as const
export type Check=typeof checkOrder[number]
export type Checks=Record<Check,boolean>

export type AssemblyResult={
  selection:Selection
  condition:Condition
  /** Configuration identifier, constant when only the load changes. */
  id:string
  /** One numbered trial for this configuration and condition. */
  trial:string
  /** Fabrication points, lower is preferred among equivalent solutions. */
  cost:number
  /** Force delivered to the carriage in +X and its steady speed. */
  pullN:number
  speedMmS:number
  /** Two parallel belt spans. Their difference drives the head. */
  slackN:number
  tightN:number
  /** Magnitude of the transverse load at pulley O, acting in −X. */
  radialN:number
  /** Signed reactions on the shaft, positive in +X. B acts in −X. */
  reactionAN:number
  reactionBN:number
  /** Peak bending moment magnitude at A, N·mm. */
  momentNmm:number
  /** Pitch radius, output shaft speed and input motor speed. */
  radiusMm:number
  pulleyRpm:number
  motorRpm:number
  /** Required pulley torque and reducer input torque, N·m. */
  shaftTorqueNm:number
  motorTorqueNm:number
  /** Mechanical output power and required mechanical input power, W. */
  carriageW:number
  motorW:number
  /** Centroidal area and polar second moments of the round shaft, mm⁴. */
  I_mm4:number
  J_mm4:number
  /** Maximum bending and torsion surface magnitudes at A, MPa. */
  bendingMPa:number
  shearMPa:number
  /** Peak von Mises stress, MPa. */
  misesMPa:number
  /** Yield and proportional distortion-energy Goodman reserve factors. */
  yieldFactor:number
  fatigueFactor:number
  /** Basic per-bearing L10 lives and the smaller of the two, hours. */
  lifeAH:number
  lifeBH:number
  lifeH:number
  /** Twist across the full coupling-to-pulley length, radians. */
  twistRad:number
  /** Lag magnitudes at the head, µm. Twist, pulley translation, belt and sum. */
  twistUm:number
  bendUm:number
  beltUm:number
  lagUm:number
  /** Signed model interval for actual minus intended position, µm. */
  predictedLowUm:number
  predictedHighUm:number
  /** Worst predicted magnitude including one comparison reserve, µm. */
  guardUm:number
  /** 80 µm minus the guarded prediction. Negative leaves the screen unmet. */
  marginUm:number
  checks:Checks
  failed:Check[]
  /** True only if all six design screens pass at this load. */
  passes:boolean
}

export function isSelection(value:unknown):value is Selection{
  if(!value||typeof value!=='object'||Array.isArray(value))return false
  const s=value as Selection
  return shafts.includes(s.shaft)&&drives.includes(s.drive)&&bearings.includes(s.bearing)
}

export function solve(selection:Selection,condition:Condition='scan'):AssemblyResult{
  if(!isSelection(selection)||!conditions.includes(condition))throw new RangeError('Unknown AX configuration or condition.')
  const {shaft:d,drive:z,bearing}=selection
  const pair=cartridges[bearing]
  const id='AX-'+d+'-'+z+'-'+(bearing==='light'?'L':'H')
  const trial=id+(condition==='scan'?'-01':'-02')
  const cost=shaftCost[d]+driveCost[z]+pair.cost
  const pullN=spec.pullN[condition]
  const {speedMmS,slackN,overhangMm:a,spanMm:b}=spec
  const tightN=slackN+pullN
  const radialN=slackN+tightN
  // O is outside the A–B span. Sum moments at A, then balance force.
  const momentNmm=radialN*a
  const reactionBN=-momentNmm/b
  const reactionAN=radialN-reactionBN

  const advanceMm=z*spec.pitchMm
  const radiusMm=advanceMm/(2*Math.PI)
  const pulleyRpm=60*speedMmS/advanceMm
  const motorRpm=pulleyRpm*spec.reduction
  const torqueNmm=pullN*radiusMm
  const shaftTorqueNm=torqueNmm/1000
  const motorTorqueNm=shaftTorqueNm/(spec.reduction*spec.efficiency)
  const carriageW=pullN*speedMmS/1000
  const motorW=carriageW/spec.efficiency

  const I_mm4=Math.PI*d**4/64
  const J_mm4=2*I_mm4
  const bendingMPa=momentNmm*d/(2*I_mm4)
  const shearMPa=torqueNmm*d/(2*J_mm4)
  const misesMPa=Math.hypot(bendingMPa,Math.sqrt(3)*shearMPa)
  const yieldFactor=spec.yieldMPa/misesMPa
  // One material point sees reversed bending and steady torsion. This
  // proportional reserve scales the entire stress history, not drag alone.
  const fatigueFactor=1/(bendingMPa/spec.enduranceMPa+Math.sqrt(3)*shearMPa/spec.ultimateMPa)
  const hours=(loadN:number)=>1e6*(pair.ratingN/Math.abs(loadN))**3/(60*pulleyRpm)
  const lifeAH=hours(reactionAN),lifeBH=hours(reactionBN)
  const lifeH=Math.min(lifeAH,lifeBH)

  const twistRad=torqueNmm*spec.shaftLengthMm/(spec.G_MPa*J_mm4)
  const twistUm=1000*radiusMm*twistRad
  // Unit-load integration over O–A and A–B. The torque-only coupling
  // transmits no transverse force and does not restrain bending at the tail.
  const bendUm=1000*radialN*a*a*(a+b)/(3*spec.E_MPa*I_mm4)
  const beltUm=1000*pullN/spec.beltNmm
  const lagUm=twistUm+bendUm+beltUm
  const predictedLowUm=-lagUm-spec.otherUm
  const predictedHighUm=-lagUm+spec.otherUm
  const guardUm=lagUm+spec.otherUm+spec.boundUm
  const marginUm=spec.limitUm-guardUm
  const checks:Checks={
    power:motorW<=spec.powerLimitW,
    torque:motorTorqueNm<=spec.torqueLimitNm,
    yield:yieldFactor>=spec.minYieldFactor,
    fatigue:fatigueFactor>=spec.minFatigueFactor,
    life:lifeH>=spec.minLifeH,
    position:marginUm>=0,
  }
  const failed=checkOrder.filter(k=>!checks[k])
  return {
    selection:{...selection},condition,id,trial,cost,pullN,speedMmS,slackN,tightN,radialN,reactionAN,reactionBN,momentNmm,
    radiusMm,pulleyRpm,motorRpm,shaftTorqueNm,motorTorqueNm,carriageW,motorW,I_mm4,J_mm4,bendingMPa,shearMPa,
    misesMPa,yieldFactor,fatigueFactor,lifeAH,lifeBH,lifeH,twistRad,twistUm,bendUm,beltUm,lagUm,
    predictedLowUm,predictedHighUm,guardUm,marginUm,checks,failed,passes:failed.length===0,
  }
}

export function inspect(selection:Selection){
  return {scan:solve(selection,'scan'),drag:solve(selection,'drag')}
}

export type Observation={
  /** Configuration and trial match the selected AX design only. */
  id:string
  trial:string
  condition:Condition
  /** Synthetic signed registered X residual and symmetric error bound, µm. */
  readingUm:number
  boundUm:number
  /** Supported absolute magnitude interval, µm. */
  lowerUm:number
  upperUm:number
  /** 80 µm minus upperUm. Negative is inconclusive unless lowerUm > 80. */
  marginUm:number
  comparison:'within'|'outside'|'overlap'
  /** Overlap of the signed observation and signed model intervals. */
  consistent:boolean
  /** Distance between the two signed intervals, µm. Zero for overlap. */
  discrepancyUm:number
}

// Fixed synthetic observations. No prediction is used to generate a reading.
// Per cartridge the pair is [ordinary cable, increased cable drag], in µm.
const trialReadings:Record<Shaft,Record<Drive,Record<Bearing,readonly [number,number]>>>={
  10:{20:{light:[-90,-96],heavy:[-87,-94]},25:{light:[-99,-103],heavy:[-94,-106]}},
  12:{20:{light:[-66,-77],heavy:[-68,-76]},25:{light:[-74,-82],heavy:[-70,-79]}},
  14:{20:{light:[-52,-61],heavy:[-55,-62]},25:{light:[-56,-64],heavy:[-59,-76]}},
}

/** A single independent fiducial reading checks a prediction. It does not
 * validate a whole field or replace a failed mechanical screen. */
export function observe(selection:Selection,condition:Condition='drag'):Observation{
  const {id,trial,predictedLowUm,predictedHighUm}=solve(selection,condition)
  const {shaft,drive,bearing}=selection
  const readingUm=trialReadings[shaft][drive][bearing][condition==='scan'?0:1]
  const {boundUm,limitUm}=spec
  const lowerUm=Math.max(0,Math.abs(readingUm)-boundUm)
  const upperUm=Math.abs(readingUm)+boundUm
  const marginUm=limitUm-upperUm
  const comparison=upperUm<=limitUm?'within':lowerUm>limitUm?'outside':'overlap'
  const discrepancyUm=Math.max(0,predictedLowUm-(readingUm+boundUm),(readingUm-boundUm)-predictedHighUm)
  return {id,trial,condition,readingUm,boundUm,lowerUm,upperUm,marginUm,comparison,consistent:discrepancyUm===0,discrepancyUm}
}
