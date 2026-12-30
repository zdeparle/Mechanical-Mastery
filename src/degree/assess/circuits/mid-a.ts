import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Circuits and electronics · Midterm A', minutes:100,
  description:'Use ideal lumped elements unless a nonideality is stated. All voltages are relative to the named reference, and each signed result uses the direction in its question. Keep stored energy distinct from delivered power.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A two-terminal device maintains vₐᵦ = +6.0 V. Current referenced from a through the device to b varies linearly from −0.40 A to +0.20 A in 30 ms. Determine the signed electrical energy absorbed by the device during that interval.',
      label:'Absorbed energy', unit:'mJ', value:-18, abs:0.025,
      slips:[
        {value:18,feedback:'The reference current enters the positive-voltage terminal. The negative mean current therefore denotes net delivery.'},
        {value:30,feedback:'This adds the magnitudes of the two triangular areas. Retain their opposite signs for net energy.'},
      ],
      hint:'With voltage fixed, integrate the signed current first. A linear ramp has a mean equal to the average of its two endpoint values.',
      solution:[
        {text:'The mean current in the passive reference is negative.',math:String.raw`\bar i=(-0.40+0.20)/2=-0.10\ \mathrm A`},
        {text:'Multiply by voltage and duration.',math:String.raw`E_{\rm abs}=6.0(-0.10)(0.030)=-0.018\ \mathrm J=-18\ \mathrm{mJ}`},
      ],
      check:'The device delivers 24 mJ in the first 20 ms and receives 6 mJ in the last 10 ms. Their signed sum confirms net delivery.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A 6.0 kΩ resistor connects a 12 V supply to node s. From s to ground are a 6.0 kΩ resistor and the unknown purely resistive input of a recorder. With the recorder attached, node s is at 4.50 V. Find the recorder input resistance. Assume ideal supply and connections.',
      label:'Input resistance', unit:'kΩ', value:9, abs:0.008,
      slips:[
        {value:3.6,feedback:'That is the equivalent lower resistance with both branches attached. The recorder is only one of those branches.'},
        {value:6,feedback:'This would equal the known lower resistor. Two equal 6 kΩ lower branches would place the measured node at 4 V. Compare both branch currents at 4.50 V.'},
      ],
      hint:'Find the current arriving from the supply. Subtract the current through the known lower resistor to isolate the recorder current.',
      solution:[
        {text:'Use volts and kilohms to obtain milliamperes.',math:String.raw`I_{\rm top}=(12-4.5)/6=1.25,\quad I_{\rm lower}=4.5/6=0.75\quad(\mathrm{mA})`},
        {text:'Current reaching s can leave through either lower branch. Subtract the share already accounted for by the known resistor before using Ohm’s law on the recorder.',math:String.raw`I_{\rm in}=I_{\rm top}-I_{\rm lower}=1.25-0.75\ \mathrm{mA}`},
        {text:'The recorder draws 0.50 mA at 4.50 V.',math:String.raw`R_{\rm in}=4.50/0.50=9.00\ \mathrm{k\Omega}`},
      ],
      check:'The parallel lower resistance is 3.6 kΩ. With the 6 kΩ upper resistor, the divider returns exactly 4.50 V.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'In a DC model an ideal source holds node B at 1.50 V above node A. A connects to a +12.0 V rail through 2.00 kΩ. B connects to ground through 1.00 kΩ. A current sink draws 1.50 mA from A to ground. These are the only connections to A and B. Which pair gives their potentials relative to ground?',
      options:[
        {text:'A at 2.00 V and B at 3.50 V.', feedback:'The rail supplies 5.00 mA. The sink takes 1.50 mA and the path through B takes the remaining 3.50 mA.'},
        {text:'A at 4.00 V and B at 5.50 V.', feedback:'The drain paths would need 7.00 mA with only 4.00 mA from the rail. This pair would work if the 1.50 mA sink were an injection.'},
        {text:'A at 4.00 V and B at 2.50 V.', feedback:'The combined current balance closes here, but A would be the higher terminal of the floating source.'},
        {text:'A at 6.00 V and B at 4.50 V.', feedback:'These values put A above B and require current from ground into A. Both directions oppose the specified model.'},
      ],
      correct:0,
      hint:'Enclose both unknown nodes. Current in the floating source stays inside that boundary. Count the sink as a path out.',
      solution:[
        {text:'Use volts and kilohms so that currents are in milliamperes. Only the resistor from the rail supplies the two-node region. The other resistor and the sink carry current out.', math:'\\frac{12-V_A}{2}=\\frac{V_B}{1}+1.50'},
        {text:'The ideal source fixes a difference. Substitute the higher potential into the current balance.', math:'V_B=V_A+1.50,\\qquad 12-V_A=2V_A+6'},
        {text:'Solving for A gives the lower potential. Add the specified source rise to obtain B.', math:'V_A=2.00\\ \\mathrm V,\\qquad V_B=3.50\\ \\mathrm V'},
      ],
      check:'At node A the rail current exceeds the sink current by 3.50 mA. Passing that remainder into B reproduces its 3.50 V drop across 1.00 kΩ.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A linear resistive source supplies an external load. With current I positive out of its marked terminal, the measured terminal voltage is 9 V at 1 mA and 5 V at 3 mA. Use the Thévenin model supported by these two points. What maximum power can it deliver to a continuously adjustable positive resistor?',
      label:'Maximum load power', unit:'mW', value:15.125, abs:0.02,
      slips:[
        {value:15,feedback:'This is power at the second measured point. The best resistance need not coincide with either measurement.'},
        {value:60.5,feedback:'This uses the open-circuit voltage directly across a matched load. The source resistance also takes half the voltage.'},
      ],
      hint:'Use the slope and intercept of terminal voltage versus output current. For maximum power the load equals the positive source resistance.',
      solution:[
        {text:'The measured slope gives a source resistance of 2 kΩ and an open-circuit intercept of 11 V.',math:String.raw`R_{\rm th}=(9-5)/(3-1)=2\ \mathrm{k\Omega},\quad V_{\rm th}=9+1(2)=11\ \mathrm V`},
        {text:'For a current I in milliamperes the model gives load power in milliwatts. Complete the square. Its vertex is attainable at positive load voltage and current.',math:String.raw`P=I(11-2I)=15.125-2(I-2.75)^2`},
        {text:'At a matched load, half the open-circuit voltage appears across the load.',math:String.raw`P_{\max}=\frac{V_{\rm th}^2}{4R_{\rm th}}=\frac{121}{8}=15.125\ \mathrm{mW}`},
      ],
      check:'The matched current is 2.75 mA and the loaded voltage is 5.50 V. Their product slightly exceeds the 15 mW at the second measured state.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A switch forms a source-free series loop with R = 2 Ω, L = 0.50 H and C = 0.10 F. Take positive loop current i to enter the terminal marked + for capacitor voltage v. Immediately before switching the inductor carries +1 A in this direction and v = −3 V. With no impulses, what are dv/dt and di/dt immediately after switching?',
      correct:1,
      options:[
        {text:'−10 V/s and +2 A/s',feedback:'Positive loop current enters the marked capacitor terminal. Its voltage increases even while that voltage is negative.'},
        {text:'+10 V/s and +2 A/s',feedback:'The capacitor voltage rises toward zero. Its present 3 V magnitude more than offsets the 2 V resistor drop, so current rises too.'},
        {text:'+10 V/s and −10 A/s',feedback:'This adds the magnitudes of the capacitor voltage and resistor drop. Include the signed −3 V capacitor voltage in the loop sum.'},
        {text:'+10 V/s and −4 A/s',feedback:'That current slope would follow from the resistor drop alone. The charged capacitor also contributes to the loop voltage.'},
      ],
      hint:'Carry the signed capacitor voltage and inductor current across the switch. Write the voltage sum around the loop in the positive current direction.',
      solution:[
        {text:'The current cannot jump. It enters the marked capacitor terminal, so the initial voltage slope is positive.',math:String.raw`\dot v(0^+)=\frac{i(0^+)}{C}=\frac{1}{0.10}=10\ \mathrm{V/s}`},
        {text:'The resistor now drops 2 V. The negative capacitor voltage leaves a positive drop across the inductor.',math:String.raw`L\dot i+Ri+v=0,\qquad \dot i(0^+)=-\frac{2-3}{0.50}=2\ \mathrm{A/s}`},
      ],
      check:'The capacitor releases 3 W at that instant. The resistor dissipates 2 W and the inductor stores the remaining 1 W, consistent with increasing current.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'An initially charged 2.0 μF capacitor has voltage 8.0 V to ground. At t = 0 its positive terminal connects through 3.0 kΩ to a node held at +2.0 V relative to ground. The other capacitor terminal stays grounded. There are no other branches. How long until the capacitor voltage first reaches 3.0 V?',
      label:'Elapsed time', unit:'ms', value:6*Math.log(6), abs:0.014,
      slips:[
        {value:6*Math.log(8/3),feedback:'This assumes discharge toward zero. The final source voltage is 2 V.'},
        {value:6*Math.log(2),feedback:'One half-life leaves half the initial difference, whereas the target leaves only one sixth.'},
      ],
      hint:'The exponential acts on the voltage difference from the final state. Find the ratio of target difference to initial difference.',
      solution:[
        {text:'The source remains connected, so measure decay relative to its voltage. At 8 V the current leaves the charged plate and the excess voltage shrinks.',math:String.raw`C\frac{dv}{dt}=\frac{2-v}{R},\qquad\frac{d(v-2)}{dt}=-\frac{v-2}{RC}`},
        {text:'The time constant is 6 ms. Capacitor voltage starts at 8 V and approaches 2 V.',math:String.raw`v(t)=2+(8-2)e^{-t/(6\,\mathrm{ms})}`},
        {text:'At 3 V the remaining excess is one volt out of six.',math:String.raw`t=6\ln(6)\ \mathrm{ms}=10.7506\ \mathrm{ms}`},
      ],
      check:'At one time constant the voltage is still about 4.21 V. At two it is about 2.81 V. The crossing lies between them.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A series RLC loop is disconnected from its source and left as a closed loop with positive resistance. Capacitor voltage and inductor current are defined using passive signs with the same loop current. Which statement about the subsequent free response holds for any positive component values?',
      correct:3,
      options:[
        {text:'The capacitor’s energy falls throughout the free response.',feedback:'Energy can transfer from the inductor back to the capacitor during a free response.'},
        {text:'Each field keeps its initial energy after the source is removed.',feedback:'The resistor dissipates power whenever current is nonzero.'},
        {text:'The two fields exchange energy in an oscillating loop current.',feedback:'Sufficient series resistance yields critical or overdamped motion without repeated oscillation.'},
        {text:'The total energy stored in both fields changes at a rate of −Ri².',feedback:'The storage elements exchange energy and the resistor removes it at a nonnegative rate.'},
      ],
      hint:'Multiply the source-free loop voltage equation by loop current. Identify the derivatives of the two stored energies.',
      solution:[
        {text:'The source-free loop obeys vL + vC + Ri = 0. Multiply by current.',math:String.raw`L i\,\dot i+C v_C\dot v_C=-Ri^2`},
        {text:'The left side is the derivative of total stored field energy.',math:String.raw`\frac{d}{dt}\left(\frac12Li^2+\frac12Cv_C^2\right)=-Ri^2\le0`},
      ],
      check:'At a current zero the instantaneous loss rate is zero even if the capacitor remains charged. Nonincrease allows isolated instants with zero derivative.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'An ideal wire joins labeled points p and q. A 2 kΩ resistor connects p to ground and a 3 kΩ resistor connects q to ground. An ideal 4 mA source injects from ground into p. Which description is correct at steady state?',
      correct:2,
      options:[
        {text:'The resistors form a series path carrying 4 mA each.',feedback:'Current can divide at their common nonreference node. Both opposite ends also meet at ground.'},
        {text:'The labels p and q mark two separate electrical nodes.',feedback:'An ideal wire of zero resistance fixes the potentials equal. Connectivity determines the node count.'},
        {text:'The 4 mA splits between two parallel resistors.',feedback:'Their two terminal nodes are identical, so this is a parallel combination.'},
        {text:'The wire shorts both resistors to ground potential.',feedback:'The wire joins the upper terminals only. It does not connect either upper terminal directly to ground.'},
      ],
      hint:'Collapse the ideal wire into one electrical node and identify the node pair at the ends of each resistor.',
      solution:[
        {text:'Let the joined potential be V. Both resistor currents flow between V and ground.',math:String.raw`V/2+V/3=4\quad\text{in mA with resistances in k}\Omega`},
        {text:'Solving gives V = 4.8 V. The branch currents are 2.4 and 1.6 mA, adding to the source current.'},
      ],
      check:'Separating the labels on a drawing would not change this result as long as the ideal wire connects them.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'Two clockwise mesh currents I₁ and I₂ share a 4 Ω resistor and traverse it in opposite directions. Mesh 1 has an additional 2 Ω and a signed source rise of +2 V clockwise. Mesh 2 has an additional 6 Ω and a signed rise of +12 V clockwise. No other elements are present. Find the shared-branch current in the mesh-1 traversal direction.',
      label:'Signed branch current', unit:'A', value:-12/44, abs:0.0004,
      slips:[
        {value:12/44,feedback:'This is the current in the mesh-2 traversal direction. The requested direction is the opposite.'},
        {value:68/44,feedback:'This is the first mesh current. Subtract the opposing mesh contribution in the common resistor.'},
      ],
      hint:'Write one voltage balance per mesh. The shared resistance produces negative mutual terms for these directions.',
      solution:[
        {text:'Write the shared drop in the direction of each separate traversal. Opposite traversals reverse that drop, which explains both negative off-diagonal entries.',math:String.raw`2I_1+4(I_1-I_2)=2,\qquad6I_2+4(I_2-I_1)=12`},
        {text:'The clockwise balances with the common drop give a symmetric matrix.',math:String.raw`\begin{bmatrix}6&-4\\-4&10\end{bmatrix}\begin{bmatrix}I_1\\I_2\end{bmatrix}=\begin{bmatrix}2\\12\end{bmatrix}`},
        {text:'The determinant is 44. Solve for each current before subtracting.',math:String.raw`I_1=68/44,\quad I_2=80/44,\quad I_{\rm shared}=I_1-I_2=-12/44=-0.2727\ \mathrm A`},
      ],
      check:'The negative sign places the actual current along mesh 2 through the shared resistor. In mesh 1 the two drops add to 2(68/44) + 4(−12/44) = 2 V.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'For an output resistance test, independent sources have been suppressed. Node o has a 4.0 kΩ resistor to ground. A dependent current source injects from ground into o at 0.10 mA per volt of node voltage. There are no other connections except a test voltage source. Determine the equivalent resistance seen by the test source.',
      label:'Output resistance', unit:'kΩ', value:1/.15, abs:0.008,
      slips:[
        {value:4,feedback:'This switches off the controlled current source. Its value remains tied to the applied test voltage.'},
        {value:1/.35,feedback:'The controlled source injects toward the node. Subtract it from the current the test source must supply.'},
      ],
      hint:'Apply a convenient positive test voltage. Distinguish current leaving through the resistor from current already supplied by the controlled source.',
      solution:[
        {text:'At one volt the resistor draws 0.25 mA. The controlled source supplies 0.10 mA.',math:String.raw`I_{\rm test}=1/4-0.10=0.15\ \mathrm{mA}`},
        {text:'Use the ratio of voltage to current entering the one-port.',math:String.raw`R_{\rm out}=1/0.15=6.6667\ \mathrm{k\Omega}`},
      ],
      check:'A second test at 2 V requires 0.30 mA. The same positive resistance follows even though the dependent source reduces the test current.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An ideal 80 mH inductor carries 1.50 A initially. A constant opposing voltage makes its current decrease linearly to 0.50 A without crossing zero. Find the positive energy it delivers during this interval.',
      label:'Energy delivered', unit:'mJ', value:80, abs:0.12,
      slips:[
        {value:90,feedback:'This is the entire initial field energy. The final current is nonzero.'},
        {value:40,feedback:'This squares the change in current. Subtract the two stored energies instead.'},
      ],
      hint:'Compute stored energy at each end. A decrease of stored energy is a positive delivery to the rest of the circuit.',
      solution:[
        {text:'The initial field energy is 90 mJ and the final value is 10 mJ.',math:String.raw`E_i=\tfrac12(0.080)(1.50)^2,\qquad E_f=\tfrac12(0.080)(0.50)^2\quad(\mathrm J)`},
        {text:'Subtract the retained energy.',math:String.raw`E_{\rm delivered}=0.090-0.010=0.080\ \mathrm J=80\ \mathrm{mJ}`},
      ],
      check:'The mean current is 1 A for the linear ramp. Multiplying it by the voltage-time magnitude L|Δi| = 0.080 V·s gives the same energy.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'A source-free series RLC model has inductance 25 mH and total series resistance 10 Ω. The intended damping ratio is 0.40. Assuming all components are ideal except for that resistance, find the required capacitance.',
      label:'Capacitance', unit:'μF', value:160, abs:0.22,
      slips:[
        {value:1000,feedback:'That capacitance produces critical damping for this resistance and inductance. Include the target damping ratio squared.'},
        {value:40,feedback:'The damping ratio contains R divided by two. Retain that factor before squaring.'},
      ],
      hint:'Match the charge equation to the normalized second-order form. Solve the damping ratio relation for capacitance.',
      solution:[
        {text:'The series damping ratio is half the resistance times the square root of C/L.',math:String.raw`\zeta=\frac R2\sqrt{C/L}\quad\Rightarrow\quad C=L(2\zeta/R)^2`},
        {text:'Insert inductance in henries.',math:String.raw`C=0.025(0.80/10)^2=0.000160\ \mathrm F=160\ \mathrm{\mu F}`},
      ],
      check:'The resulting undamped frequency is 500 rad/s. The decay rate R/(2L) is 200 s⁻¹, giving a ratio of 0.40.',
    }},
  ],
} satisfies Assessment
