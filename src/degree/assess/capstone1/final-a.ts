import type {Assessment} from '../../types'

export default {
  id:'final-a', title:'Senior design I · Definition and development · Final A', minutes:160,
  description:'Review independent engineering proposals for the classroom route plotter. Trace a change through mechanics, interfaces and test evidence. Use the supplied synthetic conditions for each decision.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A preliminary classroom plotter bridge is simply supported over 600 mm. Treat a 12 N central pen load as the only transverse load and use E = 70 GPa. The allowed midspan movement relative to the board is 0.10 mm. Under small-deflection Euler–Bernoulli bending, what minimum second moment of area about the bending axis is required?',
      math:String.raw`\delta_{\rm mid}=PL^3/(48EI)`,
      label:'Minimum second moment', unit:'mm⁴', value:12*600**3/(48*70000*.10), abs:0.5,
      slips:[
        {value:12*600**3/(3*70000*.10),feedback:'The 1/3 factor describes a cantilever with end load. Use the specified central load between simple supports.'},
        {value:12*600**3/(48*70*.10),feedback:'Using millimeters and newtons requires E in N/mm². Convert 70 GPa to 70 000 MPa.'},
      ],
      hint:'Choose one length unit for the span, movement and material modulus, then invert the deformation limit.',
      solution:[
        {text:'With E = 70 000 N/mm² the bending requirement is',math:String.raw`I\ge\frac{12(600)^3}{48(70000)(0.10)}=7714.29\ \mathrm{mm^4}`},
        {text:'This is a threshold about the loaded axis for the given ideal supports. The chosen section needs at least this value before accounting for other effects.'},
      ],
      check:'An installed check should also measure support motion and carriage compliance relative to the board, both absent from the beam equation.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A route plotter moves a pen in +x at constant speed. The controller records a trigger coordinate, but visible ink begins after a measured 15 ms actuator delay. A reverse stroke has the same delay magnitude and opposite velocity. Which compensation strategy correctly targets the desired start of ink under this model?',
      correct:2,
      options:[
        {text:'Subtract the same positive distance for strokes in either direction.',feedback:'The shift reverses with signed motion and changes with speed.'},
        {text:'Delay the command another 15 ms after reaching the intended coordinate.',feedback:'This adds travel beyond the original late mark.'},
        {text:'Subtract signed velocity times delay from the target.',feedback:'Over the lag the pen then advances by the offset and reaches the desired coordinate when marking starts.'},
        {text:'Reset the motor encoder to zero after the delayed mark appears.',feedback:'A new coordinate origin would shift other events and does not remove physical travel during the actuator lag.'},
      ],
      hint:'Predict where the pen will be at first contact given a proposed command coordinate.',
      solution:[
        {text:'For constant signed velocity v during delay d,',math:String.raw`x_{\rm mark}=x_{\rm command}+vd`},
        {text:'Solve for the command location and exercise positive and negative passes separately. Check whether the delay changes with cartridge or speed.'},
      ],
      check:'If acceleration occurs during the delay, integrate actual velocity over the lag rather than using one constant-speed correction.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'An educational plotter illuminates its route for a camera check. A lamp takes 18 W of electrical power during each 3 ms pulse and 1.0 W between pulses. Pulses arrive 80 times per second with no overlap. The controller draws another steady 5 W. Find the mean combined electrical input during this inspection mode.',
      label:'Mean input', unit:'W', value:10.08, abs:0.005,
      slips:[
        {value:9.32,feedback:'This excludes lamp standby consumption between pulses.'},
        {value:23,feedback:'This is the simultaneous peak while a pulse is active. Average the two lamp states over a complete interval.'},
      ],
      hint:'Calculate the active fraction of time and use both lamp power states before adding the continuous load.',
      solution:[
        {text:'The pulse fraction is 80 × 0.003 = 0.24.',math:String.raw`\bar P_{\rm lamp}=0.24(18)+0.76(1)=5.08\ \mathrm W`},
        {text:'Add the controller once over the full interval.',math:String.raw`\bar P_{\rm total}=5.08+5=10.08\ \mathrm W`},
      ],
      check:'The mean lies between the 6 W standby and 23 W pulse states. Supply peak demand and thermal average are different checks.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'In a classroom plotter simulation a fault flag appears at coordinate x while the carriage moves at +120 mm/s. For the next 48 ms the drive accelerates at +400 mm/s² until speed reaches 130 mm/s, then holds that speed for the rest of the interval. Braking starts at 48 ms with constant acceleration −1200 mm/s² until rest. Assume no rebound or later motion. What is the greatest x that keeps the stop at or before the simulated boundary of 39.5 mm?',
      label:'Latest flag coordinate', unit:'mm', value:39.5-125*.025-130*.023-130**2/2400, abs:0.01,
      slips:[
        {value:125*.025+130*.023+130**2/2400,feedback:'That is the travel after the flag. Work back from the boundary to locate the flag.'},
        {value:39.5-120*.048-200*.048**2-(120+400*.048)**2/2400,feedback:'The speed reaches its ceiling before the interval ends. Include a constant-speed segment and start braking from the capped speed.'},
        {value:39.5-120*.048-120**2/2400,feedback:'The flag alone does not freeze the speed. The continued drive increases both travel during the lag and the speed at brake onset.'},
      ],
      hint:'Mark the speed ceiling on a velocity–time sketch. The flag coordinate plus the area under the curve gives the stopping coordinate.',
      solution:[
        {text:'The carriage takes 25 ms to gain the last 10 mm/s. It then travels at 130 mm/s for 23 ms.',math:String.raw`t_c=(130-120)/400=0.025\ \mathrm s`},
        {text:'Use the average speed in the ramp and the full speed in the hold. Braking adds a third, triangular area. Distances are in millimeters.',math:String.raw`d_{\rm lag}=125(0.025)+130(0.023)=6.115,\quad d_{\rm brake}=\frac{130^2}{2(1200)}\approx7.0417`},
        {text:'The limiting flag places the stop exactly on the model boundary.',math:String.raw`x_{\max}=39.5-6.115-130^2/2400\approx26.3433\ \mathrm{mm}`},
      ],
      check:'Braking lasts 130/1200 s at a mean speed of 65 mm/s. Adding that travel and the lag distance to 26.3433 mm recovers the boundary to the displayed precision.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'The plotter team records an 11 s automatic mark cycle. The client’s requirement is that an educator deliver 35 accepted maps per lesson and return the single station to a reusable state. Which process study directly tests the client outcome?',
      correct:0,
      options:[
        {text:'Count approved maps in lessons timed from setup through cleanup.',feedback:'The observation boundary and delivered unit match the stated educational service.'},
        {text:'Estimate lesson demand from the time for 35 unloaded motions.',feedback:'This omits acceptance, handling and the resource needed for reset.'},
        {text:'Estimate production from the shortest measured marking cycle.',feedback:'The shortest motion is not representative of mix, retries or service overhead.'},
        {text:'Count accepted motor commands after deducting encoder faults.',feedback:'A valid command does not establish an accepted finished route on a reusable board.'},
      ],
      hint:'Match the observation window and accepted unit to the exact service statement.',
      solution:[
        {text:'The client receives a usable map. Time begins before setup and ends only when the station is available for another lesson.'},
        {text:'Use representative lesson sizes, route complexity and educator tasks. Retain failed attempts in the elapsed-time and yield record.'},
      ],
      check:'An 11 s cycle remains a useful subsystem measure. It cannot alone predict accepted maps per lesson.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'Interchangeable marker cartridges fit an opening of 16.00 ± 0.08 mm. The cartridge is 15.50 ± 0.10 mm wide and a separate flat liner occupies 0.20 ± 0.03 mm on one side. Treat all limits as independently attainable. The required total free width is at least 0.12 mm. Find signed worst-case margin, minimum available free width minus required width.',
      label:'Clearance margin', unit:'μm', value:-30, abs:0.2,
      slips:[
        {value:90,feedback:'This is the smallest available clearance. Subtract the 120 μm required clearance to get margin.'},
        {value:180,feedback:'The nominal gap exceeds the requirement by this amount. Consider the adverse opening, cartridge and liner dimensions.'},
      ],
      hint:'Use a signed dimension loop and find the combination that leaves the least open space.',
      solution:[
        {text:'Sketch the width budget as a signed stack. Each part occupies room inside the opening. Since either a larger part or a smaller opening reduces free width, choose those extremes together.',math:String.raw`g=W_{\rm opening}-W_{\rm cartridge}-W_{\rm liner},\qquad g_{\rm nominal}=0.30\ \mathrm{mm}`},
        {text:'The smallest opening meets the widest cartridge and thickest liner.',math:String.raw`g_{\min}=15.92-15.60-0.23=0.09\ \mathrm{mm}`},
        {text:'The required 0.12 mm exceeds this bound.',math:String.raw`M=0.09-0.12=-0.03\ \mathrm{mm}=-30\ \mu\mathrm m`},
      ],
      check:'The permitted limits include a combination that fails the design rule. One favorable fit cannot establish interchangeability.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'The controlled mark-start requirement permits at most 0.45 mm of absolute position error. The release test reserves a hard 0.05 mm measurement allowance. A separate mechanical registration term can contribute up to 0.16 mm. At 80 mm/s constant drawing speed, find the largest allowed magnitude of residual pen-actuation timing error if this is the only remaining term and all signs can align.',
      label:'Timing allowance', unit:'ms', value:3, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Some of the position allowance remains unused. Set aside both fixed error terms and convert the remaining distance to a time at drawing speed.",
        above:"The mark could start outside its allowed band. Convert the delay to seconds, multiply by drawing speed and add both other errors in the same direction."
      },
      slips:[
        {value:3.625,feedback:'The physical allocation alone leaves 0.29 mm, but the comparison also needs its measurement allowance.'},
        {value:5.625,feedback:'This spends all allowed error on timing. Reserve the two stated non-timing terms first.'},
      ],
      hint:'Write a single inequality for the guarded mark coordinate, then convert available travel into time.',
      solution:[
        {text:'The available timing displacement is 0.24 mm.',math:String.raw`0.16+80|\Delta t|+0.05\le0.45`},
        {text:'Divide by 80 mm/s.',math:String.raw`|\Delta t|\le0.24/80=0.003\ \mathrm s`},
      ],
      check:'A 3 ms residual at the given speed contributes 0.24 mm. A faster drawing mode would tighten the timing allowance.',
    }},
    {week:'13',task:{
      kind:'choice',
      prompt:'A correction map for board distortion is fitted from twelve fiducials on one board. The team reports accuracy on exactly those twelve fitted observations and calls it independent verification across all boards. Which next test most directly challenges that claim?',
      correct:3,
      options:[
        {text:'Fit a higher-order map to those same points until their residuals approach zero.',feedback:'Reducing training residuals may increase sensitivity away from the fitted points and says little about a new board.'},
        {text:'Repeat the arithmetic with a second spreadsheet while keeping the same observations.',feedback:'Independent reduction can check numerical errors but does not introduce new physical test cases.'},
        {text:'Relabel the fitted fiducials as acceptance locations and omit the calibration history.',feedback:'Reusing fitted data without disclosure obscures dependence and cannot support the broader claim.'},
        {text:'Test the fixed map on fresh marks across the field on reseated boards.',feedback:'Withheld marks and new board placements test the transfer that the original observations could not establish.'},
      ],
      hint:'Separate the observations used to fit parameters from the cases used to test a claim.',
      solution:[
        {text:'Retain the fitted residuals as calibration evidence and lock the configuration before evaluation.'},
        {text:'Measure representative unseen positions and boards with an independent reference and the predefined acceptance rule. Record failed cases before any refitting.'},
      ],
      check:'Changing the correction after seeing an acceptance set requires a new independent challenge for the revised map.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A pilot logs four simple routes and four detailed routes. Mean full-station times fall from 36 to 26 s for simple maps and from 80 to 68 s for detailed ones. Forecast volumes are 30 simple and 10 detailed jobs per week. Assume the class-specific differences remain valid. Find the expected weekly time saved in minutes.',
      label:'Weekly time saved', unit:'min', value:7, abs:0.005,
      slips:[
        {value:440/60,feedback:'The pilot has equal representation of route classes. The forecast week does not.'},
        {value:420,feedback:'This is the saving in seconds. Convert to minutes or specify seconds explicitly.'},
      ],
      hint:'Apply each class’s time change to its actual forecast volume before combining.',
      solution:[
        {text:'A simple map saves 10 s and a detailed map saves 12 s.',math:String.raw`S=30(36-26)+10(80-68)=420\ \mathrm s`},
        {text:'Convert to minutes for the report.',math:String.raw`420/60=7.0\ \mathrm{min}`},
      ],
      check:'The weighted mean saving is 10.5 s per forecast job, between the two class-specific values.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'The plotter’s earlier verification covered lateral force magnitudes through 1.60 N and mount moment magnitudes through 56 N·mm. The review permits each bound to carry forward separately only if it covers every revised case. A heavier 0.50 kg cartridge now sits closer to the support, at a perpendicular lever arm of 20 mm. Check accelerations of +3 and −4 m/s². For this screen use only lateral inertia force ma and its moment. Which earlier bounds cover both revised cases?',
      correct:1,
      options:[
        {text:'The force bound alone still covers both cases.',feedback:'The reverse stroke reaches 2.00 N in magnitude. At the shorter lever arm this still produces only 40 N·mm.'},
        {text:'Only the moment bound covers both cases.',feedback:'The moment reaches at most 40 N·mm. The reverse stroke lies outside the verified force envelope.'},
        {text:'Both bounds still cover the revised cases.',feedback:'A signed comparison to a positive force limit would miss the reverse stroke. Apply the stated magnitude rule.'},
        {text:'Neither bound covers the revised cases.',feedback:'The larger force invalidates its own bound. The shorter lever arm keeps moment within the earlier test range.'},
      ],
      hint:'List the two force magnitudes and their respective moments. Compare the larger entry in each column with its own prior bound.',
      solution:[
        {text:'The acceleration signs differ, so retain both cases before comparing magnitudes.',math:String.raw`F=(1.50,-2.00)\ \mathrm N,\quad |M|=(30,40)\ \mathrm{N\,mm}`},
        {text:'The force exceeds its former bound by 0.40 N. The moment still has 16 N·mm of headroom. Carry forward only the moment bound and reopen the force check.'},
      ],
      check:'At the 20 mm arm, the old moment envelope extends to 2.8 N. The 2.00 N case lies between the two equivalent force thresholds, so the checks can disagree.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A drawing board locator shifts the board +0.10 mm along the plotter x axis. Along that same axis the pen coordinate is the stage readout plus 0.06 mm. An additional late command of 2 ms occurs while moving at −70 mm/s. The stage setpoint assumes the unshifted board. Find signed mark error, actual mark minus desired coordinate measured on the shifted board.',
      label:'Mark error', unit:'mm', value:-0.18, abs:0.001,
      slips:[
        {value:0.02,feedback:'The board has moved in the positive machine direction. Subtract this datum motion when reporting a board-relative coordinate.'},
        {value:0.1,feedback:'The delayed command adds travel in the negative direction. Keep the carriage velocity signed.'},
      ],
      hint:'Predict the ink coordinate in the machine frame first, then express it relative to the actual board datum.',
      solution:[
        {text:'Let the desired board coordinate be X. The displaced board puts its physical target at X + 0.10 mm on the machine axis. The controller still aims for X. Compare both positions in the same frame before canceling X.',math:String.raw`x_{\rm target}=X+0.10,\qquad x_{\rm ink}=X+0.06+v\Delta t\quad\text{in mm}`},
        {text:'Pen offset and delayed deposition give a machine-frame departure of −0.08 mm.',math:String.raw`e_m=0.06+(-70)(0.002)=-0.08\ \mathrm{mm}`},
        {text:'A positive datum shift further reduces the indicated board coordinate.',math:String.raw`e_b=e_m-0.10=-0.18\ \mathrm{mm}`},
      ],
      check:'Moving the board and actual mark by the same offset would leave the board-relative error unchanged.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A bridge is stiffened until its predicted vertical sag is below 0.06 mm. The client’s separate requirement is horizontal ink-location error. The pen is mounted at a tilted angle and its holder can rotate elastically. Which further analysis makes the structural result relevant to horizontal error?',
      correct:0,
      options:[
        {text:'Map sag and holder rotation into horizontal motion at pen contact.',feedback:'The relevant output is a coordinate transformation from structural motions to the actual mark location.'},
        {text:'Transfer vertical sag directly into horizontal error using a unit ratio.',feedback:'The coupling depends on orientation, offset and contact behavior. A one-to-one transfer is not given.'},
        {text:'Assign zero horizontal sensitivity to changes in vertical sag.',feedback:'A tilted or rotating pen can move laterally when its contact geometry changes.'},
        {text:'Normalize vertical sag by route length to estimate horizontal error.',feedback:'That ratio gives no dimensional horizontal error or calibrated contact geometry.'},
      ],
      hint:'Trace the motion from the measured structural point to the point that deposits ink.',
      solution:[
        {text:'A first-order mapping can include direct translation, angular offset and vertical sensitivity.',math:String.raw`\Delta x_{\rm ink}\simeq\Delta x+h\theta+k_z\Delta z`},
        {text:'Measure the sensitivities with representative pen force and cartridge geometry and verify the signed model against independent printed marks.'},
      ],
      check:'A vertical displacement allocation remains useful, but its effect on the customer coordinate depends on the measured or modeled sensitivity.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A classroom map plotter requires an uninterrupted 500 mm marking span at constant speed. The mechanism has 528 mm of travel including two equal run-in and run-out regions. The carriage accelerates and decelerates at 350 mm/s² from and to rest outside the marking span. What maximum cruise speed fits this travel under a symmetric trapezoidal profile?',
      label:'Maximum speed', unit:'mm/s', value:Math.sqrt(350*28), abs:0.05,
      slips:[
        {value:Math.sqrt(2*350*28),feedback:'Using the entire extra travel for the first ramp leaves no room for the exit ramp.'},
        {value:Math.sqrt(350*14),feedback:'Each 14 mm ramp obeys v² = 2as. Retain the factor of two for one ramp.'},
      ],
      hint:'Divide extra stroke between the two ramps and apply the constant-acceleration distance law.',
      solution:[
        {text:'Only 28 mm remains outside the marked span, giving 14 mm per ramp.',math:String.raw`v^2/(2a)\le14\ \mathrm{mm}`},
        {text:'Invert at the geometric limit.',math:String.raw`v_{\max}=\sqrt{2(350)(14)}\approx 98.995\ \mathrm{mm/s}`},
      ],
      check:'Check a commanded speed against √9800 mm/s before rounding. For example, 98.99 mm/s fits the stroke. At 99.00 mm/s the two ramps need 28.003 mm in total.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A pen carriage of mass 1.8 kg accelerates at 2.5 m/s² against 3 N of constant resistance. A belt pulley with a 12 mm pitch radius is driven directly by a motor, with no belt slip. Efficiency from motor shaft to carriage force is 0.90 in forward motion. Motor-side rotating inertia is 0.00024 kg·m² and has not been included in the carriage mass. Find the required motor torque.',
      label:'Motor torque', unit:'N·m', value:0.15, abs:0.0005,
      slips:[
        {value:0.1,feedback:'This is the input needed for translating force alone. Add torque to accelerate the rotating inertia.'},
        {value:.14/.9,feedback:'This applies the belt efficiency to the motor-side inertia as well. The rotating inertia is on the input side.'},
      ],
      hint:'Convert carriage acceleration to angular acceleration and keep the motor-side inertia outside the belt-loss correction.',
      solution:[
        {text:'The required carriage force is 7.5 N and its input torque is 0.10 N·m.',math:String.raw`\tau_t=(1.8\cdot2.5+3)(0.012)/0.90`},
        {text:'With no slip, the pulley needs an angular acceleration a/r. The rotor accelerates on the motor side of the stated efficiency boundary. Add its torque directly at the shaft after correcting the carriage demand for losses.',math:String.raw`\alpha=\frac{2.5}{0.012}=208.33\ldots\ \mathrm{rad/s^2},\qquad J\alpha=0.050\ \mathrm{N\,m}`},
        {text:'Add the rotor term at the shaft.',math:String.raw`\tau=\tau_t+0.00024(2.5/0.012)=0.150\ \mathrm{N\,m}`},
      ],
      check:'The 0.05 N·m rotational demand and 0.10 N·m translation demand add at a common shaft. Reflecting the rotor into carriage mass again would duplicate it.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'Two feasible plotter concepts receive aggregate scores of 78 and 74. Each score can vary independently by ±3 points under the current data, with priorities held fixed. Which conclusion and next action are warranted?',
      correct:3,
      options:[
        {text:'Select the 78-point design on the strength of its four-point lead.',feedback:'The adverse combination can reduce the leading score while raising the other by a total of six.'},
        {text:'Select the 74-point design for its greater potential increase.',feedback:'Both have the same uncertainty radius. The intervals do not establish a unique winner.'},
        {text:'Pool the two scores and treat the designs as tied.',feedback:'The measured gap contains information, and the uncertain contributions should guide the next test.'},
        {text:'Check the uncertain inputs that could reverse the nominal ranking.',feedback:'The current lower bound crosses zero, so the preferred concept is sensitive to the unresolved evidence.'},
      ],
      hint:'Form a difference interval using opposing endpoints of the two uncertain scores.',
      solution:[
        {text:'The nominal gap is four. Each score can contribute a three-point adverse shift.',math:String.raw`D_{\min}=75-77=-2,\qquad D_{\max}=81-71=10`},
        {text:'Trace the gap to criterion weights and measurement ranges. A useful comparison narrows terms capable of changing its sign.'},
      ],
      check:'A fixed weighting scheme does not eliminate uncertainty in the underlying physical measurements.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A route-inspection lamp delivers 0.60 W of optical power to one reusable board patch during a continuous 12 s check. The patch absorbs 40% of incident light. Its lumped heat capacity is 3.0 J/K and loss conductance is 0.12 W/K to ambient. It starts at ambient. Estimate temperature rise after the check under this constant-property model.',
      math:String.raw`C\dot\theta=P_{\rm abs}-G\theta`,
      label:'Temperature rise', unit:'ΔK', value:2*(1-Math.exp(-.48)), abs:0.002,
      slips:[
        {value:0.96,feedback:'This assumes all absorbed heat stays in the patch. Include heat transfer back to ambient.'},
        {value:5*(1-Math.exp(-.48)),feedback:'This treats all incident light as absorbed. The supplied absorptance is 40%.'},
      ],
      hint:'Compute absorbed power, the long-time rise and the thermal time constant.',
      solution:[
        {text:'At equilibrium the absorbed power equals the loss Gθ. Subtract this equilibrium rise from the transient equation. The difference decays exponentially and starts at minus the equilibrium rise because the patch begins at ambient.',math:String.raw`\theta_\infty=\frac{P_{\rm abs}}G,\quad z=\theta-\theta_\infty,\quad \dot z=-\frac GC z,\quad z(0)=-\theta_\infty`},
        {text:'Only 0.24 W heats the patch. The asymptotic rise is 2 K and the time constant is 25 s.',math:String.raw`\theta(t)=(P_{\rm abs}/G)[1-\exp(-Gt/C)]`},
        {text:'Evaluate the transient at 12 s.',math:String.raw`\theta(12)=2(1-e^{-0.48})=0.7624\ \mathrm K`},
      ],
      check:'This is less than both the no-loss rise of 0.96 K and the 2 K long-time rise. It applies to the assumed lumped patch.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A plotter bill of materials lists a 24 V supply rated for 3.2 A continuous output. Simultaneous steady loads are 32 W for the drive electronics, 14 W for illumination and a 12 W low-voltage controller fed through a converter of 80% efficiency. The review requires 15% of supply nameplate power to remain unused. Find signed remaining margin after this reserve.',
      label:'Power margin', unit:'W', value:4.28, abs:0.01,
      slips:[
        {value:15.8,feedback:'This is the raw spare power before reserving 15% of nameplate capacity.'},
        {value:7.28,feedback:'The controller requires 12 W at the converter output. Include the upstream conversion loss.'},
      ],
      hint:'Place all loads at the 24 V supply boundary and remove the specified reserve from available power.',
      solution:[
        {text:'The usable continuous capacity is 85% of 24 × 3.2 W.',math:String.raw`P_{\rm used}=32+14+12/0.80=61\ \mathrm W`},
        {text:'Subtract simultaneous demand from reserved capacity.',math:String.raw`M=0.85(24)(3.2)-61=4.28\ \mathrm W`},
      ],
      check:'The continuous power check leaves a positive margin. It does not bound transient current, supply droop or connector heating.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'Two simulated monitors estimate carriage position independently in software but share one unverified encoder and power rail. A review treats the two risks of reporting the wrong position as independent. Which gap matters most?',
      correct:1,
      options:[
        {text:'Independence requires identical processing to prevent disagreement.',feedback:'Identical processing cannot detect common errors in the shared physical measurement.'},
        {text:'Common sensing and power permit one fault to affect both estimates.',feedback:'Shared sensing and supply dependencies can defeat an independence assumption even when the algorithms differ.'},
        {text:'Agreement during normal motion supports treating the failure risks as independent.',feedback:'Agreement can occur because both computations share the same faulty input.'},
        {text:'A higher polling rate would separate the two position failure risks.',feedback:'Faster observation cannot restore missing supply voltage or recover information absent from both channels.'},
      ],
      hint:'Trace each reported quantity back through its sensing and power dependencies.',
      solution:[
        {text:'Both reported positions descend from at least two common resources. A single resource error can enter both channels without a discrepancy.'},
        {text:'Document those paths and define independent observations for simulated shared-input challenges. Quantify conditional miss rates only under their supported conditions.'},
      ],
      check:'Diverse algorithms may address some processing errors while leaving physical dependencies unchanged.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A plotter review has 61 valid independent map jobs with no rejections under a frozen setup. Plan a fixed total sample size. Assume that all eligible jobs have the same rejection probability and use the supplied one-sided 95% zero-rejection limit. The target upper limit is 3%. The remaining jobs can be booked only in blocks of five. In each block exactly one reserved job is a calibration check excluded by design. The other four are independent map jobs under the same conditions. Assuming no rejections among them, how many additional job slots must be booked at minimum, including calibration slots?',
      math:'p_U=1-0.05^{1/n},\\qquad n=\\text{number of independent map jobs}',
      label:'Additional job slots', unit:'', value:50, abs:0, discrete:{"count":['slot', 'slots', 'job slot', 'job slots', 'job', 'jobs', 'trial', 'trials']},
      slips:[
        {value:38, feedback:'This many more valid map jobs would reach the statistical target. Include the calibration slots and complete blocks.'},
        {value:40, feedback:'Eight blocks produce only 32 valid jobs. Add those to the original 61 and check the limit.'},
        {value:45, feedback:'Nine blocks produce 36 valid jobs for 97 in total. The target needs more.'},
      ],
      hint:'Solve for the required number of valid independent map jobs. Deduct the 61 already complete before converting to blocks.',
      solution:[
        {text:'For zero observed rejections choose n so that 0.05 raised to the power 1/n is at least 0.97.', math:'n\\ge\\frac{\\ln(0.05)}{\\ln(0.97)}\\quad\\Longrightarrow\\quad n_{\\min}=99'},
        {text:'The gap is 38 valid map jobs. Four per block requires ten complete blocks.', math:'5\\left\\lceil\\frac{99-61}{4}\\right\\rceil=50\\ \\text{slots}'},
      ],
      check:'Nine blocks give 97 eligible jobs. Ten give 101. Check the upper limit at both counts. A rejection would invalidate this zero-rejection calculation.',
    }},
    {week:'14',task:{
      kind:'number',
      prompt:'At the plotter’s design review a 480 mm stroke must fit within 7.2 s including fixed serial overhead of 1.2 s. Physical pen-onset uncertainty after calibration is at most 2.5 ms. Its allowed spatial contribution is 0.21 mm. A separate motion controller permits speeds up to 90 mm/s. With constant drawing speed, find the highest feasible common speed in mm/s.',
      label:'Upper feasible speed', unit:'mm/s', value:84, abs:0, context:'specified limit',
      limitFeedback:{
        below:"A faster stroke is possible. The deadline sets a minimum speed. Compare the upper speed allowed by pen timing with the controller cap.",
        above:"A late pen can shift the mark too far. Multiply your speed by the onset uncertainty in seconds and compare the result with the distance allocated to the pen."
      },
      slips:[
        {value:80,feedback:'This is the lower speed needed for timing. The question asks for the upper edge of the common interval.'},
        {value:90,feedback:'At this rate the residual pen-onset displacement could reach 0.225 mm, exceeding its allocation.'},
      ],
      hint:'Intersect timing, motion and spatial-error bounds at the same signed speed magnitude.',
      solution:[
        {text:'The stroke-time lower bound is',math:String.raw`v\ge480/(7.2-1.2)=80\ \mathrm{mm/s}`},
        {text:'While the pen is moving, a timing offset can shift the mark by speed times the offset. Here 2.5 ms is 0.0025 s. This imposes a speed ceiling even if the motion controller can run faster.',math:String.raw`v|\Delta t|_{\max}\le0.21\ \mathrm{mm}\quad\Rightarrow\quad0.0025v\le0.21\quad(v\text{ in mm/s})`},
        {text:'The pen allocation and controller cap provide the upper bounds.',math:String.raw`v\le\min(0.21/0.0025,90)=84\ \mathrm{mm/s}`},
      ],
      check:'The common interval is 80 to 84 mm/s. At 84 mm/s the automatic interval is about 6.91 s and the onset allocation is exactly consumed.',
    }},
  ],
} satisfies Assessment
