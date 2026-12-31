import {strict as assert} from 'node:assert'
import {connections} from '../../src/degree/connections'
type Check={reasoning:string,values:Record<string,number>,visible:string[]}
export function checkCore(){
const evidence=new Map<string,Check>()
const close=(a:number,b:number,d=1e-9)=>assert(Math.abs(a-b)<d,a+' ≠ '+b)
const {exp,log,PI,pow,sqrt,abs,cos,atan,hypot}=Math
const sum=(a:number[])=>a.reduce((s,t)=>s+t,0)
const printed=(x:number,n:number,unit='')=>x.toFixed(n).replace('-','−')+(unit?' '+unit:'')
const p=(id:string,reasoning:string,values:Record<string,number>,...visible:string[])=>{
 assert(!evidence.has(id)&&visible.length&&Object.values(values).every(Number.isFinite))
 const [t,w]=id.split('-').map(Number)
 assert.equal(t,Math.floor(evidence.size/14)+4)
 assert.equal(w,evidence.size%14+1)
 for(const word of visible)assert(connections[t][w-1][2].includes(word),id+' expects '+word)
 evidence.set(id,{reasoning,values,visible})
}
// Term 4
{
 const energyIn=24*2*10,travel=.4*10,load=90*travel
 const remainder=(energyIn-load)/10
 p('04-01','In ten seconds steady DC input adds 480 J and the sole load receives 360 J. Only with no storage does the balance leave by other paths.',{input_W:energyIn/10,drawbar_W:load/10,balance_W:remainder},printed(energyIn/10,0,'W'),printed(load/10,0,'W'),printed(remainder,0,'W'))
}
{
 const i=9/9000,vOpen=9+i*1000,speed=vOpen/1,omega=speed/5
 p('04-02','The meter draws 1 mA. The resulting 1 V drop inside the source must be added back before dividing by sensitivity.',{current_A:i,vOpen,speed_m_s:speed,normal_m_s2:omega*speed,uncorrected_m_s2:9**2/5},printed(speed,0,'m/s'),printed(omega*speed,0,'m/s²'),printed(9**2/5,1,'m/s²'))
}
{
 const factor=1+(330-300)/300
 p('04-03','The ideal-gas pressure is proportional to absolute temperature at fixed specific volume. The voltage ratio of two needs additional gain or another changed premise.',{factor,extraGain:2/factor},printed(factor,2))
}
{
 const energy=(2*5)*(5*4)
 p('04-04','A 10 V resistor drop across 20 C of charge dissipates 200 J. Insulation precludes heat crossing the boundary but does not rule out external electrical work.',{resistor_J:energy,lossIfSuppliedByRotor_J:energy,lossIfExternalSupply_J:0},printed(energy/4,0,'W'),printed(energy,0,'J'))
}
{
 const imp=.2*(0-2),miss=100*(1-.36/abs(imp))
 p('04-05','The impulse on the slider opposes its incident motion. The impulse on the stop has the same magnitude. Relative error refers to the predicted magnitude.',{impulseOnSlider_Ns:imp,deficit_percent:miss},printed(abs(imp),2,'N·s'),printed(miss,0)+'%')
}
{
 const speed=.15*20,report=speed-speed*exp(-.1/.1)
 p('04-06','An ideal unit-gain channel retains exp(−1) of its original speed error after one time constant. Repeating that delayed reading cannot remove deterministic lag.',{speed_m_s:speed,report_m_s:report},printed(speed,0,'m/s'),printed(report,2,'m/s'))
}
{
 const m=2.5,gradient=(31-21)/(3-2),power=31-gradient*(3-m),specific=power/m
 p('04-07','A line in power has intercept 1 kW, so specific work is 10 + 1/m in kJ/kg. Linear interpolation of endpoint specific works gives a different value.',{shaftPower_kW:power,work_kJ_kg:specific,alternate:(21/2+31/3)/2},printed(power,0,'kW'),printed(specific,1,'kJ/kg'))
}
{
 const slope=((15-12)/.1+(20-15)/.1)/2
 p('04-08','Average the two neighboring interval slopes. With fixed-axis rotational motion the ratio of net torque to that derivative estimates inertia.',{estimatedAcceleration_rad_s2:slope,estimatedInertia_kg_m2:8/slope},printed(slope,0,'rad/s²'),printed(8/slope,2,'kg·m²'))
}
{
 const work=2*(2*PI)+(6-2)*(2*PI)/2,eta=work/40
 p('04-09','Add the 2 N·m base rectangle and the triangular excess over one turn. The remaining heat rejection is positive. The temperatures still matter for a second-law check.',{work_J:work,efficiency:eta,rejection_J:40-work},printed(work/PI,0)+'π J',printed(eta*100,1)+'%')
}
{
 const flux=.010*1,t=flux/10,energy=10*1*t/2
 p('04-10','The clamp must remove 0.010 volt-seconds. Its power drops linearly to zero and the positive integral recovers all the stored energy. The next step needs the clamp’s post-event state.',{decaySlope_A_s:-10/.010,t_ms:t*1000,energy_mJ:energy*1000,falseReverse_A:1-10*.002/.01},printed(-10/.01,0,'A/s'),printed(1000*t,0,'ms'),printed(1000*energy,0,'mJ'))
}
{
 const torque=[10,20,30,50],volts=torque.map(t=>Math.min(.1*t,4))
 const fit=sum(torque.map((t,i)=>t*volts[i]))/sum(torque.map(t=>t*t))
 assert(fit<.1)
 p('04-11','Fitting voltage against torque through the origin gives 340/3900 V per N·m. Omitting the clipped point leaves 0.10. The last input crosses the 40 N·m rail.',{maximumLinear_Nm:4/.10,fit_V_per_Nm:fit,needed_V:.1*50},printed(.1*50,0,'V'),printed(volts.at(-1)!,0,'V'))
}
{
 // For T = a + bω, (offset, speed, temperature) can shift by (−a,−b,1).
 for(const w of [1,2,3])close(-5-2*w+(5+2*w),0)
 p('04-12','When T = a + bω, shifting the coefficients by (−a, −b, 1) preserves every fitted value. Three or more distinct speeds cannot break this rank defect.',{designColumns:3,rank:2},'linearly dependent')
}
{
 const folded=(sampleRate:number)=>abs(930-Math.round(930/sampleRate)*sampleRate)
 for(const s of [1000,1200])for(let k=0;k<16;k++)close(cos(2*PI*k*930/s),cos(2*PI*k*folded(s)/s))
 p('04-13','The sampled cosine sequence at each clock is identical to its folded counterpart. Both clocks exceed twice 70 Hz, so a true isolated 70 Hz component would remain at that frequency.',{first_Hz:folded(1000),second_Hz:folded(1200)},printed(folded(1000),0,'Hz'),printed(folded(1200),0,'Hz'))
}
{
 const extra=(f:number)=>.02*(f-1)*(f-3)
 close(extra(1),0);close(extra(3),0)
 p('04-14','Two distinct forces determine gain and offset. An additional term proportional to (F−F₁)(F−F₂) vanishes at both standards yet can bias a new peak. Dynamic response requires its own check.',{illustrativeErrorsAtStandards:extra(1)+extra(3),illustrativeErrorAtNewPeak:extra(4)},'independent','peak')
}
// Term 5
{
 const error=100*(.30-.27)/.27
 p('05-01','At unchanged drag, area and speed the model multiplies the gap by a constant. Reference the excess to the smaller as-built value.',{ratio:.3/.27,high_percent:error},printed(.30/.27,3),printed(error,1)+'%')
}
{
 const column=1000*.50*.01*9.81
 p('05-02','An imaginary 0.01 m² water column weighs 49.05 N. Its weight per area is the pressure rise downward. Rounding to the reported tenths of a kPa gives 4.9.',{pressure_kPa:column/.01/1000,display_kPa:Number((column/.01/1000).toFixed(1))},printed(column/.01/1000,3,'kPa'))
}
{
 // Exact Simpson quadrature of moment density with nondimensional pressure p₀ + y/H.
 const h=1.20
 const arm=(p0:number)=>h*((p0+1)+4*.5*(p0+.5))/((p0+1)+4*(p0+.5)+p0)
 close(arm(0),.8)
 p('05-03','Quadrature gives the vertical resultant location as a pressure-weighted depth. With zero top pressure difference the factor is 4/3. A top offset equal to the pressure rise gives 10/9 instead.',{arm_m:arm(0),ratio:arm(0)/.60,offsetRatio:arm(1)/.60},printed(arm(0),2,'m'),'4/3')
}
{
 const amplitude=(gain:number)=>gain*2/hypot(1,10/10)
 p('05-04','A first-order low-pass is down by a factor √2 at its corner relative to its DC gain. A dimensional displacement reading requires that gain or its calibration.',{unitGainPeak_mm:amplitude(1),halfGainPeak_mm:amplitude(.5)},printed(amplitude(1),2,'mm'))
}
{
 const deficitRate=18*7.8-1320/10
 p('05-05','The production rate is 140.4 g/min. The recorded 132 g/min is a smaller rate. Their difference integrated over ten minutes does not locate the omitted mass.',{removed_g:18*7.8*10,unaccounted_g:deficitRate*10},printed(18*7.8*10,0,'g'),printed(deficitRate*10,0,'g'))
}
{
 const tooth=60/900/24,sample=500
 const alias=Math.acos(cos(2*PI/(sample*tooth)))*sample/(2*PI)
 p('05-06','Successive samples advance by 0.72 cycle, equivalent to a reverse 0.28 cycle. The positive observed tone is therefore 140 Hz.',{tooth_Hz:1/tooth,apparent_Hz:alias},printed(1/tooth,0,'Hz'),printed(alias,0,'Hz'))
}
{
 const fluid=300e3*.002,shaft=fluid/.75,cut=3000-shaft
 p('05-07','Pressure times volumetric flow gives useful hydraulic power. Dividing by pump efficiency gives the mechanical demand before allocating the remainder to the cutter.',{liquid_W:fluid,shaft_W:shaft,cutter_W:cut},printed(fluid,0,'W'),printed(shaft,0,'W'),printed(cut,0,'W'))
}
{
 const slipPerTurn=2*PI*.05,work=slipPerTurn*100*.02,t=work/(2*PI)
 p('05-08','Uniform tangential shear dissipates force times circumference per turn. Dividing by 2π gives the torque. Axial shear on the same area would give no shaft torque.',{force_N:100*.02,film_Nm:t,residual_Nm:.14-t},printed(t,2,'N·m'),printed(.14-t,2,'N·m'))
}
{
 const ratio=(prev:number)=>.5/(.5*prev)
 p('05-09','The two factors cancel only when the warmed model viscosity is half the full-scale value. Halving some other initial viscosity need not match the reference.',{matchedRatio:ratio(1),startingTwiceReference:ratio(2)},'UL/ν','temperature')
}
{
 const ratio=15/18
 p('05-10','The common normalizing product cancels. Infinitely many local pressure and shear distributions can yield one integrated force.',{dragRatio:ratio,reduction_percent:100*(1-ratio)},printed(100*(1-ratio),1)+'%','cannot locate')
}
{
 const speedRatio=1/.99**2,loss=speedRatio**2/.99
 p('05-11','At fixed volumetric flow the velocity ratio is the inverse area ratio. Darcy loss adds one inverse diameter to that squared speed ratio.',{rise_percent:(loss-1)*100,factor:loss},printed(loss,4),printed((loss-1)*100,2)+'%')
}
{
 const pooled=(shift:number)=>sqrt(12*13/(25*24))*abs(shift)
 p('05-12','Even two perfectly repeatable groups have nonzero pooled sample variance if their means differ. The valve change warrants a stability check, without assuming the mean necessarily changed.',{withinVariance:0,pooledSdForUnitShift:pooled(1)},'Separate','stability')
}
{
 const rel=(p:number,t:number,c:number)=>p*c/sqrt(t)
 p('05-13','At equal gas state factors and choked throat area the pressure ratio gives the mass-flow ratio only for equal discharge coefficients. A day-specific change could confound attribution to the finish.',{fixedCoefficient:rel(1.05,1,1),ratioIfCoefficientFalls2percent:rel(1.05,1,.98)},'5%','pressure')
}
{
 const q=1.30,excess=q-.75-.50
 close(q-.85,.45);assert((q-.85)<.50&&q-.75>=.50)
 p('05-14','The same total permits a compliant split of 0.75 and 0.55 as well as an insufficient second branch at 0.85 and 0.45. The downstream topology must be specified.',{totalMargin_L_s:excess,possibleLowSecond_L_s:q-.85},'0.85','0.45 L/s')
}

// Term 6
{
 const drop=1.5*4
 p('06-01','The motor can supply holding torque at zero speed. Resistive drops persist when output angular work vanishes.',{drop_V:drop,heating_W:1.5*drop,shaftPower_W:0},printed(drop*1.5,0,'W'))
}
{
 const hot=(r:number)=>15*r,before=hot(.2),after=hot(.25)
 p('06-02','At fixed cold-side temperature the component must rise with interface drop. At fixed hot-side case temperature the sink would instead need to cool, so the remaining component margin cannot be assessed by the old wording.',{initial_K:before,changed_K:after,rise_K:after-before,remaining_K:.6-(after-before)},printed(after-before,2,'K'))
}
{
 const k=(x:number)=>2000*x+500*x
 const omega=sqrt(k(.01)/(.01*2)),rate=2*omega*omega
 p('06-03','A 10 mm displacement needs 25 N from both springs. A negligible probe mass leaves the original inertia unchanged, giving a unique apparent spring stiffness.',{omega_rad_s:omega,apparent_N_m:rate,overestimate_percent:100*(rate/2000-1)},printed(omega,2,'rad/s'),printed(rate,0,'N/m'),printed(100*(rate/2000-1),0)+'%')
}
{
 const k=1*(2*PI*55)**2,f=sqrt(k/1.21)/(2*PI)
 p('06-04','In an unchanged single-mode spring model added inertia changes the mode frequency to the drive tone. Equality identifies a resonance risk, without predicting a finite amplitude.',{spring_N_m:k,newFrequency_Hz:f},printed(f,0,'Hz'),'damping')
}
{
 const tau=-8/log(1-.632)
 p('06-05','A first-order fit with no delay gives about 8 seconds. A single point cannot establish order, and independent mechanical settling dynamics remain unobserved.',{fittedTau_s:tau},printed(tau,0,'s'),'damping')
}
{
 const r=.004,F=(omega:number)=>.010*(r*omega)**2/r
 p('06-06','The force amplitude follows from the eccentric mass and its tangential speed squared divided by radius. A controlled displacement trace does not identify all transmitted forces.',{initial_N:F(100),final_N:F(200)},printed(F(100),2),printed(F(200),2,'N'))
}
{
 const hRatio=pow(2,.5),unbalance=pow(2,2)
 p('06-07','On one fixed area at unchanged temperature difference, the convection coefficient ratio carries through to heat rate. Unbalance force is quadratic, whereas displacement depends on dynamic compliance.',{convectionRise_percent:100*(hRatio-1),forcingRatio:unbalance},printed(100*(hRatio-1),0)+'%','factor of four')
}
{
 const rise=120/(.020*4000)
 const counterexample=.5*(120/(.01*4000)+120/(.03*4000))
 p('06-08','With constant flow, integrating over a period and canceling stored energy yields a 1.5 K mean rise. Equal-duration steady runs with flow 0.01 and 0.03 kg/s instead give 2 K arithmetic mean rise at that same mean flow.',{fixedFlow_K:rise,variableFlow_K:counterexample},printed(rise,1,'K'),'pressure')
}
{
 const sumInput=600*3,totalLoss=25*60
 p('06-09','Three complete engagement intervals per minute deliver 1800 J and at most 1500 J can leave along the only assumed thermal path. Increasing finite heat capacity can delay a violation.',{input_W:sumInput/60,maxLossPerInterval_J:totalLoss/3,deficitPerInterval_J:(sumInput-totalLoss)/3},printed(sumInput/60,0,'W'),printed(totalLoss/3,0,'J'),printed((sumInput-totalLoss)/3,0,'J'))
}
{
 const ratio=1+(3-2)*(3+2)/4
 p('06-10','The modal displacement term has zero projection at this encoder. At unchanged resistance the extra power equals (3²−2²)R, or 125% of the previous power.',{heatingRatio:ratio},printed(ratio,2),'sensor')
}
{
 p('06-11','For a pure saturated equilibrium mixture temperature is fixed by pressure. Latent enthalpy contributions remain distinct, yet both fractions yield the same thermometer signal. A nonazeotropic mixture can have temperature glide.',{deltaT_K:0,qualityDifference:.8-.2},'same saturation temperature','enthalpy')
}
{
 const a=exp(-.5),b=1-.5
 // If input remains fixed at an output equilibrium of 5, starting at 2 with target 7, errors to target are 5 then 2+3a.
 p('06-12','Deviation from the final equilibrium follows homogeneous decay. If an arbitrary controller target differs from that equilibrium, target error has a nondecaying component.',{exact:a,euler:b,counterexampleTrackingFraction:(2+3*a)/5},printed(a,3),printed(b,1))
}
{
 const corners=[-1,1].flatMap(i=>[-1,1].map(j=>.03+.02*i-.02*j))
 p('06-13','Take all extreme pairs of independent bounded errors. The resulting loss interval spans both signs and has width 0.08 g. Error independence here permits sign combinations, without a statistical coverage claim.',{min_g:Math.min(...corners),max_g:Math.max(...corners)},printed(Math.min(...corners),2),printed(Math.max(...corners),2,'g'))
}
{
 const maxP=(355-330)/.80,overshoot=(35-maxP)*.80
 p('06-14','The package-to-case drop is bounded by 25 K if the requirement is an upper limit. At a fixed measured case temperature, the corresponding allowable package dissipation is 31.25 W.',{maxPowerAtFixedCase_W:maxP,overshoot_K:overshoot,hot_K:355+overshoot},printed(355+overshoot,0,'K'))
}

assert.equal(evidence.size,42)
return evidence
}
