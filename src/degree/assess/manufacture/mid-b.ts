import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Manufacturing processes · Midterm B', minutes:100,
  description:'Recover missing information from virtual press, cutting and dimensional trials. Separate instantaneous performance limits from whole-part acceptance.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A thin plate needs two close-tolerance dowel holes located from a finished lower face and an edge. A high-heat joining operation can distort that face relative to the holes. The drawing applies after joining. Which route most directly protects the specified datum relationship, given access to all features after joining?',
      correct:3,
      options:[
        {text:'Finish the holes before joining and inspect their diameters afterward.',feedback:'Diameter inspection cannot establish position relative to a distorted face.'},
        {text:'Finish the holes before joining and use the blank edge as the final datum.',feedback:'The drawing fixes the finished reference geometry. A blank edge may not coincide with it.'},
        {text:'Accept the hole positions before joining at a site outside their pattern.',feedback:'Joining can affect remote datums through distortion. The required state is after joining.'},
        {text:'Join with stock remaining, then finish the datums and locate the holes.',feedback:'The final cuts and location check use the post-joining geometry named by the drawing.'},
      ],
      hint:'Follow which surfaces locate the pattern and which later operation can move them.',
      solution:[
        {text:'Map the finished face and edge to the reference frame of the final positional requirement. A pure diameter check leaves this relationship untested.'},
        {text:'Place the distortion-producing step ahead of the final datum and hole operations. Check available stock and verify final locations in the specified reference frame.'},
      ],
      check:'The proposed ordering protects a datum transfer. It still requires evidence that residual distortion and cleanup allowance are acceptable.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A virtual pour uses 13.2 kg of metal. The casting, separated from feed and runner metal, weighs 9.90 kg before finish machining. Machining removes 1.10 kg. Half the removed 1.10 kg is later recycled. What percentage of the original poured mass remains in the delivered part? Use a single-pour boundary with no credit for later recovery.',
      label:'Delivered material yield', unit:'%', value:100*8.8/13.2, abs:0.01,
      slips:[
        {value:75,feedback:'That is the as-cast yield before machining.'},
        {value:100*9.35/13.2,feedback:'Material returned to a later process is outside this single-pour boundary.'},
      ],
      hint:'List the part mass at each boundary and retain the original poured mass as denominator.',
      solution:[
        {text:'The final accepted shape contains only the separated casting less machining losses.',math:String.raw`m_f=9.90-1.10=8.80\ \mathrm{kg}`},
        {text:'Use the original melt charge allocated to the pour.',math:'Y=\\frac{8.80}{13.20}=\\frac23\\approx66.667\\%'},
      ],
      check:'A balance gives 8.80 kg in the part, 1.10 kg of chips and 3.30 kg in feed and runner metal.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An ideal forming simulation uses the supplied true flow stress law for 0 ≤ ε ≤ 0.50. The original material volume is 24 cm³ and does not change. Ignore friction and redundant deformation. Find the total ideal plastic work to reach equivalent strain 0.50.',
      math:String.raw`\sigma_f=320\epsilon^{1/2}\ \mathrm{MPa}`,
      label:'Plastic work', unit:'kJ', value:320*2/3*.5**1.5*.024, abs:0.004,
      slips:[
        {value:320*Math.sqrt(.5)*.5*.024,feedback:'The final flow stress applies at the end of deformation. Integrate the changing stress from the start.'},
        {value:320*Math.sqrt(.5)*.024,feedback:'Stress times volume alone omits the integration over strain.'},
      ],
      hint:'Use the area under the true stress versus equivalent plastic strain curve as work per volume.',
      solution:[
        {text:'During a small plastic strain increment the current flow stress acts through that increment. The area under the flow curve gives work per unit volume. A rectangle at the final stress would count too much work early in the stroke.',math:String.raw`dw=\sigma_f(\varepsilon)\,d\varepsilon`},
        {text:'The integral gives a work density in MJ/m³ because strain is dimensionless.',math:String.raw`w=\int_0^{0.50}320\sqrt\epsilon\,d\epsilon=(640/3)(0.50)^{3/2}=75.425\ \mathrm{MJ/m^3}`},
        {text:'The volume is 24 × 10⁻⁶ m³. Multiply by the integrated work density, then carry the result from joules to the requested kilojoules.',math:String.raw`W\approx75.425(10^6)(24\times10^{-6})\ \mathrm J=1810.2\ \mathrm J=1.8102\ \mathrm{kJ}`},
      ],
      check:'The mean flow stress is two thirds of the final stress, so the energy is two thirds of the end-stress rectangle.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A virtual sheet process punches one racetrack slot with two straight sides, each 24 mm long, connected by semicircular ends of radius 5 mm. The entire cutting perimeter shears simultaneously. Sheet thickness is 1.8 mm. Use a uniform effective shear stress of 280 MPa. Estimate peak cutting force.',
      label:'Estimated force', unit:'kN', value:(48+10*Math.PI)*1.8*280/1000, abs:0.015,
      slips:[
        {value:(48+20*Math.PI)*1.8*280/1000,feedback:'The two semicircular ends together make one full circumference.'},
        {value:(24+10*Math.PI)*1.8*280/1000,feedback:'Include both straight edges in the simultaneous cutting perimeter.'},
      ],
      hint:'Unroll the sheared perimeter into a narrow strip whose width equals sheet thickness.',
      solution:[
        {text:'The arc lengths together equal a circle of radius 5 mm.',math:String.raw`P=2(24)+2\pi(5)=79.416\ \mathrm{mm}`},
        {text:'Multiply the full sheared area by the effective shear stress.',math:String.raw`F=280(1.8)P\approx40025.6\ \mathrm N=40.0256\ \mathrm{kN}`},
      ],
      check:'The straight edges alone account for 24.192 kN. The semicircular ends supply the balance.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'A meter upstream of a machine drive records 5.6 kW during a steady cut and 1.6 kW at matched idle. Assume the idle demand remains fixed and incremental drive efficiency is 0.80. The true material removal rate during engagement is 1600 mm³/s. What specific cutting energy at the tool is consistent with this model?',
      correct:0,
      options:[
        {text:'2.0 J/mm³',feedback:'The 4.0 kW input increment supplies 3.2 kW at the tool.'},
        {text:'2.5 J/mm³',feedback:'That is incremental electrical energy per removed volume before accounting for drive loss.'},
        {text:'2.8 J/mm³',feedback:'The matched idle demand is separate from incremental cutting input.'},
        {text:'3.125 J/mm³',feedback:'Dividing the input increment by efficiency would increase power across a lossy drive.'},
      ],
      hint:'Subtract the baseline at the meter and trace the remaining power toward the tool.',
      solution:[
        {text:'Only the incremental meter reading feeds the incremental efficiency model.',math:String.raw`P_c=0.80(5600-1600)=3200\ \mathrm W`},
        {text:'Energy per removed volume equals power divided by volume rate.',math:String.raw`u=3200/1600=2.0\ \mathrm{J/mm^3}`},
      ],
      check:'At the same removal rate a higher unchanging idle load would raise total electricity use but leave this cutting estimate unchanged.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A virtual lathe faces a disk from 100 mm outside diameter down to a 20 mm center opening. Spindle rotation is fixed at 900 rpm, with radial feed 0.20 mm/rev. Add 3 mm total radial travel outside the annular cut. Neglect acceleration and return. Find total forward feed time.',
      label:'Forward feed time', unit:'s', value:43/3, abs:0.008,
      slips:[
        {value:83/3,feedback:'The feed acts radially. Convert the difference of diameters into radial travel.'},
        {value:40/3,feedback:'The radial approach and exit allowance adds 3 mm of feed motion.'},
      ],
      hint:'Sketch the two radii along the travel axis.',
      solution:[
        {text:'The cutting portion is the difference of radii. The spindle advances the tool 180 mm per minute.',math:String.raw`L=(100-20)/2+3=43\ \mathrm{mm}`},
        {text:'Convert feed speed to 3 mm/s and divide.',math:String.raw`t=43/3=14.333\ \mathrm s`},
      ],
      check:'Changing the radial position changes the surface speed under this model, while radial feed speed remains constant.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A model predicts peak-to-valley feed scallop height h ≈ f²/(8r) for fixed nose radius r. An inspection report instead gives arithmetic mean roughness Ra with a specified filtering method. What claim is justified if feed per revolution is halved?',
      correct:2,
      options:[
        {text:'Both predicted h and measured Ra fall to half their initial values.',feedback:'The stated height relation is quadratic, and the measured parameter uses another definition.'},
        {text:'Measured Ra equals the predicted height h at both feed settings.',feedback:'A mean absolute profile deviation differs from the height between peak and valley.'},
        {text:'Predicted h falls to one quarter and measured Ra remains unknown.',feedback:'The simple geometric law governs scallop height only, while the measured profile can include vibration and other effects.'},
        {text:'The unchanged nose radius keeps the predicted height h fixed.',feedback:'The feed enters the height equation even at fixed nose radius.'},
      ],
      hint:'Separate what the ideal equation predicts from what the instrument averages.',
      solution:[
        {text:'Compare the predictions at the two feed settings.',math:String.raw`h(f/2)/h(f)=(f/2)^2/f^2=1/4`},
        {text:'The inspected parameter averages absolute deviations of the filtered profile over an evaluation length.',math:String.raw`R_a=L^{-1}\int_0^L|z(x)|\,dx`},
      ],
      check:'A controlled trial at each feed with matched inspection settings can test the direction and magnitude of the Ra change.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'Two feasible process routes have equal service performance for a bracket. Pilot data give accepted fractions of 0.90 for route A and 0.80 for B. Costs per started part are 18 and 12 respectively. Fixed charges are 1000 and 2500. Assume constant yields, no repeat use of setups and no recovery credit. Under an expected-cost model with continuously divisible production, at how many accepted parts do the total costs coincide?',
      label:'Accepted parts at crossover', unit:'accepted parts', value:300, abs:0.01,
      slips:[
        {value:250,feedback:'Using costs per start undercounts the effect of rejected parts. Convert both to cost per accepted unit.'},
        {value:1500,feedback:'That is the difference in fixed cost. Divide by savings per accepted part.'},
      ],
      hint:'Estimate how many starts each route needs for N accepted parts.',
      solution:[
        {text:'Divide each start cost by its accepted fraction to get a cost per accepted unit.',math:String.raw`C_A=1000+20N,\quad C_B=2500+15N`},
        {text:'The higher fixed charge is recovered by 5 units of savings per accepted part.',math:String.raw`N=(2500-1000)/(20-15)=300`},
      ],
      check:'Both expected totals equal 7000 at the crossover. This model does not bound the actual number of starts required to fill an order.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A virtual bending trial uses commanded inside angles and measures angles after unloading. A command of 84° releases to 88.5°. A command of 90° releases to 95.1°. Assume a linear map within this interval. What command should release to 92.9°?',
      label:'Commanded angle', unit:'°', value:88, abs:0.005,
      slips:[
        {value:92.9,feedback:'The released angle differs from the commanded angle because of springback.'},
        {value:88.4,feedback:'That subtracts the lower-end springback as if constant. It changes over the measured interval.'},
      ],
      hint:'Interpolate on the released-angle scale and apply the same fraction to the commands.',
      solution:[
        {text:'The target is two thirds of the way between the measured releases.',math:String.raw`f=(92.9-88.5)/(95.1-88.5)=2/3`},
        {text:'Recover the corresponding command.',math:String.raw`\alpha_c=84^\circ+(90^\circ-84^\circ)(2/3)=88^\circ`},
      ],
      check:'At this command the interpolated opening on release is 4.9°, between the two observed springback values.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'Two cast coupons are geometrically similar. Every linear dimension of the large coupon is twice the corresponding small one. All faces of the large coupon cool, but an insulating mask blocks 60% of the small coupon’s total surface. Use the same mold constant C for the active area in the stated model. What is the ratio of solidification time for the small coupon to that for the large one?',
      math:String.raw`t=C\left(\frac{V}{A_{\rm active}}\right)^2`,
      correct:1,
      options:[
        {text:'1/4, so the small coupon finishes first',feedback:'This is the geometric scaling with both coupons fully exposed. The mask reduces the area available to the smaller casting.'},
        {text:'25/16, so the large coupon finishes first',feedback:'The mask leaves 40% active. The smaller coupon now has the larger volume per active area.'},
        {text:'25/36, so the small coupon finishes first',feedback:'That uses 60% as the exposed fraction. The mask covers 60%, leaving 40% active.'},
        {text:'5/4, so the large coupon finishes first',feedback:'The ratio 5/4 compares volume per active area. The specified time law squares that ratio.'},
      ],
      hint:'Call the small coupon’s full area A and volume V. Scale the large coupon before accounting for the small coupon’s mask.',
      solution:[
        {text:'The larger volume is 8V and its area is 4A. The smaller part retains its whole volume but only 0.40A of active area.',math:String.raw`\frac{V_s}{A_{s,\rm active}}=2.5\frac VA,\qquad \frac{V_l}{A_{l,\rm active}}=2\frac VA`},
        {text:'Cancel the common mold constant and square the ratio. The mask reverses the order predicted from size alone.',math:String.raw`\frac{t_s}{t_l}=\left(\frac{2.5}{2}\right)^2=\frac{25}{16}`},
      ],
      check:'At 50% exposed area the times would tie. Reducing exposure to 40% makes the smaller part slower under this model.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A virtual orthogonal cutting record gives cutting force 600 N and thrust 200 N with positive rake angle α = 10°. Find the inferred rake-face friction coefficient using the stated projections. Treat forces as exact and neglect other contacts.',
      math:String.raw`F=F_c\sin\alpha+F_t\cos\alpha,\qquad N=F_c\cos\alpha-F_t\sin\alpha`,
      label:'Friction coefficient', unit:'', value:(3*Math.sin(Math.PI/18)+Math.cos(Math.PI/18))/(3*Math.cos(Math.PI/18)-Math.sin(Math.PI/18)), abs:0.001,
      slips:[
        {value:1/3,feedback:'The thrust-to-cutting ratio equals this coefficient only for the zero-rake case in this convention.'},
        {value:(3*Math.cos(Math.PI/18)-Math.sin(Math.PI/18))/(3*Math.sin(Math.PI/18)+Math.cos(Math.PI/18)),feedback:'The coefficient is tangential force divided by compressive normal force.'},
      ],
      hint:'Rotate the measurement components onto the contact basis before taking a ratio.',
      solution:[
        {text:'Use the supplied positive angle in both projections.',math:String.raw`F=301.15\ \mathrm N,\qquad N=556.16\ \mathrm N`},
        {text:'Take tangential divided by normal magnitude.',math:String.raw`\mu=F/N=0.5415`},
      ],
      check:'The sum F² + N² should equal 600² + 200² because the projection rotates the force vector.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'A trial run shows the diameter of part j after each fresh edge follows Dⱼ = 24.970 + 0.0025(j − 1) mm, beginning with j = 1. Allowed diameter is the inclusive interval [24.960, 25.020] mm. A separate wear model permits 28 complete parts per edge. Assume deterministic drift and no adjustment. How many consecutive parts per edge satisfy both limits?',
      label:'Complete compliant parts', unit:'', value:21, abs:0.01,
      slips:[
        {value:20,feedback:'The interval includes the upper endpoint and the first part has zero drift.'},
        {value:28,feedback:'The independent diameter limit is reached before the wear threshold.'},
      ],
      hint:'Find the last permitted index from the dimension model, then compare it to the wear count.',
      solution:[
        {text:'The first part is already above the lower bound and subsequent diameters increase.',math:String.raw`j-1\le(25.020-24.970)/0.0025=20`},
        {text:'The index starts at one for a fresh edge. There is no drift increment on that first part. Twenty allowed increments therefore cover the first part plus twenty subsequent parts, with equality at the upper limit included.',math:String.raw`D_1=24.970,\qquad D_{21}=24.970+20(0.0025)=25.020\quad\text{in mm}`},
        {text:'The dimensional condition admits j up to 21. The wear condition admits 28.',math:String.raw`N_{\max}=\min(21,28)=21`},
      ],
      check:'Part 21 has diameter 25.020 mm. Part 22 would be 25.0225 mm and exceed the limit.',
    },{count:['part', 'parts', 'parts/edge', 'part/edge', 'part per edge', 'parts per edge']})},
  ],
} satisfies Assessment
