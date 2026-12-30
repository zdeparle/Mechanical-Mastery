import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Mechatronics · Midterm B', minutes:100,
  description:'Read a sequence of digital observations, bound sample age and determine what a drive or measurement can deliver under the stated limits.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'An encoder converts counts to a nominal specimen location. The displayed estimate meets ±0.05 mm when compared with a command. A reviewer needs a bound on physical specimen position relative to the fixture datum at exposure time. What additional record would provide direct evidence?',
      correct:1,
      options:[
        {text:'The command and encoder values exported at greater numerical precision.',feedback:'Printing more digits leaves the specimen-to-encoder relationship unobserved.'},
        {text:'An independent specimen-to-datum reading at exposure, with uncertainty.',feedback:'This measures the required physical coordinate at the specified event.'},
        {text:'A nominal conversion from motor counts to millimeters and the stored target.',feedback:'That repeats the nominal estimate without testing the physical transformation.'},
        {text:'A second target comparison after the mechanism has settled.',feedback:'A later estimate may miss both mechanical error and motion during the exposure.'},
      ],
      hint:'Name the two physical points and the instant in the requirement.',
      solution:[
        {text:'The specification concerns specimen relative to datum, so an independent reference should span those points.'},
        {text:'The exposure event determines timing. A bounded clock association and measurement uncertainty let the reviewer test the physical error against the limit.'},
      ],
      check:'A small internal following error can coexist with a shifted fixture datum.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'In a simulated scheduler an event may wait behind a nonpreemptible section for 12 μs. Its handler then needs 33 μs of processor time. A higher-priority periodic task can run for 8 μs at the event instant and again every 25 μs. Use the supplied worst-case response recurrence, including all interference during the response. Find the smallest fixed point.',
      math:String.raw`R_0=12+33,\qquad R_{j+1}=12+33+8\lceil R_j/25\rceil\quad [\mu\mathrm s]`,
      label:'Response time', unit:'μs', value:69, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The handler could still be waiting or running at this time. Include the release at the event and count arrivals again whenever interference extends the response.",
        above:"A shorter window already satisfies the recurrence. Start with blocking plus handler time and stop at the first unchanged result. A later fixed point can exist."
      },
      slips:[
        {value:53,feedback:'A single interference period is shorter than the initial response. Count all arrivals before completion.'},
        {value:61,feedback:'This is the first update. Its longer interval crosses another release time.'},
      ],
      hint:'After extending the response window, count releases again on the new interval.',
      solution:[
        {text:'The 45 μs of blocking and handler work already covers releases at 0 and 25 μs. Their execution can extend the window past the next release. Count higher-priority jobs again after every extension, keeping the original 45 μs as the base.',math:String.raw`N(R)=\#\{j\ge0:25j<R,\ j\text{ an integer}\}=\lceil R/25\rceil`},
        {text:'Start with 45 microseconds.',math:String.raw`R_1=45+8(2)=61,\qquad R_2=45+8(3)=69`},
        {text:'Confirm that the latest window is stable.',math:String.raw`R_3=45+8\lceil69/25\rceil=69\ \mu\mathrm s`},
      ],
      check:'The releases at 0, 25 and 50 μs can interfere. The next at 75 μs lies beyond completion.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'For an optical encoder one positive quadrature cycle runs 00 → 01 → 11 → 10 → 00. Count every adjacent edge with its sign. Starting from the first state, the full trace is 00, 01, 11, 01, 00, 10, 11, 01. There are 150 complete electrical cycles per disk revolution. Find the signed disk motion in degrees.',
      label:'Disk angle change', unit:'°', value:-1.8, abs:0.002,
      slips:[
        {value:1.8,feedback:'The final three steps run opposite the specified positive cycle.'},
        {value:-7.2,feedback:'Each cycle has four decoded edges. Use 600 edges per revolution.'},
      ],
      hint:'Assign a direction to each adjacent pair, including the reversal in the middle.',
      solution:[
        {text:'The forward steps are canceled by the next two reverse steps.',math:String.raw`\Delta c=1+1-1-1-1-1-1=-3`},
        {text:'Use the four-edge resolution.',math:String.raw`\Delta\theta=-3(360^\circ)/(4\cdot150)=-1.8^\circ`},
      ],
      check:'The final state is also the one reached by a single forward step. The full trace resolves the extra reverse cycle.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'A sampled channel appears to contain a 170 Hz sinusoid at a 1 kHz sample rate. With the source unchanged, a synchronized repeat at 1.2 kHz shows 370 Hz. Assume a single stable input tone below 1 kHz and no effective antialias filter. What diagnosis is consistent with both observations?',
      correct:0,
      options:[
        {text:'An input tone at 830 Hz',feedback:'The distances to 1000 and 1200 Hz are 170 and 370 Hz.'},
        {text:'An input tone at 170 Hz',feedback:'At 170 Hz the tone lies below both Nyquist limits. Both runs would report 170 Hz.'},
        {text:'An input tone at 370 Hz',feedback:'A 370 Hz tone is below 500 Hz and would be resolved at either sample rate.'},
        {text:'An input tone at 630 Hz',feedback:'The first record of 630 Hz would fold to 370 Hz and the second to 570 Hz.'},
      ],
      hint:'For each record list the possible original tones below 1 kHz.',
      solution:[
        {text:'Reflect each apparent frequency about its sampling rate.',math:String.raw`1000-170=830,\qquad1200-370=830`},
        {text:'The common physical candidate is 830 Hz. A higher sample rate or a suitable analog filter can test the explanation.'},
      ],
      check:'This conclusion uses the single-tone and upper-frequency assumptions. Without them additional aliases could coincide.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An encoder capture stamp reads 806.5 ms on clock A and the motor update reads 818.0 ms on clock B. At any common instant B reads between 2.0 and 3.0 ms ahead of A. Neglect drift during the record. Determine the largest age of that captured value at the update.',
      label:'Upper age bound', unit:'ms', value:9.5, abs:0.005,
      slips:[
        {value:8.5,feedback:'The largest positive clock offset gives the smallest delay. Select the adverse endpoint.'},
        {value:14.5,feedback:'Clock B already reads ahead. Subtract its lead before comparing the events.'},
      ],
      hint:'Translate both events to a common time base before maximizing their separation.',
      solution:[
        {text:'A clock that runs ahead shows a larger number for the same instant. Subtract its lead to express a B reading on clock A. The update at 818.0 ms therefore falls between 815.0 and 816.0 ms on A.',math:String.raw`B=A+b,\qquad 2.0\le b\le3.0\quad\text{in ms}`},
        {text:'For offset b, convert the update into the A time base.',math:String.raw`t_{\rm use,A}=818.0-b,\quad a=11.5-b\ \mathrm{ms}`},
        {text:'Select the offset that makes age largest.',math:String.raw`a_{\max}=11.5-2.0=9.5\ \mathrm{ms}`},
      ],
      check:'The resulting bracket is 8.5 to 9.5 ms. Using its midpoint alone loses the uncertainty relevant to a deadline.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'At 240 rad/s a DC motor has back-emf and torque constants of 0.060 in coherent SI units, resistance 1.6 Ω, maximum terminal voltage 20 V and a current ceiling of 5 A. At steady current find the maximum positive torque available to an external load after 0.030 N·m of opposing shaft friction.',
      label:'Load torque', unit:'N·m', value:0.18, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The motor can deliver more load torque here. Find the tighter current bound from supply voltage and the current ceiling, then deduct friction from motor torque.",
        above:"The winding would need more than the supply voltage. Add friction to your load torque, convert to current and check the resistive drop plus back emf."
      },
      slips:[
        {value:0.27,feedback:'This applies the current ceiling alone. Check whether the winding can draw 5 A at the given speed.'},
        {value:0.21,feedback:'That is electromagnetic torque before subtracting shaft friction.'},
      ],
      hint:'Find both electrical current bounds and then form the mechanical balance.',
      solution:[
        {text:'At steady current the winding inductance needs no voltage. The rotating motor already accounts for 14.4 V. Any remaining voltage must cover resistance, and the independent current ceiling also applies.',math:String.raw`Ri=V-k_e\omega\le20-14.4=5.6\ \mathrm V,\qquad i\le5\ \mathrm A`},
        {text:'Use the voltage remaining above back emf.',math:String.raw`i_{\max}=\min(5,(20-0.060\cdot240)/1.6)=3.5\ \mathrm A`},
        {text:'Deduct the resisting torque.',math:String.raw`\tau_L=0.060(3.5)-0.030=0.180\ \mathrm{N\,m}`},
      ],
      check:'Voltage limits this point. Delivering 5 A here would require 22.4 V.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'Two simulated brakes start with an ideal 25 mF link capacitor at 16 V. The motor and a load are its only energy paths. Each run lasts two successive 50 ms intervals with constant powers in each. In run A the motor returns 36 then 0 W, and the load draws 0 then 16 W. In run B the motor returns 18 W and the load draws 8 W throughout. Which pair of peak bus voltages follows?',
      correct:2,
      options:[
        {text:'Run A about 18.33 V, run B about 18.33 V.',feedback:'These are the common final voltages. During A, the motor has already delivered its full energy before the load starts drawing power.'},
        {text:'Run A about 20.00 V, run B about 20.00 V.',feedback:'The motor delivers 1.8 J in each run. In B the load draws energy continuously, preventing the full 1.8 J from accumulating.'},
        {text:'Run A about 20.00 V, run B about 18.33 V.',feedback:'A reaches its peak after 50 ms and then discharges. B accumulates net energy steadily to the end.'},
        {text:'Run A about 18.33 V, run B about 20.00 V.',feedback:'The delayed draw occurs in A. In B the net input is always smaller than the motor power.'},
      ],
      hint:'Find cumulative net energy at the interval boundary as well as at the end. Voltage increases with the square root of stored energy.',
      solution:[
        {text:'Run A has accumulated 1.8 J at 50 ms and gives back 0.8 J afterward. Run B gains 10 W for 0.10 s. Constant net power in each interval puts every peak at an endpoint.',math:String.raw`\max\Delta E_A=36(0.05)=1.8\ \mathrm J,\quad\max\Delta E_B=10(0.1)=1.0\ \mathrm J`},
        {text:'Use capacitor energy to convert the two maxima to voltages.',math:String.raw`V_{\max}=\sqrt{16^2+2\max\Delta E/0.025}\quad\Rightarrow\quad V_A=20.00\ \mathrm V,\quad V_B\approx18.33\ \mathrm V`},
      ],
      check:'Both runs finish 1 J above their initial energy. Only the second run has its peak at that final instant.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'Two carriages move steadily on one axis, the left at +50 mm/s and the right at −30 mm/s. A recorder samples both together and reports right position minus left position. Both readings contain the same additive datum error within ±5 μm. Separate errors can take any values within ±12 μm on the left and ±9 μm on the right. At what sample age does the worst possible absolute gap error first reach 65 μm? Use the uncorrected reading and ignore other errors.',
      label:'Threshold sample age', unit:'ms', value:0.55, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Even the largest separate reading errors and the travel during this delay leave room. Find when gap closure uses the rest of the error allowance.",
        above:"An adverse pair of readings could cross the threshold earlier. Cancel the shared datum shift, then add both error bounds to the distance the gap closes."
      },
      slips:[
        {value:0.425, feedback:'This charges the datum uncertainty twice. The same shift is present in both coordinates and cancels when they are subtracted.'},
        {value:2.2, feedback:'Subtracting the speed magnitudes gives 20 mm/s. With opposite signed velocities the two carriages close the gap at 80 mm/s.'},
        {value:0.8125, feedback:'This spends the full 65 μm on motion. The two separate reading errors can also increase the reported gap.'},
      ],
      hint:'Write reported gap minus actual gap at use. Keep the signed velocities and the two appearances of the shared offset until they combine.',
      solution:[
        {text:'Let the separate reading errors be bᵣ and bₗ. The common additive error drops out. The true gap shrinks at 80 μm per millisecond, so an old reading overstates it in the absence of bias.', math:'\\dot g=-30-(+50)=-80\\ \\mathrm{mm/s}'},
        {text:'With age t in milliseconds the signed gap error in micrometers is bᵣ − bₗ + 80t. The separate errors can enlarge it by 21 μm.', math:'9+12+80t\\le65\\ \\Rightarrow\\ t\\le0.550\\ \\mathrm{ms}'},
      ],
      check:'At 0.550 ms the true gap has closed by 44 μm. A right reading 9 μm high and a left reading 12 μm low use the remaining 21 μm exactly.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A position contact is accepted high on the third consecutive high sample. Low resets the run. Samples at t = 0 through 7 ms, one per millisecond, read 0, 1, 1, 0, 1, 1, 1, 0. The entry state is low. What first acceptance time should the test expect?',
      correct:3,
      options:[
        {text:'2 ms',feedback:'Only two high observations have arrived by 2 ms.'},
        {text:'4 ms',feedback:'The low at 3 ms interrupted the first run. Nonconsecutive highs do not accumulate.'},
        {text:'7 ms',feedback:'The third consecutive high arrived on the preceding sample. The rule calls for acceptance at that sample.'},
        {text:'6 ms',feedback:'The uninterrupted high samples at 4, 5 and 6 ms meet the rule.'},
      ],
      hint:'Write the current high-run length under each observation.',
      solution:[
        {text:'Reset the run at every zero.',math:String.raw`0,\ 1,\ 2,\ 0,\ 1,\ 2,\ 3,\ 0`},
        {text:'The first count of three aligns with the sample at 6 ms. Three samples span two full sampling intervals.'},
      ],
      check:'The record determines the digital acceptance time. It does not specify the physical contact edge between samples.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A signed transducer gives −0.20 to +0.35 V. An amplifier produces 1.40 V plus gain times the input. The permitted output interval is 0.10 to 3.15 V. Find the largest nonnegative gain in V/V that keeps both extremes inside the permitted interval.',
      label:'Maximum gain', unit:'V/V', value:5, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Both output extremes still fit with room to spare. Increase gain around the fixed offset and check which output limit is reached first.",
        above:"The largest positive input drives the output above the permitted range. Compare its amplified swing with the voltage available above the fixed offset."
      },
      slips:[
        {value:6.5,feedback:'This gain just meets the low-end limit but exceeds the permitted positive output.'},
        {value:3.05/.55,feedback:'A span ratio would apply if you could recenter the amplifier. The offset is fixed.'},
      ],
      hint:'Write separate gain inequalities for the negative and positive input endpoints.',
      solution:[
        {text:'Determine the two possible limiting gains.',math:String.raw`1.4-0.20G\ge0.10,\qquad1.4+0.35G\le3.15`},
        {text:'Select the tighter upper bound.',math:String.raw`G\le\min(1.30/0.20,1.75/0.35)=5`},
      ],
      check:'The output interval at this gain is 0.40 to 3.15 V. The positive side uses all its headroom.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A motor rotor with inertia 0.004 kg·m² accelerates at +45 rad/s² while turning at +50 rad/s. Electromagnetic torque is +0.50 N·m and friction resists with 0.04 N·m. Ignore other storage and losses. Find instantaneous mechanical power delivered to the external load.',
      label:'Load power', unit:'W', value:14, abs:0.02,
      slips:[
        {value:25,feedback:'The electromagnetic power also accelerates the rotor and overcomes friction.'},
        {value:23,feedback:'This removes friction but does not reserve power for increasing rotor energy.'},
      ],
      hint:'Subtract instantaneous power absorbed by both inertia and friction.',
      solution:[
        {text:'Calculate the net torque left at the load.',math:String.raw`\tau_L=0.50-0.04-0.004(45)=0.28\ \mathrm{N\,m}`},
        {text:'Use the current speed.',math:String.raw`P_L=0.28(50)=14\ \mathrm W`},
      ],
      check:'The power split is 9 W to rotor energy, 2 W to friction and 14 W to the load.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'An ideal DC-link capacitor begins at 20 V. A simulated drive returns 1.6 J during an event and another subsystem absorbs 0.4 J over the same event. No other energy paths exist. With capacitance 12 mF, find the final bus voltage.',
      label:'Final voltage', unit:'V', value:Math.sqrt(600), abs:0.01,
      slips:[
        {value:Math.sqrt(400+3.2/.012),feedback:'The second subsystem removes part of the incoming energy.'},
        {value:25,feedback:'A linear estimate C V₀ ΔV misses the quadratic change for a finite voltage rise.'},
      ],
      hint:'Account for net energy added to the capacitor, then solve for voltage.',
      solution:[
        {text:'The capacitor receives the difference of the two energies.',math:String.raw`\Delta U=1.6-0.4=1.2\ \mathrm J`},
        {text:'Use the difference of squared voltages.',math:String.raw`V_f=\sqrt{20^2+2(1.2)/0.012}=\sqrt{600}=24.495\ \mathrm V`},
      ],
      check:'Stored energy rises from 2.4 to 3.6 J. A final value alone does not establish the peak if the energy transfers occurred at different times.',
    }},
  ],
} satisfies Assessment
