import type {Metric,Rig,Values} from '../rigs/types'

/**
 * Small, reproducible experiments for the text edition. A row is a set of
 * control overrides and an optional fraction of the rig's own trace. The
 * article, the live trial buttons and the script-free edition all use the
 * same normalized inputs, units, signed quantities and model precision.
 */
type Trial=[label:string,inputs:Values,fraction?:number]
interface Study {
  caption:string
  columns:string[]
  trials:Trial[]
  interpretation:string
}
export interface ReadingRow {
  label:string
  inputs:Values
  fraction:number
  readings:Metric[]
  warning?:string
}
export interface ReadingComparison {
  caption:string
  rows:ReadingRow[]
  interpretation:string
}
const study=(caption:string,columns:string[],trials:Trial[],interpretation:string):Study=>({caption,columns,trials,interpretation})

const ramp={speed:180,rate:-600,radius:12,duration:.4}
const drive={mass:.16,rotor:24,torque:.11,drag:.02,duration:15}
const pulse={mass:.32,stiffness:72,damping:.035,force:1.5,frequency:75,delay:6.63}
const loop={lossA:.16,lossB:.36,speed:90}
const tube={bore:18,length:9,lift:.8,roughness:35,fittings:5}
const pad={thickness:1.8,k:1.5,area:80,power:28,sink:39,contact:.35}
const cooler={power:26,ambient:31,fins:650,efficiency:.65,h:28}
const cooldown={fins:500,h:25,emissivity:0,power:12,ambient:24,start:72,duration:120}

