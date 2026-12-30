import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Senior design I · Definition and development · Final B', minutes:160,
  description:'Conduct a design review for a tabletop astronomy carousel. The records are fictional and each question is self-contained. Distinguish compliance by design from evidence on the assembled exhibit.',
  questions:[
    {week:'08',task:{
      kind:'choice',
      prompt:'A museum carousel reads angle at its central shaft. A lightweight mask is fitted at the rim. The stiffness calculation predicts negligible shaft rotation but leaves mask flexure and pocket clearance unmodeled. The acceptance coordinate is the tangential position of a star opening at the rim. Which check most directly addresses the missing terms?',
      correct:3,
      options:[
        {text:'Increase the shaft count resolution and compare angular readings over repeated revolutions.',feedback:'Finer shaft readout cannot measure relative motion within the mask holder.'},
        {text:'Compare motor rotation with the commanded position during an unloaded movement.',feedback:'An unloaded motor test excludes the mask and its attachment.'},
        {text:'Convert shaft angles into predicted opening travel using the shaft radius.',feedback:'An angular error produces different arc displacements at the shaft and the star opening.'},
        {text:'Measure opening position against the display datum under load after reseating.',feedback:'The paired observations can reveal relative mask motion hidden from a central encoder.'},
      ],
      hint:'Follow the actual position loop from the fixed viewing window to the star opening.',
      solution:[
        {text:'An illustrative first-order tangential mismatch combines shaft angle and relative mask motion.',math:String.raw`e_t=r\,\delta\theta+e_{\rm pocket}+e_{\rm flex}`},
        {text:'Measure the installed output and the encoder together through the specified positions. Identify which repeat and seating effects the comparison covers.'},
      ],
      check:'A repeatable shaft angle with variable aperture position would direct attention to the downstream interface.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A constellation-mask carousel advances by 60° from rest to rest. The proposed angular acceleration and deceleration magnitude is 240°/s², with a speed cap of 80°/s. Use a symmetric acceleration, cruise and deceleration profile whenever cruise fits. Ignore jerk and settling for this motion-only estimate. Find the shortest index time.',
      label:'Motion time', unit:'s', value:60/80+80/240, abs:0.001,
      slips:[
        {value:0.75,feedback:'This assumes motion at full speed from beginning to end. Include both ramps.'},
        {value:1,feedback:'That triangular profile would reach 120°/s, above the permitted maximum.'},
      ],
      hint:'Determine whether the two acceleration ramps fit before computing any steady-speed interval.',
      solution:[
        {text:'Each ramp takes one third of a second and together they cover 26.667°.',math:String.raw`\theta_r=80^2/240=26.667^\circ`},
        {text:'Use the remaining angle for cruise.',math:String.raw`t=2(80/240)+(60-26.667)/80\approx1.0833\ \mathrm s`},
      ],
      check:'The velocity area is the full-speed rectangle minus two ramp triangles. It must return the requested 60° before adding any separate dwell.',
    }},
    {week:'01',task:discrete({
      kind:'number',
      prompt:'A museum school session has 24 minutes available for complete presentations after entry and exit. Each presentation occupies 65 s of explanation and viewing, 12 s for group change and 3 s for the automatic index. The educator reserves one extra complete presentation interval for a repeat. Each regular group holds four different visitors. What maximum number of distinct visitors can be scheduled under this rule?',
      label:'Scheduled visitors', unit:'', value:68, abs:0,
      slips:[
        {value:72,feedback:'There are 18 complete intervals but one is reserved for repeating service.'},
        {value:17,feedback:'This is the number of regular groups. Each regular presentation serves four different visitors.'},
      ],
      hint:'Use whole intervals on the station timeline before translating groups to visitors.',
      solution:[
        {text:'A complete presentation takes 80 s.',math:String.raw`n_{\rm slots}=\lfloor24(60)/80\rfloor=18`},
        {text:'Reserve one for a repeat and assign four visitors to each other slot.',math:String.raw`n_v=4(18-1)=68`},
      ],
      check:'The regular group time is 1360 s. Adding the 80 s repeat allowance uses all 1440 available seconds.',
    },{count:['visitor','visitors','person','people']})},
    {week:'10',task:{
      kind:'number',
      prompt:'A point on a reusable carousel mask experiences a 0.35 K temperature jump at each presentation. Between presentations its temperature excess over ambient falls to 75% of its previous post-pulse value. With fixed ambient, the mask starts at ambient and repeats this cycle indefinitely. Find the limiting post-pulse temperature rise.',
      label:'Limiting peak rise', unit:'ΔK', value:1.4, abs:0.002,
      slips:[
        {value:0.35,feedback:'That is the first peak only. Subsequent presentations begin with residual heat.'},
        {value:1.05,feedback:'This is the limiting rise just before a pulse. The peak includes the next 0.35 K jump.'},
      ],
      hint:'Apply the retention factor to the previous post-pulse peak and add the next full jump.',
      solution:[
        {text:'Let θ denote the post-pulse rise. At a repeating limit,',math:String.raw`\theta=0.75\theta+0.35`},
        {text:'Solve the fixed point.',math:String.raw`\theta=0.35/(1-0.75)=1.40\ \mathrm K`},
      ],
      check:'At this peak the cooling interval removes 0.35 K, exactly balancing the next pulse. The first presentation alone would understate repeated-duty heating.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'A simulated exhibit supervisor accepts a mask index only after seeing a fresh position edge for the active request. The controller resets with a stale completion flag still stored. The preliminary review requires a test of this single fault. Which observation would most directly demonstrate that a stale completion is contained?',
      correct:0,
      options:[
        {text:'Check for withheld acceptance with a stale flag and no edge.',feedback:'The adverse test isolates the stated stale state and observes the required invariant.'},
        {text:'Request a normal move and check the resulting motor position against target.',feedback:'A correct nominal move does not challenge acceptance without fresh evidence.'},
        {text:'Compare the stored completion flag on the two displays after reset.',feedback:'Identical displays can share the same stale source. Agreement does not establish freshness.'},
        {text:'Infer request identity from the first acceptance observed after reset.',feedback:'This infers the intended identity from the output under test and could conceal an erroneous acceptance.'},
      ],
      hint:'Distinguish the triggering fault, the information that must be fresh and the outward consequence.',
      solution:[
        {text:'Associate each command and observed edge with an independent request identifier in the simulated record. Arrange the stale flag with no valid current edge.'},
        {text:'Require no acceptance for the current presentation, retain the fault trace and separately exercise valid recovery using a fresh request and edge.'},
      ],
      check:'A successful challenge covers the modeled stale event. Other common dependencies and fault sequences require their own checks.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A museum image must fall within a circular target of radius 1.50 mm. A preliminary comparison measures horizontal and vertical offsets of +0.84 and −0.63 mm relative to the target center. The reference has a bounded vector error of magnitude at most 0.18 mm in any direction. Find the minimum guaranteed radial margin, allowed radius minus worst compatible true distance.',
      label:'Radial margin', unit:'mm', value:0.27, abs:0.002,
      slips:[
        {value:0.45,feedback:'This is the nominal margin without reference uncertainty.'},
        {value:-0.15,feedback:'Summing absolute x and y offsets uses a rectangular norm. The requirement specifies radial distance and a vector error bound.'},
      ],
      hint:'Use the Euclidean distance first, then consider alignment of the uncertainty vector with the measured offset.',
      solution:[
        {text:'The measured offset magnitude is 1.05 mm.',math:String.raw`r_m=\sqrt{0.84^2+0.63^2}=1.05\ \mathrm{mm}`},
        {text:'The worst vector can align outward.',math:String.raw`M=1.50-(1.05+0.18)=0.27\ \mathrm{mm}`},
      ],
      check:'The radial limit leaves a positive guarded margin for this observation. A rectangular coordinate limit would require a different decision rule.',
    }},
    {week:'12',task:{
      kind:'number',
      prompt:'A star mask of thickness 1.20 ± 0.03 mm seats between two spacers of thickness 0.40 ± 0.02 mm each. The housing depth is 2.18 ± 0.04 mm. The total axial gap must not exceed 0.25 mm. Allow independent dimensional extremes. Find the largest gap allowed by the drawing dimensions.',
      label:'Maximum gap', unit:'mm', value:0.29, abs:0, context:'length limit',
      limitFeedback:{
        below:"The drawing permits more axial gap than this. Try the deepest permitted housing with the thinnest mask and both spacers at minimum thickness.",
        above:"Even the thinnest permitted stack cannot leave that much space. Add your gap to that stack and compare the required depth with the deepest allowed housing."
      },
      slips:[
        {value:0.18,feedback:'This is the nominal gap. Use the largest housing and thinnest possible stack for the maximum.'},
        {value:0.27,feedback:'Both spacers can approach their minimum thickness. Include the second tolerance as well.'},
      ],
      hint:'Write the housing depth minus every occupied thickness and choose the adverse endpoint for each term.',
      solution:[
        {text:'The maximum housing depth is 2.22 mm and the minimum stack is 1.17 + 2 × 0.38 mm.',math:String.raw`g_{\max}=2.22-1.17-2(0.38)`},
        {text:'The resulting gap is 0.29 mm, which is 0.04 mm above the design limit.'},
      ],
      check:'The nominal design fits. The current interchangeability limits permit an out-of-specification combination even if each part is individually conforming.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'An engineer times the automatic display from button press to confirmation. Both timestamps use a single clock known to run at the correct rate, though its absolute time is 6 s ahead. Confirmation is logged by a separate task whose delay varies from 0 to 40 ms. Button timestamps are immediate. Which interpretation is valid?',
      correct:1,
      options:[
        {text:'The recorded duration is 6 s shorter than the actual duration.',feedback:'Both timestamps include the same fixed offset. Their difference removes it.'},
        {text:'The recorded duration equals actual duration plus 0 to 40 ms.',feedback:'Only the confirmation endpoint carries the stated variable positive logging delay.'},
        {text:'The recorded duration matches the actual duration despite logging delay.',feedback:'The endpoints are time-stamped at different stages of their respective processes.'},
        {text:'The recorded duration equals actual duration minus 0 to 40 ms.',feedback:'A positive delay on the ending event increases the recorded difference.'},
      ],
      hint:'Write each displayed timestamp as physical event time plus offset and any endpoint-specific delay.',
      solution:[
        {text:'For a shared offset c and final delay d,',math:String.raw`\hat T=(t_f+c+d)-(t_0+c)=T+d`},
        {text:'The fixed offset is absent from the duration. Retain the interval d = 0 to 40 ms when comparing recorded and physical event times.'},
      ],
      check:'A shared clock rate error would be different because it scales the elapsed time rather than adding an equal constant.',
    }},
    {week:'13',task:discrete({
      kind:'number',
      prompt:'A carousel verification plan needs observations at six mask positions, three ambient settings and both approach directions. The full factorial plan requires four independent reseatings per combination. A separate 12 runs are reserved for fitting the calibration and cannot count as independent verification. What total number of runs must be scheduled, including calibration?',
      label:'Total runs', unit:'', value:156, abs:0,
      slips:[
        {value:144,feedback:'This is the verification count alone. Add the separate calibration runs to the schedule.'},
        {value:84,feedback:'This omits one approach direction before adding calibration.'},
      ],
      hint:'Multiply the numbers of levels of all crossed factors. Distinguish repeats within the matrix from separate model-fitting work.',
      solution:[
        {text:'There are 36 distinct combinations, each requiring four reseatings.',math:String.raw`n_{\rm verification}=6(3)(2)(4)=144`},
        {text:'The 12 calibration runs occur outside the acceptance matrix.',math:String.raw`n_{\rm total}=144+12=156`},
      ],
      check:'The final acceptance group contains 144 runs. Keeping the calibration records out of that group preserves their intended independence.',
    },{count:['run','runs']})},
    {week:'14',task:{
      kind:'choice',
      prompt:'A carousel review package gives passing lamp-temperature results for revision C. Revision D substitutes a lamp of equal input power but different optical distribution and changes the mask coating. The approved review rule requires a valid worst-case absorbed-energy bound for the installed configuration. Which disposition is justified?',
      correct:2,
      options:[
        {text:'Transfer the heating approval using the common lamp input rating.',feedback:'Spatial optical intensity and absorptance can alter local heating at the same input power.'},
        {text:'Retire the earlier mechanics and schedule analyses with the old lamp.',feedback:'Unchanged evidence may still apply if its assumptions are traced to the new configuration.'},
        {text:'Update the heating bound for the changed distribution, coating and duty.',feedback:'The changed inputs directly affect absorbed power, so applicability of the heat result needs a new demonstration.'},
        {text:'Transfer the heating bound if spot readings match to the nearest degree.',feedback:'Changing displayed precision cannot establish the missing physical bound.'},
      ],
      hint:'Trace the path from electrical power through the local illuminated area to absorption and heat loss.',
      solution:[
        {text:'For fixed incident optical power at one patch, absorbed power also depends on the coating.',math:String.raw`P_{\rm abs}=\alpha_{\rm abs}P_{\rm incident,patch}`},
        {text:'Measure or bound both changed factors and review the transient response at the relevant duty. Tie the new comparison to the correct drawing and part revisions.'},
      ],
      check:'A previous pass remains a useful comparison point. It cannot supply an unknown spatial distribution or absorptance for new parts.',
    }},
    {week:'04',task:discrete({
      kind:'number',
      prompt:'Each museum presentation records 180 light samples per second for 45 s. Each sample occupies 12 bytes. A separate frame header of 48 bytes is added once per complete second and a 240-byte record closes the presentation. Ignore compression and storage overhead. What is the minimum buffer size for one complete presentation in decimal kB, with 1 kB = 1000 bytes?',
      label:'Required buffer', unit:'kB', value:99.6, abs:0.005,
      slips:[
        {value:97.2,feedback:'The sample payload needs this much space. Add 45 frame headers and the closing record.'},
        {value:99.36,feedback:'The closing record uses another 240 bytes after the last frame.'},
      ],
      hint:'Collect all repeated bytes per second and identify any record written just once.',
      solution:[
        {text:'One second has 2160 sample bytes plus a 48-byte header.',math:String.raw`B=45[180(12)+48]+240=99600\ \mathrm{bytes}`},
        {text:'At 1000 bytes per kB the minimum payload buffer is 99.60 kB.'},
      ],
      check:'This calculation budgets a complete logical record. An implementation with alignment, metadata or concurrent acquisition needs additional evidence.',
    },'bytes')},
    {week:'08',task:{
      kind:'number',
      prompt:'A mask support turns elastically by +0.50 mrad under a specified load. The point of interest is 180 mm from the pivot axis. Measure along the tangent to its motion at the unloaded position. A rigid-body shift of −0.040 mm occurs in the same measured coordinate. Positive rotation moves the point toward positive displacement. Assuming small rotations, find the signed net displacement.',
      label:'Net displacement', unit:'μm', value:50, abs:0.05,
      slips:[
        {value:130,feedback:'This adds the two magnitudes as an adverse bound. The specified signed translation opposes the rotational contribution.'},
        {value:90,feedback:'That is the rotational contribution alone. The support also shifts by −40 μm.'},
      ],
      hint:'Use the stated lever arm in a signed displacement sum rather than a worst-case absolute sum.',
      solution:[
        {text:'The point moves on a circular arc. Its projection on the initial tangent is the radius times the sine of the rotation. At half a milliradian the sine is nearly equal to the angle expressed in radians.',math:String.raw`\Delta x_{\rm rot}=r\sin\theta\approx r\theta,\qquad 0.50\ \mathrm{mrad}=0.00050\ \mathrm{rad}`},
        {text:'The angular displacement contribution is',math:String.raw`r\theta=180(0.50\cdot10^{-3})=+0.090\ \mathrm{mm}`},
        {text:'Combine with the measured translation.',math:String.raw`e=0.090-0.040=+0.050\ \mathrm{mm}=50\ \mu\mathrm m`},
      ],
      check:'These signed data partly cancel at the tested condition. If only independent magnitude bounds were known, the adverse envelope would instead be 130 μm.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A carousel setting qualifies only if the visible arc is at least 32° and input power is at most 8.0 W for every permitted reading error. Each setting has hard errors of ±1° and ±0.2 W. Aperture A offers measured pairs (31°, 7.0 W) or (36°, 8.4 W). Aperture B offers (33°, 7.8 W) or (37°, 8.6 W). These are the only settings and one setting must serve continuously. Which apertures have a qualifying setting?',
      correct:3,
      options:[
        {text:'Both, using the lower power recorded for each aperture.',feedback:'At the lower-power A setting the arc could be only 30°. Its wider measurement belongs to a different setting.'},
        {text:'Only A, using its wider measured arc.',feedback:'The wider A setting could draw 8.6 W. It cannot meet the stated power requirement over the error range.'},
        {text:'Neither, because both need strictly positive reserve.',feedback:'The bounds are inclusive. Exactly 32° and 8.0 W meet the requirements, even if no additional margin remains.'},
        {text:'Only B, using its narrower measured arc.',feedback:'At that single setting the arc is guaranteed to reach 32° and power cannot exceed 8.0 W. Neither setting of A qualifies.'},
      ],
      hint:'For each measured pair, compare the smallest possible arc and largest possible power against the two limits. Keep measurements from the same setting together.',
      solution:[
        {text:'The measurement thresholds that include both error bounds are 33° and 7.8 W.',math:String.raw`\theta_{\rm read}-1^\circ\ge32^\circ,\qquad P_{\rm read}+0.2\le8.0\ \mathrm W`},
        {text:'A falls short on arc at low power and exceeds the power allowance at its wider setting. The first B setting meets both measurement thresholds exactly. Its wider setting fails the power screen.'},
      ],
      check:'The qualifying B setting can deliver between 32° and 34° while drawing 7.6 to 8.0 W. This conclusion concerns the two stated gates only.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'During one 8 s presentation an exhibit projects short pulses onto a mask patch. Each pulse lasts 4 ms at 100 pulses/s without overlap. Optical power on the patch during a pulse is 1.6 W with no incident power between pulses. The coating absorbs 30%. How much radiant energy does the patch absorb over the presentation?',
      label:'Absorbed energy', unit:'J', value:1.536, abs:0.002,
      slips:[
        {value:5.12,feedback:'This is incident energy. The coating absorbs only the specified fraction.'},
        {value:3.84,feedback:'This assumes the lamp is active for the full 8 s. Account for the pulse duty.'},
      ],
      hint:'Count pulses, convert them to total on-time and distinguish incident from absorbed energy.',
      solution:[
        {text:'Eight hundred pulses give 3.2 s of illumination.',math:String.raw`t_{\rm on}=8(100)(0.004)=3.2\ \mathrm s`},
        {text:'Apply absorptance at the optical boundary.',math:String.raw`Q_{\rm abs}=0.30(1.6)(3.2)=1.536\ \mathrm J`},
      ],
      check:'The average absorbed power is 0.192 W. Turning this energy into a peak temperature needs thermal capacity and loss data.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A museum values short resets and stable display. The approved reset score is linear from 100 points at 4 s to zero at 14 s, clipped outside. A concept resets in 7 s and scores 88 points for stability. Weight stability at 65% and reset at 35%. Find the aggregate preference score on the 100-point scale, after all hard requirements pass.',
      label:'Weighted points', unit:'score points', value:81.7, abs:0.01,
      slips:[
        {value:76.3,feedback:'This reverses the criterion weights. Stability carries 65%.'},
        {value:67.7,feedback:'The reset score is larger for shorter times. Seven seconds is three tenths of the way down from the best anchor.'},
      ],
      hint:'Normalize the reset time to a larger-is-better score before combining it with stability.',
      solution:[
        {text:'Use the fixed best and worst performance anchors.',math:String.raw`u_r=100(14-7)/(14-4)=70`},
        {text:'Combine the two commensurate scores.',math:String.raw`u=0.65(88)+0.35(70)=81.7`},
      ],
      check:'The aggregate lies between 70 and 88 and is closer to stability, the higher-weighted score.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A fabricator proposes inspecting the star opening from the outer cosmetic edge of a removable cassette. In service the cassette locates against a registered pin and a flat stop. The edge-to-pin dimension varies within a separate tolerance. Which inspection plan most directly tests functional alignment?',
      correct:1,
      options:[
        {text:'Gauge the outer contour and use its tolerance to judge the opening.',feedback:'A correct outer contour need not establish the opening’s position relative to the installed locating features.'},
        {text:'Gauge the opening from the pin and stop with bounded error.',feedback:'The measurement loop reproduces the constraints that place the opening in the installed exhibit.'},
        {text:'Gauge the opening from the cosmetic edge using nominal pin placement.',feedback:'Unmeasured variation between the edge and pin can enter the installed coordinate.'},
        {text:'Gauge one installed pair and infer fabrication capability from its fit.',feedback:'A successful pairing tests that pair. Process capability needs a representative distribution and stable measurement process.'},
      ],
      hint:'Identify which surfaces establish the cassette’s in-service position and orientation.',
      solution:[
        {text:'The locating pin and stop establish the functional reference frame. A datum fixture should reproduce those contacts and the seating direction.'},
        {text:'Measure the opening in the same coordinate, retain the actual readings and compare with the agreed tolerance including measurement error. The cosmetic edge can be a separate inspection.'},
      ],
      check:'A dimension from an alternate datum is useful only with a demonstrated transformation and its uncertainty.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'At a preliminary review, an indexing motor is rated for 0.50 N·m at the intended speed. The concept requires 0.24 N·m for acceleration, 0.08 N·m for seal friction and an uncertain detent release torque from 0.06 to 0.14 N·m. All terms can oppose motion together. The project reserves 10% of rated torque. Find signed margin, available after reserve minus adverse required torque.',
      label:'Torque margin', unit:'N·m', value:-0.01, abs:0.0002,
      slips:[
        {value:0.04,feedback:'This is raw rated torque minus the worst demand before applying the reserve.'},
        {value:0.03,feedback:'This uses the midpoint detent torque. Include the largest permitted release resistance.'},
      ],
      hint:'Put all demands on the same shaft. Apply the reserve to rating before taking the difference.',
      solution:[
        {text:'Usable rating is 0.45 N·m. The largest coincident requirement is',math:String.raw`T_{\rm req}=0.24+0.08+0.14=0.46\ \mathrm{N\,m}`},
        {text:'The signed margin is',math:String.raw`M=0.90(0.50)-0.46=-0.01\ \mathrm{N\,m}`},
      ],
      check:'The central detent estimate would produce a positive margin. The adverse estimate does not satisfy the specified reserve.',
    }},
    {week:'09',task:{
      kind:'choice',
      prompt:'A carousel drive holds a constant test speed accurately but misses a deadline on short indexes. Each index must start and end at rest under speed and acceleration limits. Which preliminary analysis can distinguish a motion limit from a control delay?',
      correct:0,
      options:[
        {text:'Compare command and motion times with the fastest permitted profile.',feedback:'The profile bound and the event timeline distinguish unavoidable motion time from delay outside motion.'},
        {text:'Compare elapsed time with travel divided by the speed limit as the motion time.',feedback:'A finite ramp from rest reduces the average speed, especially for a move too short to reach the cap.'},
        {text:'Refine the displayed angle precision while retaining the steady-speed timing estimate.',feedback:'Display precision does not allocate time to acceleration or communication.'},
        {text:'Assign the timing gap to host delay using the steady-speed calibration.',feedback:'A steady-speed test omits transient motion and cannot isolate a host delay.'},
      ],
      hint:'Check whether reaching and leaving the speed cap fits inside the commanded travel.',
      solution:[
        {text:'For symmetric ramps, the travel needed to reach the cap and stop is',math:String.raw`\theta_r=\omega_{\max}^2/\alpha_{\max}`},
        {text:'If available travel is smaller, use a triangular profile. Compare the predicted motion time with an independent trace separating command issue, actual movement, settling and ready events.'},
      ],
      check:'A geometric speed cap need not be reached on the shortest move. A measured delay can coexist with a physically longer ramp-limited move.',
    }},
    {week:'11',task:{
      kind:'number',
      prompt:'A simulated carousel fault disables both monitor channels with conditional probability 0.04 per challenge due to a shared reference. When the reference is healthy the two conditional miss probabilities are 0.08 and 0.10, independently. Assuming these are the only paths, find the probability of both monitors missing a challenged event as a percentage.',
      label:'Joint miss probability', unit:'%', value:4.768, abs:0.002,
      slips:[
        {value:0.8,feedback:'This multiplies independent miss rates without accounting for the shared reference failure.'},
        {value:4.8,feedback:'The independent double miss is possible only in the healthy-reference branch. Weight that branch by 0.96.'},
      ],
      hint:'Partition challenges by reference condition before applying conditional independence.',
      solution:[
        {text:'Separate challenges with a failed reference from those with a healthy one. Failure of the shared reference makes both local results useless. Only within the healthy branch can the independent local miss probabilities be multiplied.',math:String.raw`P(\text{both miss})=P(F)\cdot1+P(F^c)\,P(\text{both miss}\mid F^c)`},
        {text:'The common failure contributes 0.04. Otherwise both local channels must miss.',math:String.raw`P(M_1\cap M_2)=0.04+0.96(0.08)(0.10)`},
        {text:'Convert to percent.',math:'P(M_1\\cap M_2)=0.04768=4.768\\%'},
      ],
      check:'Even perfect local performance in the healthy-reference branch would leave the 4% shared term in this illustrative model.',
    }},
    {week:'14',task:discrete({
      kind:'number',
      prompt:'One carousel revision must achieve a mean window illuminance of at least 420 lux and stay within an average lamp electrical budget of 9.0 W. During the approved pulse sequence, the assigned linear model has illuminance 1200D lux and power 1 + 20D W for duty fraction D. The control allows 0.01 duty increments. How many distinct duty settings satisfy both constraints, including equality?',
      label:'Feasible settings', unit:'', value:6, abs:0,
      slips:[
        {value:5,feedback:'The interval spans five increments but both bounding settings are allowed. Count the first endpoint as well.'},
        {value:11,feedback:'This ignores the constant 1 W demand in the electrical model. It reduces the maximum duty.'},
      ],
      hint:'Convert both conditions into bounds on the same control variable, then count its allowed discrete values.',
      solution:[
        {text:'Illuminance and power respectively require',math:String.raw`D\ge420/1200=0.35,\qquad D\le(9-1)/20=0.40`},
        {text:'At increments of 0.01 the indices 35 through 40 give 40 − 35 + 1 = 6 admissible settings.'},
      ],
      check:'At D = 0.37 this model predicts 444 lux and 8.4 W simultaneously. The calculation establishes a feasible nominal point under the assigned relations.',
    },{count:['setting','settings']})},
  ],
} satisfies Assessment
