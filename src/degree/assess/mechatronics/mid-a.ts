import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Mechatronics · Midterm A', minutes:100,
  description:'Follow a command from the encoder to a driven camera head. Check timing, conversion and the signs of mechanical and electrical power.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A camera head uses a reducer with 15 motor revolutions per output revolution and a decoder delivering 2400 signed counts per motor revolution. At count 18 400 the head reads +23°. Increasing count turns the head in the negative direction. Neglect backlash and wrapping. What signed angle corresponds to count 21 100?',
      label:'Head angle', unit:'°', value:-4, abs:0.002,
      slips:[
        {value:50,feedback:'The count has increased but the stated output coordinate falls with increasing count.'},
        {value:-27,feedback:'This is the relative motion. Include the angle at the reference count.'},
      ],
      hint:'Establish the change in angle per decoded count before using the reference pair.',
      solution:[
        {text:'One head turn needs fifteen motor turns. Multiply by counts per motor turn to get the counts per head turn. The head angle decreases as the counter rises.',math:String.raw`15\ \frac{\mathrm{motor\ rev}}{\mathrm{head\ rev}}\cdot2400\ \frac{\mathrm{counts}}{\mathrm{motor\ rev}}=36\,000\ \frac{\mathrm{counts}}{\mathrm{head\ rev}}`},
        {text:'Find the signed scale at the head.',math:String.raw`s=-360^\circ/(15\cdot2400)=-0.010^\circ/\mathrm{count}`},
        {text:'Apply it only to the count difference.',math:String.raw`\theta=23^\circ+s(21100-18400)=-4^\circ`},
      ],
      check:'The shift is 27°, less than one twelfth of an output revolution.',
    }},
    {week:'02',task:discrete({
      kind:'number',
      prompt:'A simulated timer increments once per 12 peripheral cycles at a 48 MHz peripheral clock. It visits 0 through TOP inclusively and then restarts. What integer TOP gives exactly 2.5 kHz restart events?',
      label:'TOP value', unit:'', value:1599, abs:0,
      slips:[
        {value:1600,feedback:'This is the number of count intervals in one period. The register sequence begins at zero.'},
        {value:19199,feedback:'That setting treats each peripheral cycle as a timer tick. Apply the clock division first.'},
      ],
      hint:'Write the event period in ticks of the divided clock.',
      solution:[
        {text:'Convert clock cycles to counter ticks.',math:String.raw`f_t=48\,000\,000/12=4\,000\,000\ \mathrm{Hz}`},
        {text:'A 2.5 kHz restart period lasts 400 μs. At four ticks per microsecond, that permits 1600 timer states. Count state zero as one of them, just as a short timer visiting 0, 1, 2 would spend three ticks per cycle.'},
        {text:'Allow one interval per displayed state.',math:String.raw`\mathrm{TOP}+1=4\,000\,000/2500=1600,\qquad\mathrm{TOP}=1599`},
      ],
      check:'The divided tick lasts 0.25 microseconds and 1600 intervals last 400 microseconds.',
    },{count:['code','register value','TOP']})},
    {week:'03',task:{
      kind:'choice',
      prompt:'Positive encoder motion follows 00 → 10 → 11 → 01 → 00, one count per edge. A capture records 11, 10, 01, 11 in time order. Between any two adjacent samples there are at most two valid edges, with no spurious transitions. Independent observation confirms the shaft never reverses during the capture. What signed count change follows over the full record?',
      correct:3,
      options:[
        {text:'Zero counts, since the final pair matches the first.',feedback:'The two-bit code repeats after four counts. The observed intermediate states rule out remaining still.'},
        {text:'−2 counts, using only the two adjacent-code steps.',feedback:'The middle interval contains two more edges. Dropping them would ignore real motion in a known direction.'},
        {text:'Either −4 or zero counts, depending on the missing code.',feedback:'A positive middle increment would reverse the direction established by the first adjacent step. That contradicts the independent observation.'},
        {text:'−4 counts, passing through 00 in the middle interval.',feedback:'The first and last steps each go backward once. With no reversal, the missing path is 10 → 00 → 01.'},
      ],
      hint:'Find the sign of the first step under the two-edge bound. Walk the four-state cycle in that direction between each remaining pair.',
      solution:[
        {text:'From 11 to 10 takes one negative edge or three positive edges. The bound excludes three. The shaft therefore travels in the negative direction throughout any motion in this record.'},
        {text:'Reconstructing the skipped state gives 11 → 10 → 00 → 01 → 11.',math:String.raw`\Delta n=-1-2-1=-4`},
      ],
      check:'Removing the no-reversal observation would admit 10 → 11 → 01 in the middle and a net change of zero. The sampled endpoint codes alone cannot distinguish a complete cycle.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A multiplexed converter input steps from 2.9 to 0.5 V and then holds. The sample capacitor is initially settled at 2.9 V. Model the sample capacitor as a single RC with total resistance 15 kΩ and capacitance 40 pF. Find the minimum continuous acquisition time to reduce the absolute error to 1.2 mV. Ignore quantization and charge injection.',
      label:'Acquisition time', unit:'μs', value:.6*Math.log(2000), abs:0.005,
      slips:[
        {value:0.6,feedback:'One time constant still leaves about 37% of the original step.'},
        {value:3,feedback:'Five time constants leave about 16 mV for this step. Use the specified absolute tolerance.'},
      ],
      hint:'Find the residual fraction of the original step that the tolerance allows.',
      solution:[
        {text:'Compute the time constant and initial error.',math:String.raw`\tau=15\,000(40\cdot10^{-12})=0.6\ \mu\mathrm s,\quad e_0=2.4\ \mathrm V`},
        {text:'With a constant new input the capacitor error decays exponentially. Put the initial error and limit in the same units before taking their ratio. The required decay factor is 2000.',math:String.raw`\frac{|e(t)|}{|e_0|}=e^{-t/\tau}\le\frac{1.2\ \mathrm{mV}}{2400\ \mathrm{mV}}=\frac{1}{2000}`},
        {text:'Solve the exponential inequality at equality.',math:String.raw`t=\tau\ln(e_0/e_{\rm lim})=0.6\ln(2.4/0.0012)=4.561\ \mu\mathrm s`},
      ],
      check:'A discrete acquisition register would need rounding upward to the next available time.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'An angle packet carries a transmit timestamp. It is received 2 ms later according to synchronized clocks, but the transmitting task may have queued a measurement for an unknown duration before transmission. Which addition directly makes the age of the physical reading at actuation observable?',
      correct:1,
      options:[
        {text:'A running packet number and a longer queue.',feedback:'Sequence reveals ordering and losses. It does not identify when the sampled angle was captured.'},
        {text:'Capture and actuation times on one synchronized clock.',feedback:'These events bracket transport, queue residence and the wait for the applying update.'},
        {text:'A record of the payload size and the peak wire speed.',feedback:'Wire duration excludes time waiting before serialization and after receipt.'},
        {text:'A transmit checksum together with the original transmit timestamp.',feedback:'Integrity and departure time do not bound earlier sampling delay.'},
      ],
      hint:'Mark the two events whose separation changes the age of the actual reading.',
      solution:[
        {text:'Age is defined at use, measured from physical acquisition.',math:String.raw`a=t_{\rm apply}-t_{\rm capture}`},
        {text:'Transport contributes only one portion. Capture and application timestamps on a common time base let the reviewer include all the waiting intervals.'},
      ],
      check:'The remaining uncertainty in clock alignment belongs in the reported age interval.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'At one instant a permanent-magnet DC motor rotates at +100 rad/s and draws +3 A. Current is increasing at 500 A/s. Given R = 1.2 Ω, L = 4 mH and back-emf constant 0.080 V·s/rad, find the required signed terminal voltage under the passive motor convention.',
      label:'Terminal voltage', unit:'V', value:13.6, abs:0.01,
      slips:[
        {value:11.6,feedback:'A steady-current model misses the inductive voltage during the ramp.'},
        {value:9.6,feedback:'A positive rate of current needs an added positive inductive drop.'},
      ],
      hint:'Write one loop balance using the measured current and its rate at the same instant.',
      solution:[
        {text:'The three contributions have different origins.',math:String.raw`Ri=3.6\ \mathrm V,\quad k_e\omega=8.0\ \mathrm V,\quad L\dot i=2.0\ \mathrm V`},
        {text:'Sum the drops for a positive supply voltage.',math:String.raw`v=3.6+8+2=13.6\ \mathrm V`},
      ],
      check:'The 40.8 W input splits into 10.8 W of copper loss, 24 W of conversion and 6 W of increasing magnetic energy.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A bipolar bridge alternates +24 and −24 V at the terminals of a motor with 1.5 Ω winding resistance. Back emf remains +9 V. In periodic steady operation, what percentage of the period should use the positive state to maintain a mean current of +2 A? Neglect switch losses.',
      label:'Positive duty', unit:'%', value:75, abs:0.02,
      slips:[
        {value:50,feedback:'That duty applies zero average voltage in a bipolar bridge. It would give 12 V only with a zero lower state.'},
        {value:25,feedback:'This is the fraction in the negative state. Check which polarity is requested.'},
      ],
      hint:'Average the complete motor equation over one period. The net change in periodic current vanishes.',
      solution:[
        {text:'The motor requires a mean terminal voltage of 12 V.',math:String.raw`\bar v=9+1.5(2)=12\ \mathrm V`},
        {text:'Average the two signed bridge states.',math:String.raw`24D-24(1-D)=12,\qquad D=0.75=75\%`},
      ],
      check:'A 75% positive interval contributes 18 V and the negative interval subtracts 6 V.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A controller log shows agreement between target and motor encoder within one count on a reducer with possible lost motion. The written requirement concerns the actual pointing angle after approaching from either direction. Which test addresses that requirement?',
      correct:2,
      options:[
        {text:'Increase the number of displayed digits in the motor-angle log.',feedback:'More display precision does not observe motion beyond the reducer.'},
        {text:'Repeat a motor-side calibration while approaching from one side.',feedback:'A one-sided motor check cannot resolve direction-dependent lost motion at the output.'},
        {text:'Check both approaches with an independent output angle sensor.',feedback:'The observation is at the required coordinate and exercises the direction change.'},
        {text:'Integrate commanded motor velocity and compare it with the motor encoder.',feedback:'Both quantities concern the input side and can agree even when the output has not moved.'},
      ],
      hint:'Identify the mechanical interfaces between the feedback point and the acceptance coordinate.',
      solution:[
        {text:'An encoder upstream of the reducer measures input rotation. Reversal can absorb input motion before the output responds.'},
        {text:'Place the independent reference at the head, synchronize its data and compare final angles for opposite approaches to each target.'},
      ],
      check:'Report the reference uncertainty alongside any observed directional difference.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A 12-bit unsigned count register wraps modulo 4096. Consecutive readings 27 and 4071 are 25 ms apart. The magnitude of the net motion is less than 200 counts in that interval. With 2600 decoded counts per revolution, find the signed mean rotational speed.',
      label:'Mean speed', unit:'rpm', value:-48, abs:0.05,
      slips:[
        {value:48,feedback:'The short path crosses zero toward lower counts. Preserve the signed direction.'},
        {value:4044*60/(.025*2600),feedback:'The apparent change exceeds the physical bound. Test a one-wrap correction.'},
      ],
      hint:'Find the unique difference within the allowed interval before converting to speed.',
      solution:[
        {text:'The register reports a remainder. Subtracting the two readings yields one possible increment, and every other candidate differs by a whole register range. Test the absolute motion bound before converting counts to speed.',math:String.raw`\Delta c=4044+4096j,\qquad j\in\mathbb Z,\qquad |\Delta c|<200`},
        {text:'Subtract the modulus once.',math:String.raw`\Delta c=4071-27-4096=-52`},
        {text:'Convert the fraction of a revolution to revolutions per minute.',math:String.raw`\bar n=(-52/2600)(60/0.025)=-48\ \mathrm{rpm}`},
      ],
      check:'The observed motion occupies only 2% of one revolution. The count bound eliminates all other wrap interpretations.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A one-way link runs at 250 000 bits/s. Each report contains 19 payload bytes and 5 framing bytes. Each byte consumes 10 wire bits. Reports share the link with other traffic and may occupy at most 60% of wire time. What is the smallest recurring report period that meets this limit? Ignore gaps and scheduling jitter.',
      label:'Minimum period', unit:'ms', value:1.6, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The reports would need more than their share of the link. Divide the wire time of a complete framed report by your proposed period.",
        above:"That period leaves part of the permitted wire time unused. Shorten it until the full report, including framing, occupies the allowed fraction."
      },
      slips:[
        {value:0.96,feedback:'This is wire duration at continuous use. Reserve the unallocated portion of each period.'},
        {value:190/.6/250,feedback:'Framing bytes occupy the same wire time as payload.'},
      ],
      hint:'Find the duration of a complete report, then express utilization as duration over period.',
      solution:[
        {text:'Serialize all transmitted bytes.',math:String.raw`t_w=(19+5)10/250\,000=0.96\ \mathrm{ms}`},
        {text:'Solve the utilization constraint.',math:String.raw`t_w/T\le0.60\quad\Longrightarrow\quad T\ge1.60\ \mathrm{ms}`},
      ],
      check:'At 625 reports per second the stream consumes 150 000 bits/s, exactly its share.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A test stand holds a permanent-magnet DC machine at a constant negative angular velocity. Its induced voltage is −11 V, its terminal voltage is −5 V and winding resistance is 2 Ω. Current is steady. Use the same polarity for both voltages and count current entering the marked positive terminal as positive. Neglect other losses. In the options, a source supplies power to the machine and the machine exports or delivers power to its surroundings. Which power balance follows?',
      options:[
        {text:'The shaft supplies 33 W and the terminals export 15 W.', feedback:'The positive current and negative induced voltage imply mechanical input. Copper absorbs the 18 W difference.'},
        {text:'The terminals supply 33 W and the shaft delivers 15 W.', feedback:'The loss magnitude fits, but the terminal product is negative. Check the current implied by the two signed voltages.'},
        {text:'The shaft supplies 15 W and the terminals export 33 W.', feedback:'This would make the electrical output exceed the shaft input. The larger voltage magnitude is the induced voltage, which sets the conversion power.'},
        {text:'The terminals supply 15 W and the shaft delivers 33 W.', feedback:'This reverses the signs of both power transfers while leaving their magnitudes unchanged. It would require the winding resistance to supply power.'},
      ],
      correct:0,
      hint:'Subtract the signed induced voltage from the terminal voltage to find the resistive drop. Use terminal and induced voltages in separate power products.',
      solution:[
        {text:'Steady current makes the inductive drop zero. Subtracting a more negative induced voltage gives positive current.', math:'i=\\frac{v-e}{R}=\\frac{-5-(-11)}{2}=+3\\ \\mathrm A'},
        {text:'Negative terminal input means electrical export. Negative conversion power means reverse mechanical power flow into the machine.', math:'vi=(-5)(3)=-15\\ \\mathrm W,\\qquad ei=(-11)(3)=-33\\ \\mathrm W'},
        {text:'The stand delivers 33 W through the shaft. Of that, 18 W heats the winding and 15 W leaves at the electrical terminals.'},
      ],
      check:'Positive torque opposes the negative rotation. The loss 3² × 2 = 18 W agrees with the difference between mechanical input and electrical export.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A 20 kHz switch applies +30 V for 40% of each cycle and 0 V otherwise. Over one cycle take the sum of resistance drop and back emf as a constant 12 V. With L = 1.5 mH, estimate the steady peak-to-peak current ripple using a piecewise-linear current model.',
      label:'Peak-to-peak ripple', unit:'A', value:0.24, abs:0.001,
      slips:[
        {value:0.12,feedback:'That is half the excursion. The request is for maximum minus minimum current.'},
        {value:0.4,feedback:'The winding inductance sees the switched voltage less the opposing 12 V.'},
      ],
      hint:'Determine the voltage across the inductance and the duration of one rising segment.',
      solution:[
        {text:'The 12 V drop persists in both switch states. Subtract it from the applied voltage before using the inductance law. The slopes have opposite signs because the two inductor voltages have opposite signs.',math:String.raw`L\frac{di}{dt}=v_{\rm applied}-12\ \mathrm V=\begin{cases}+18\ \mathrm V&\text{on}\\-12\ \mathrm V&\text{off}\end{cases}`},
        {text:'Compute the active interval and rising slope.',math:String.raw`t_+=0.4/(20\,000)=20\ \mu\mathrm s,\quad \dot i_+=(30-12)/0.0015`},
        {text:'Apply the slope for that interval.',math:String.raw`\Delta i_{\rm pp}=12\,000(20\cdot10^{-6})=0.24\ \mathrm A`},
      ],
      check:'During 30 microseconds at −12 V the predicted fall is also 0.24 A, consistent with periodic operation.',
    }},
  ],
} satisfies Assessment
