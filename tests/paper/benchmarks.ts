/**
 * Acceptance tests for the independent calculations. No imports from the app.
 * A pair means the displayed nominal value and its absolute last-place allowance.
 * Scalars are exact up to floating-point arithmetic.
 */
import {strict as assert} from 'node:assert'
import {references} from './references.js'
type Result=number|[number,number]
export const expected:Record<string,Record<string,Result>>={
 'physics1/09':{turn_rad:3,cord_m:.75,work_J:6,center_J:4.8,couple_J:1.2,lower_J:3.6},
 'statics/10':{Ay_N:3,By_N:-3,left_Nm:3,right_Nm:-9,rightEnd_Nm:0},
 'physics2/10':{input_A:.5,element_V:12,allowed_A:.375,allowed_V:2.25,watt:.84375},
 'solids/07':{Q_mm3:15000,transfer_N:300,flow_N_mm:30,flange_MPa:.6,web_MPa:6},
 'dynamics/05':{push_N:8,motor_W:24,in_W:2,out_W:18,added_W:16,loss_W:8},
 'numerical/12':{coarse:0,exactMidpoint:1/16,errorCoarse:-1/16,medium:3/64,fine:15/256,worstMisfit:0},
 'fluids/11':{Re8:[54.1,.05],Re12:[36.1,.05],p8_kPa:[49.74,.005],p12_kPa:[9.82,.005],ratio:5.0625},
 'measure/07':{raw:16,left:4,center:8,right:4,sumSquared:6,oneSide:4/3,integrated:2,centralRatio:2/3,timeRms:Math.SQRT2},
 'heat/13':{total_s_m:40,film_s_m:50,coating_s_m:-10,limit_mol_m2s:.012},
 'vibrations/11':{pole_rad_s:[7.81,.005],x7_mm:[9.18,.005],x8_mm:[26.84,.005],x9_mm:[3.16,.005],x78_mm:[53.32,.005],relative78_mm:[81.24,.005]},
 'machine/11':{utilization:[.826,.0005],deflection_mm:[.082,.0005],hours:[3852,.5]},
 'practice/09':{prior:60,quietPart:21,busyPart:30,policy:51,paid:61,perfect:45,gross:9,ideal:15},
 'fracture/10':{unitHours:100,fittedPerHour:.02,preEntryHours:40,riskBefore20:2},
 'capstone2/12':{firstOrder_s:20,reverseOrder_s:4,workflow_s:12,period_s:8},
 'computing/12':{shortCount:0,shortEnd_m:.15,longCount:1,longEnd_m:0,longTime_s:.9},
 'graphics/08':{mid_mm:.05,midRequired_mm:.10,worstRequired_mm:.16,falseMidDiameter_mm:.14},
 'calc3/13':{split_m:1/Math.sqrt(3),inner_m3s:-8/(3*Math.sqrt(3)),outer_m3s:8/(3*Math.sqrt(3)),whole_m3s:0},
 'linear/14':{common_mm:2,relative_mm:1,cart1_mm:2,cart2_mm:2,massCenter_mm:2},
 'chemistry/10':{K:1,instantQ:.5,finalQ:1,A_mol_L:[.09549,.000005],B_mol_L:[.309,.0005],B_mol:[.618,.0005],lostA_mol:[.059,.0005],gainB_mol:[.118,.0005]},
 'diffeq/11':{leftSlope:0,rightBalance:0,rightValue:Math.SQRT2,rightSlope:-Math.SQRT2*Math.PI/(4*3.4),unitConstantResidual:Math.PI/4},
 'materials/04':{size_um:100,highRoot:.1,lowInverseRoot:-.1,resubstitution_MPa:150},
 'thermo/12':{expansion:4,T2_K:[634.8,.05],T3_K:[952.2,.05],T4_K:[546.9,.05],T4ratio:[1.764,.0005],eta:[.4669,.00005],heatRatio:[.5331,.00005]},
 'circuits/08':{R_ohm:5,Z_ohm:13,X_ohm:12,L_mH:20,C_uF:[139,.5]},
 'statistics/11':{slope:0,level_mV:8/3,repeat_mV2:.06,lackFit_mV2:4/3,total_mV2:.06+4/3},
 'mechanisms/08':{v_m_s:.015,load_J:6,shaft_J:4*Math.PI,output_W:18,input_W:[37.70,.005],efficiency:[.4775,.00005],tensionDiff_N:50},
 'controls/13':{dcBound:2,positiveDeltaPole:-3,negativeDeltaPole:1,boundaryPole:0},
 'fea/09':{center_Nmm:0,gaussDensity_N_mm2:.0005,det_mm2:400,total_Nmm:.8},
 'mechatronics/10':{firstDifferent:3,third_A:.1,reverseThird_A:-.1,lost_A:0},
 'energy/12':{before_kWh:[66.67,.005],after_kWh:60,delivered_kWh:46.8,short_kWh:1.2},
 'robotics/10':{accel_rad_s2:5.76,torque_Nm:3.38,speedLimit_s_1:[1.118,.0005]},
 'aero/13':{neutral:.3,neutralMoment:-.015,maxMomentStableUpperBound:-.015,trimCN:.3,trimSlope:.05},
 'calc2/05':{four_J:2.04,eight_J:2.04,bias_J:.04},
 'manufacture/13':{baseline_h:64.5,visitsPerStart:1.25,yield:.875,new_h:66.5,visitsAt86_h:107.5},
 'capstone1/06':{lowLeft:1.6,lowRight:.4,highLeft:1.3,highRight:3.7,minimum:.4,maximum:3.7},
}

export function verifyReferences(){
 assert.deepEqual(Object.keys(references).sort(),Object.keys(expected).sort())
 let count=0
 for(const [id,results]of Object.entries(expected)){
  const actual=references[id]()
  assert.deepEqual(Object.keys(actual).sort(),Object.keys(results).sort(),id)
  for(const [key,goal]of Object.entries(results)){
   const [nominal,error]=typeof goal==='number'?[goal,1e-11*Math.max(1,Math.abs(goal))]:goal
   const value=actual[key]
   assert(Number.isFinite(value)&&Math.abs(value-nominal)<=error,`${id} ${key} = ${value}, expected ${nominal} ± ${error}`)
   count++
  }
 }
 return count
}