const studies:Record<string,Study>={
  '01-01':study('One run at 0.6 m/s for 3 s',['x','raw','display'],[
    ['Raw count as m',{sensor:0}],['Raw count as mm',{sensor:2}],['Convert to m',{sensor:1}],
  ],'The tape stays at 1.8 m. The middle row preserves the number and supplies its correct unit. The last row preserves the measured length while changing both the number and its unit.'),
  '01-02':study('A 1.2 m/s belt running for 2 s, heading measured counterclockwise from east',['vx','vy','x'],[
    ['30°',{angle:30}],['90°',{angle:90}],['120°',{angle:120}],
  ],'After two seconds at 120°, the parcel is west of the starting line. Its northward velocity is still positive. The two signed components describe a single diagonal motion.'),
  '01-03':study('A six-second trip with reversal at 2 s',['x','distance','velocity'],[
    ['1.90 s',{reverse:2,seconds:6},1.9/6],['2.00 s',{reverse:2,seconds:6},2/6],
    ['2.10 s',{reverse:2,seconds:6},2.1/6],['6.00 s',{reverse:2,seconds:6}],
  ],'The switch reports the returning velocity at exactly 2 s. At the end, displacement is zero and distance is 4 m. Divide each by 6 s to get zero mean velocity and about 0.667 m/s mean speed.'),
  '01-04':study('Release time and sensor, sampled when the parcel reaches tray height',['arrival','x','reading'],[
    ['2.25 s · path',{release:2.25,sensor:0}],['3.00 s · path',{release:3,sensor:0}],['3.00 s · signed',{release:3,sensor:1}],
  ],'The tray crosses the same mark twice. On the return pass, the path counter includes 0.25 m of travel away from the turn. The position channel subtracts that length from 3 m. Only the second pass meets a return-only brief.'),
  '02-01':study('One four-second move, two ways to mark the track',['first','last','average'],[
    ['Whole move',{window:0}],['Middle half',{window:2}],['Middle half, start at 3 m',{window:2,origin:3}],
  ],'The middle two seconds include more of the fast part. Moving the tape adds 3 m to both readings, which cancels in the subtraction. On this forward-only run the average speed equals the average velocity.'),
  '02-02':study('Time to each neighboring frame at the 1 s velocity peak',['before','local','after'],[
    ['200 ms',{interval:200,v2:.4}],['50 ms',{interval:50,v2:.4}],['10 ms',{interval:10,v2:.4}],
  ],'Both average velocities approach 0.80 m/s from below. The slopes of the velocity ramps still differ. Acceleration immediately before the peak is +0.80 m/s² and immediately after is −0.40 m/s².'),
  '02-03':study('Two four-second commands, each starting and ending at rest',['positive','negative','displacement','distance'],[
    ['Equal lobes, 2 s',{v2:0,v3:-.8},.5],['Equal lobes, 3 s',{v2:0,v3:-.8},.75],['Equal lobes, 4 s',{v2:0,v3:-.8}],
    ['Two reversals, 1.5 s',{v1:1,v2:-1,v3:1},.375],['Two reversals, 2 s',{v1:1,v2:-1,v3:1},.5],
    ['Two reversals, 2.5 s',{v1:1,v2:-1,v3:1},.625],['Two reversals, 3 s',{v1:1,v2:-1,v3:1},.75],
  ],'The leftward counter measures a positive length. Subtract it to recover position relative to the start. Add it to recover wheel travel. The equal lobes cancel in displacement. In the second run, leftward travel accumulates only from 1.5 to 2.5 s.'),
  '02-04':study('Acceleration and speed limits for an unchanged four-second command',['stop','acceleration','capacity'],[
    ['0.70 m/s², 0.70 m/s',{v1:.7,v2:.7,v3:.7}],
    ['0.55 m/s², 0.70 m/s',{v1:.7,v2:.7,v3:.7,accel:.55}],
    ['0.55 m/s², 0.90 m/s',{v1:.7,v2:.7,v3:.7,accel:.55,limit:.9}],
  ],'At 0.55 m/s², the one-second outer ramps can reach only 0.55 m/s. Raising the speed limit makes a taller middle marker possible. The original command still asks too much of both outer ramps.'),
  '03-01':study('A 12 kg assembly coasts under 8 N of floor resistance',['bodyMass','sumX','acceleration'],[
    ['Instrument',{pull:0,boundary:1}],['Sled alone',{pull:0,boundary:2}],['Both',{pull:0,boundary:0}],
  ],'The mount pushes left on the instrument with 1.333 N. The instrument pushes right on the sled by the same amount, partly canceling the floor resistance on that piece. Adding the first two horizontal sums cancels the internal pair.'),
  '03-02':study('A 36 N brake engages at 2 m/s',['stop','speed','a','x'],[
    ['12 kg at 0.5 s',{record:.5}],['12 kg at 2 s',{record:2}],['24 kg at 2 s',{mass:24,record:2}],
  ],'At 0.5 s the lighter cart is still slowing. Extending the recording shows its release, with zero acceleration once stopped. The heavier cart stays under the same force twice as long.'),
  '03-03':study('Braking a 12 kg sled from 2 m/s to rest',['absorbed','brake','peak'],[
    ['0.80 m stroke',{stroke:.8}],['1.60 m stroke',{stroke:1.6}],
  ],'The brake absorbs the same 24 J over twice the distance. Half the force suffices, so the positive peak absorption rate halves too. The corresponding power on the moving sled is negative.'),
  '03-04':study('A 12 kg sled at 2 m/s, with impulse sampled halfway through each 0.5 s pulse',['peak','impulse','stroke'],[
    ['Triangle',{profile:1},.5],['Front-loaded ramp',{profile:3},.5],
  ],'Each pulse ultimately removes 24 N·s of momentum. The front-loaded pulse removes three quarters by halfway, compared with half for the triangle. The sled spends less time traveling fast, shortening the full stroke.'),
  '04-01':study('A 100 N pull at the end of a 0.30 m horizontal handle, with no added couple',['parallel','arm','M'],[
    ['30°',{angle:30}],['150°',{angle:150}],['−30°',{angle:-30}],
  ],'Changing 30° to 150° reverses the force along the handle. The perpendicular distance and turning sense stay the same. Pulling below the handle reverses the turning sense while leaving the shortest distance positive.'),
  '04-02':study('A 600 N lamp measured from pin A, with roller B at 4 m',['left','right','moment'],[
    ['3 m',{position:3}],['4 m',{position:4}],['5 m',{position:5}],
  ],'The vertical reactions always add to 600 N. Beyond B the pin must pull down. A loose foot could lift there, so an unanchored stand would require a different model.'),
  '04-03':study('A 600 N apex load over a 4 m span',['rafter','chord','support'],[
    ['2 m rise',{height:2}],['1 m rise',{height:1}],
  ],'Each foot still supplies half the vertical load. The shallow rafter needs a larger compressive force to supply that vertical component. Its horizontal component, balanced by the tie, doubles.'),
  '04-04':study('A 400 N rightward push command with a 600 N lamp at 3.8 m and the hand at 2 m',['slide','tip','force'],[
    ['Friction 0.45',{push:400,position:3.8,mu:.45}],['Friction 0.25',{push:400,position:3.8,mu:.25}],
  ],'The calculation stops at the first limit. At higher friction the left foot unloads first. At lower friction the stage starts to slide while both feet still carry load. Neither trial predicts motion after onset.'),
  '05-01':study('Three coupons with the same 6 kN pull and 0.12 mm extension',['stress','strain','microstrain'],[
    ['200 mm, 50 mm²',{gauge:200}],['100 mm, 50 mm²',{gauge:100}],['100 mm, 100 mm²',{area:100}],
  ],'Halving the original gauge length doubles the strain. Doubling the original area halves the stress. The load and extension are separate test channels here. No common material law was imposed on these three samples.'),
  '05-02':study('A 100 mm gauge, modulus 200 GPa and yield stress 250 MPa',['stress','strain','plastic'],[
    ['First yield',{peak:.125},.5],['Released',{peak:.125}],['0.25% peak',{peak:.25},.5],['Released again',{peak:.25}],
  ],'These are separate pulls on initially unstrained coupons. Both peaks reach the same stress. The second peak contains another 0.125% strain that remains after the load is removed.'),
  '05-03':study('Two ties on a guided plate with different engagement points',['A','B','extension'],[
    ['1 kN',{load:1}],['1.6 kN',{load:1.6}],['2 kN',{load:2}],['6 kN',{load:6}],['6 kN, no slack',{load:6,slack:0}],
  ],'With 0.05 mm slack, tie A alone reaches 1.6 kN when the backup pin first touches the slot. Further pull is shared. Removing the slack makes the backup share the load from the start.'),
  '05-04':study('A 100 N·m torque and an 80 GPa shear modulus',['stress','twist','mass'],[
    ['20 mm solid, 0.4 m',{length:.4}],['20 mm solid, 0.8 m',{length:.8}],['28 mm outside, 21 mm bore, 0.8 m',{outer:28,bore:75}],
  ],'Doubling only the length doubles the lag and the mass while leaving the peak stress unchanged. Opening the bore in the larger shaft saves mass compared with the 20 mm solid shaft of equal length. Check both lag and stress before choosing.'),
  '06-01':study('A 100 N wheel at 0.40 m on a 1 m span',['V','M'],[
    ['Cut at 0.39 m',{position:.4,cut:.39}],['Cut at 0.40 m',{position:.4,cut:.40}],['Cut at 0.41 m',{position:.4,cut:.41}],
  ],'The instrument reports the right-hand shear at the load. Shear jumps by −100 N there, while the moment approaches 24 N·m from either side. The wheel initially has zero lever arm about the cut.'),
  '06-02':study('Width of a 5 mm thick cap on a 4 mm wide, 50 mm high stem',['y','If','Iw'],[
    ['20 mm',{flange:20}],['40 mm',{flange:40}],['60 mm',{flange:60}],
  ],'The centers sit 25 and 52.5 mm above the foot. At 40 mm width the parts have equal area and equally large centroid offsets. The stem still contributes more to I because its own material spreads over ten times the depth.'),
  '06-03':study('The same 100 N camera at midspan, with each pass zeroed before loading',['sag','stress','left','right'],[
    ['40 mm wide, 10 mm high',{edge:0}],['10 mm wide, 40 mm high',{edge:1}],
  ],'Sag measures the camera’s vertical drop. A nearby roof therefore moves up in the level camera’s frame. The gauge rounds the two drops to 3.13 mm and 0.20 mm. The reactions do not change.'),
  '06-04':study('An unbraced 2 m steel mast, with 400 mm² of area and 3 kN compression',['I','effective','critical'],[
    ['10 mm, pinned',{height:10}],['20 mm, pinned',{height:20}],['40 mm, pinned',{height:40}],['10 mm, fixed and free',{height:10,ends:1}],
  ],'With two pins the square has four times the weak-axis inertia of either long rectangle. Compare the two trials at 10 mm depth. Fixing the base and freeing the top doubles effective length relative to two pins, cutting the ideal load to one quarter.'),
  '07-01':study('A 12 mm pitch radius, starting at 180 rpm with a ramp of −600 rpm/s',['omega','speed','travel'],[
    ['0.20 s',ramp,.5],['0.30 s',ramp,.75],['0.40 s',ramp],
  ],'The head reaches its farthest point at 0.30 s. The motor reverses during the last tenth of a second, removing only a small part of the earlier positive travel.'),
  '07-02':study('A 0.16 kg head and 24 kg·mm² of shaft inertia under 0.09 N·m net torque',['load','alpha','a'],[
    ['6 mm',{...drive,radius:6}],['12 mm',{...drive,radius:12}],['12.5 mm',{...drive,radius:12.5}],['24 mm',{...drive,radius:24}],
  ],'Near 12 mm, the head contributes almost as much inertia as the rotor. The continuous optimum lies between 12 and 12.5 mm. The two available neighbors actually tie. The larger one gives the head more travel per radian but decreases angular acceleration in exactly the inverse proportion.'),
  '07-03':study('A 0.20 kg head released from 0.40 mm, compared with a simulated trace',['period','decay','fit'],[
    ['60 kN/m, ζ = 0.04',{trace:1,stiffness:60,damping:.04}],['80 kN/m, ζ = 0.04',{trace:1,stiffness:80,damping:.04}],
    ['80 kN/m, ζ = 0.03',{trace:1,stiffness:80,damping:.03}],
  ],'The stiffer spring shortens each cycle. At fixed stiffness, reducing damping makes the peaks last longer while barely shifting their spacing. Use several peaks to separate those clues before trying another fit.'),
  '07-04':study('A 6.63 ms split delay for a 0.32 kg head with a 72 kN/m spring',['first','residual','steady'],[
    ['Single command',{...pulse,profile:0}],['Two equal parts',{...pulse,profile:1}],['Compensated',{...pulse,profile:2}],
  ],'At a damping ratio of 0.035 the first oscillation loses amplitude before the second command arrives. Giving the earlier step a larger share helps cancel the transient. Read the final column separately for the continuing 75 Hz input.'),
  '08-01':study('An 18-tooth input at 1,200 rpm drives 54 teeth under 4 N·m input torque',['speed','efficiency','power'],[
    ['Direct, lossless',{efficiency:1}],['Idler, lossless',{efficiency:1,idler:1}],['Direct, 90% per mesh',{efficiency:.90}],['Idler, 90% per mesh',{efficiency:.90,idler:1}],
  ],'The idler introduces a second reversal. At 90% per mesh the second mesh transmits 90% of the power left by the first, so 81% reaches the output. The signed speed retains its magnitude.'),
  '08-02':study('A 24 N·m setting, nominal nut factor 0.20 and 10 mm bolt diameter',['low','high','extension'],[
    ['40 mm, no scatter',{scatter:0}],['40 mm, ±25%',{scatter:25}],['80 mm, ±25%',{scatter:25,length:80}],
  ],'The preload range spreads unevenly around 12 kN because the nut factor is in the denominator. Changing the active length alters the stretch for a given force while leaving the torque-to-force estimate unchanged.'),
  '08-03':study('External pull on a joint with 10 kN preload and bolt fraction 0.20',['bolt','clamp'],[
    ['5 kN',{preload:10,fraction:.2,load:5}],['11.5 kN',{preload:10,fraction:.2,load:11.5}],
    ['12.5 kN',{preload:10,fraction:.2,load:12.5}],['13.5 kN',{preload:10,fraction:.2,load:13.5}],['15 kN',{preload:10,fraction:.2,load:15}],
  ],'An extra 1 kN just before opening adds 0.20 kN to the bolt. The next 1 kN goes entirely into the bolt. Compression reaches zero at 12.5 kN and stays there once the faces separate.'),
  '08-04':study('A 21 N·m setting with ±20% nut factor spread, bolt fraction 0.25',['current','weak','strong'],[
    ['Cycle start',{torque:21,maximum:14},0],['Half cycle',{torque:21,maximum:14},.5],
  ],'Each stress column follows a different tightening through the same cycle. Subtract the first row from the second and halve the difference. The loose end has the greater alternating stress because that joint opens at the high pull.'),
  '09-01':study('A cylinder expanded from 1.20 to 2.40 L at 300 K',['n','p','gauge'],[
    ['Sealed, 100 kPa outside',{valve:0}],['Regulated, 100 kPa outside',{valve:1}],['Regulated, 110 kPa outside',{valve:1,surroundings:110}],
  ],'The regulator holds absolute pressure by admitting gas. Raising only the outside pressure then lowers the gauge reading by the same amount. A negative gauge reading still corresponds to positive absolute pressure here.'),
  '09-02':study('A sealed charge starts each stroke at 300 K and 1.20 L',['temperature','work','heat'],[
    ['Isothermal, volume ×2',{process:0}],['Constant pressure, volume ×2',{process:1}],['Insulated, volume ×2',{process:2}],['Insulated, volume ×0.7',{process:2,ratio:.7}],
  ],'For the same expansion, keeping pressure constant gives the largest area under the pressure path. In the last row work by the gas is negative. With no heat crossing the boundary, that compression raises the gas temperature.'),
  '09-03':study('Two routes from 300 K and 1.20 L to 450 K and 1.80 L',['work','heat','stored'],[
    ['Temperature first, midway',{order:0},.5],['Temperature first, end',{order:0}],['Volume first, end',{order:1}],
    ['Volume first, midway',{order:1},.5],
  ],'Compare the midway readings first. With temperature first, all the heat goes into storage. With volume first, the gas does work at constant temperature. At the end both runs store the same energy. Expanding the hotter gas requires more heat and delivers exactly that much extra work.'),
  '09-04':study('One complete engine cycle between 600 K and 300 K at volume ratio 2',['cycle','heatIn','efficiency','entropy'],[
    ['No recovery',{recovery:0}],['80% recovery',{recovery:80}],['Perfect recovery',{recovery:100}],
  ],'The store returns heat during the next warm-up. That reduces the heat drawn from the hot reservoir without altering the area of the gas loop. Only the ideal perfect-recovery case reaches the reversible limit.'),
  '10-01':study('A stationary liquid of density 930 kg/m³, with a tap 1.65 m below its surface',['column','gauge','head'],[
    ['Cover at −5.5 kPa',{cover:-5.5,depth:1.65,density:930}],['Vented',{depth:1.65,density:930}],
  ],'Venting raises the gauge reading by 5.5 kPa. The true tap depth is unchanged. The gauge pressure head equals that depth only after the gas pressure matches the room.'),
  '10-02':study('Share of 15.5 L/min sent through 12 mm hose A, with 18 mm hose B',['A','a','b'],[
    ['37%',{boreA:12,boreB:18,flow:15.5,share:37}],['31%',{boreA:12,boreB:18,flow:15.5,share:31}],['30%',{boreA:12,boreB:18,flow:15.5,share:30}],
  ],'At equal mean velocity, flow divides in proportion to area. The change in ranking puts the exact fraction between 30% and 31%. Which area should you divide by the sum of the two areas?'),
  '10-03':study('A 9 m line of 18 mm bore between vented tanks, with 0.8 m of lift',['Re','major','minor','head'],[
    ['0 L/min',{...tube,flow:0}],['1.5 L/min',{...tube,flow:1.5}],['12 L/min',{...tube,flow:12}],
  ],'At rest, only the elevation term remains. The next case lies in the laminar range and the last in the turbulent range. Using the same Darcy factor for both moving cases would miss that change.'),
  '10-04':study('Bypass conductance at 90% pump speed, with cooler resistances held fixed',['flow','head','A','B'],[
    ['Closed',{...loop,bypass:0}],['25%',{...loop,bypass:25}],['100%',{...loop,bypass:100}],
  ],'Opening the bypass moves the pump to higher flow and lower head. More head also goes into the common line. Less remains across the two coolers, so each passes less water.'),
  '11-01':study('A 28 W source connected through an 80 cm² pad to a 39 °C sink',['pad','joint','source'],[
    ['Original',pad],['Twice the conductivity',{...pad,k:3}],['Lower contact resistance',{...pad,contact:.2}],
  ],'At fixed heat rate, halving the pad resistance saves half its temperature drop. Reducing only the joint resistance by 0.15 K/W saves 4.2 K in this stack. Each change leaves the other drop intact.'),
  '11-02':study('A 26 W source in 31 °C air, with fin efficiency 0.65 and h in W/(m²·K)',['effective','conductance','rise'],[
    ['650 cm², h = 28',cooler],['No fins, h = 28',{...cooler,fins:0}],['650 cm², h = 21',{...cooler,h:21}],
  ],'Losing the entire fin pack cuts conductance much more than reducing h by a quarter. The warmer base must then build a larger temperature difference to remove the same 26 W.'),
  '11-03':study('A 45 °C case with 350 cm² exposed to a large black enclosure',['Tw','emit','absorb','net'],[
    ['ε = 0.75, walls 92 °C',{surface:45,surroundings:92,area:350,emissivity:.75}],
    ['ε = 0.30, walls 92 °C',{surface:45,surroundings:92,area:350,emissivity:.3}],
    ['ε = 0.30, walls 25 °C',{surface:45,surroundings:25,area:350,emissivity:.3}],
    ['ε = 0.30, walls 45 °C',{surface:45,surroundings:45,area:350,emissivity:.3}],
  ],'Subtract absorbed power from emitted power. The hotter hood gives a negative net outward rate. Lowering emissivity scales both one-way rates. At a fixed finish, cooling the walls changes absorption and can reverse the net direction. Equal temperatures give equal rates, even as the case continues to radiate.'),
  '11-04':study('A 72 °C case cools in 24 °C air with radiation switched off',['T','net','tau'],[
    ['12 W, start',cooldown,0],['12 W, 40 s',cooldown,1/3],['12 W, 80 s',cooldown,2/3],
    ['0 W, 40 s',{...cooldown,power:0},1/3],['0 W, 80 s',{...cooldown,power:0},2/3],['0 W, 120 s',{...cooldown,power:0}],
  ],'Conductance is 1.5 W/K in both runs. A 12 W input sustains an 8 K rise, giving a 32 °C equilibrium. With power off the target is 24 °C. Estimate the missing 120 s temperature with power on. The zero-power trial shows how much of the original excess remains after three time constants.'),
  '12-01':study('A 40.00 ± 0.02 mm slot and a printed tongue with ±0.08 mm size variation',['min','nominal','max'],[
    ['39.95 mm at 20 °C',{temperature:20}],['39.95 mm at 60 °C',{temperature:60}],['39.70 mm at 60 °C',{temperature:60,width:39.7}],
  ],'The listed widths specify the tongue at 20 °C. Its faster expansion closes the gap on heating. A narrower tongue helps the tightest hot pair, but check the loosest cold pair separately.'),
  '12-02':study('One inspection at 20 °C compared with the full production stack',['lower','upper','min','max'],[
    ['Original bounds',{}],['Finer gauge',{uncertainty:.005}],['Wider drawing tolerances',{frame:.08,strip:.05}],
    ['Wider tolerances, finer gauge',{frame:.08,strip:.05,uncertainty:.005}],
  ],'The gauge columns describe one inspection. Compare the two finer gauge trials. The measured interval fits the limits in both. Wider frame and strip tolerances still allow a production gap as small as zero.'),
  '12-03':study('Four full paths around a centered 36.20 mm pocket, with 0.50% width shrinkage',['margin','min','max'],[
    ['39.90 mm CAD, 0.45 mm pitch',{}],['39.90 mm CAD, 0.40 mm pitch',{bead:.4}],['40.20 mm CAD, 0.45 mm pitch',{cad:40.2}],
  ],'A smaller pitch reduces the required wall without changing the outside fit. The wider body provides enough wall but leaves interference in a tight assembly. Both tests have to pass on the same part.'),
  '12-04':study('A fixed simulated fixture and a separate proposed carriage, checked through 60 °C',['error','min','max'],[
    ['Shared coefficient, 39.95 mm CAD',{model:0}],['Separate coefficients, 39.95 mm CAD',{model:1}],['Separate coefficients, 39.90 mm CAD',{model:1,cad:39.9}],
  ],'The simulated gap changes at 30, 40, 50 and 60 °C are −0.023, −0.046, −0.069 and −0.091 mm. Separate expansion coefficients bring the largest fixture discrepancy below 0.005 mm. Narrowing the proposed part then changes the service interval only. It supplies no additional evidence about the fixture model.'),
}

const computed=new WeakMap<Rig,ReadingComparison>()
export function readingFor(rig:Rig):ReadingComparison {
  const cached=computed.get(rig)
  if(cached)return cached
  const study=studies[rig.id]
  if(!study)throw new Error('Missing reading comparison for '+rig.id)
  const rows=study.trials.map(([label,overrides,fraction=1])=>{
    const inputs=rig.normalize(overrides)
    const {metrics,warning}=rig.solve(inputs,fraction)
    const readings=study.columns.map(key=>{
      const value=metrics.find(m=>m.key===key)
      if(!value||!Number.isFinite(value.value))throw new Error('Invalid metric '+key+' for '+rig.id+' trial '+label)
      return value
    })
    return {label,inputs,fraction,readings,...(warning?{warning}:{})}
  })
  const comparison={caption:study.caption,rows,interpretation:study.interpretation}
  computed.set(rig,comparison)
  return comparison
}
