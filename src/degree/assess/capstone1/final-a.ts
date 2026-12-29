import {discrete} from '../../discrete'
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
      prompt:'In a simulated fault challenge the marker carriage moves at 120 mm/s when a position disagreement begins. During the next 30 ms it may accelerate forward at 400 mm/s². It then decelerates at a constant 1200 mm/s² to rest. Assume no rebound or later drive. Find forward travel from disagreement onset in this adverse case.',
      label:'Fault travel', unit:'mm', value:11.04, abs:0.01,
      slips:[
        {value:9.6,feedback:'This treats speed as constant over the delay and starts braking at 120 mm/s. Include the forward acceleration.'},
        {value:7.26,feedback:'This is braking travel from the higher speed. Add the travel accumulated before deceleration begins.'},
      ],
      hint:'Update both position and speed over the delay. Use the updated speed in the braking calculation.',
      solution:[
        {text:'At the start of braking, speed has grown to 132 mm/s.',math:String.raw`d_1=120(0.030)+\tfrac12(400)(0.030)^2=3.78\ \mathrm{mm}`},
        {text:'The braking segment contributes 7.26 mm.',math:String.raw`d=3.78+132^2/[2(1200)]=11.04\ \mathrm{mm}`},
      ],
      check:'This model predicts motion after a specific simulated event. Independent testing would be needed to establish the assumed detection and deceleration bounds.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'The plotter team records an 11 s automatic mark cycle. The client’s requirement is that an educator deliver 35 accepted maps per lesson and return the single station to a reusable state. Which process study directly tests the client outcome?',
      correct:0,
      options:[
        {text:'Count accepted maps each lesson from setup through cleanup.',feedback:'The observation boundary and delivered unit match the stated educational service.'},
        {text:'Run 35 automatic motions without boards and multiply the motion time by 35.',feedback:'This omits acceptance, handling and the resource needed for reset.'},
        {text:'Measure the shortest completed mark cycle and assume every request takes that time.',feedback:'The shortest motion is not representative of mix, retries or service overhead.'},
        {text:'Count accepted motor commands and subtract only the encoder faults.',feedback:'A valid command does not establish an accepted finished route on a reusable board.'},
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
      label:'Timing allowance', unit:'ms', value:3, abs:0.002,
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
      prompt:'The route-plotter review is based on a light pen carriage and an approved pen-contact force. The drawing package now specifies a heavier cartridge on a longer offset. Interface dimensions still fit. The review rule requires every changed load or error term to be recalculated and its verification case identified. Which decision is supported?',
      correct:1,
      options:[
        {text:'Carry approval forward on the unchanged mating dimensions.',feedback:'Fit alone does not address increased inertia, bending load or the effect of angular error at a longer offset.'},
        {text:'Recalculate affected loads and errors and link tests to the new design.',feedback:'The changed mass and lever arm affect several existing assumptions even when the mechanical interface still fits.'},
        {text:'Restart every decision from the original interviews and ignore unchanged evidence.',feedback:'The rule calls for tracing affected terms. Unchanged records can remain with their stated applicability.'},
        {text:'Raise the motor torque limit and retain all earlier registration evidence automatically.',feedback:'Increased torque would not resolve the longer offset’s error contribution or verify the new structural loading.'},
      ],
      hint:'Trace which equations and measurements depend on mass and on the offset from the measured coordinate.',
      solution:[
        {text:'For small rotation, the offset term is approximately hθ. Inertial force depends on moving mass.',math:String.raw`e_{\rm offset}\simeq h\theta,\qquad F_i=ma`},
        {text:'Update the linked budgets, assign reviewers and require new tests where the earlier load and offset no longer represent the design. Preserve the old records with their revision identifiers.'},
      ],
      check:'A design review can approve work toward a defined test without asserting that the revised hardware has already passed.',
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
        {text:'Relate sag and tilt to the pen’s horizontal shift on the board.',feedback:'The relevant output is a coordinate transformation from structural motions to the actual mark location.'},
        {text:'Treat every micrometer of vertical movement as one micrometer of horizontal error.',feedback:'The coupling depends on orientation, offset and contact behavior. A one-to-one transfer is not given.'},
        {text:'Exclude vertical sag from the horizontal error model.',feedback:'A tilted or rotating pen can move laterally when its contact geometry changes.'},
        {text:'Divide the predicted vertical sag by the plotted route length.',feedback:'That ratio gives no dimensional horizontal error or calibrated contact geometry.'},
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
        {text:'Invert at the geometric limit.',math:String.raw`v_{\max}=\sqrt{2(350)(14)}=98.995\ \mathrm{mm/s}`},
      ],
      check:'A 100 mm/s choice would require 28.57 mm of ramp travel, exceeding the stated available stroke.',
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
        {text:'The 78-point concept wins all permitted comparisons because it leads by four.',feedback:'The adverse combination can reduce the leading score while raising the other by a total of six.'},
        {text:'The 74-point concept should win because it has greater upside.',feedback:'Both have the same uncertainty radius. The intervals do not establish a unique winner.'},
        {text:'Average the two concepts into a tie without keeping the underlying criteria.',feedback:'The measured gap contains information, and the uncertain contributions should guide the next test.'},
        {text:'Test the decisive uncertain criterion since the gap spans −2 to +10.',feedback:'The current lower bound crosses zero, so the preferred concept is sensitive to the unresolved evidence.'},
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
        {text:'The two functions should use the same software to eliminate disagreement.',feedback:'Identical processing cannot detect common errors in the shared physical measurement.'},
        {text:'Both estimates depend on the same unverified hardware.',feedback:'Shared sensing and supply dependencies can defeat an independence assumption even when the algorithms differ.'},
        {text:'Two outputs that agree during normal motion prove independent monitoring.',feedback:'Agreement can occur because both computations share the same faulty input.'},
        {text:'Polling faster would separate the two channels’ failure risks.',feedback:'Faster observation cannot restore missing supply voltage or recover information absent from both channels.'},
      ],
      hint:'Trace each reported quantity back through its sensing and power dependencies.',
      solution:[
        {text:'Both reported positions descend from at least two common resources. A single resource error can enter both channels without a discrepancy.'},
        {text:'Document those paths and define independent observations for simulated shared-input challenges. Quantify conditional miss rates only under their supported conditions.'},
      ],
      check:'Diverse algorithms may address some processing errors while leaving physical dependencies unchanged.',
    }},
    {week:'13',task:discrete({
      kind:'number',
      prompt:'For a classroom demonstration plan, each completed map job is modeled as an independent trial with a common unknown rejection probability p. With zero observed rejections, the one-sided 95% upper limit is supplied below. How many complete jobs are needed at minimum for this limit to be at most 2.5%?',
      math:String.raw`p_U=1-0.05^{1/n}`,
      label:'Required jobs', unit:'', value:119, abs:0,
      slips:[
        {value:118,feedback:'The continuous lower bound is just above 118. Evaluate the inequality before choosing the integer count.'},
        {value:120,feedback:'The simple rule of three gives this approximation. The supplied exact expression permits one fewer job.'},
      ],
      hint:'Solve for n using logarithms or evaluate the two neighboring whole counts. Keep the definition of a complete job.',
      solution:[
        {text:'If the rejection probability were exactly 2.5%, a job would pass with probability 0.975. Independence makes the probability of n consecutive passes a product. Require that outcome to have probability at most 5% under this boundary value.',math:String.raw`(0.975)^n\le0.05\quad\Rightarrow\quad n\ln(0.975)\le\ln(0.05)`},
        {text:'Rearrange the upper-limit condition.',math:String.raw`n\ge\ln(0.05)/\ln(0.975)=118.325`},
        {text:'Round up to 119 independently completed jobs with no rejections under this plan.'},
      ],
      check:'A sequence of 119 position samples in one job does not meet the independent job definition. The final bound depends on representative, complete observations.',
    },{count:['job','jobs','trial','trials']})},
    {week:'14',task:{
      kind:'number',
      prompt:'At the plotter’s design review a 480 mm stroke must fit within 7.2 s including fixed serial overhead of 1.2 s. Physical pen-onset uncertainty after calibration is at most 2.5 ms. Its allowed spatial contribution is 0.21 mm. A separate motion controller permits speeds up to 90 mm/s. With constant drawing speed, find the highest feasible common speed in mm/s.',
      label:'Upper feasible speed', unit:'mm/s', value:84, abs:0.01,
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
