import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'mid-a', title:'Manufacturing processes · Midterm A', minutes:100,
  description:'Translate cleanup allowances, freezing paths, local force and cutting records into a route decision. Treat all process parameters as supplied classroom data.',
  questions:[
    {week:'01',task:{
      kind:'number',
      prompt:'A cylindrical forging will be turned to a fixed axis defined by two pilot holes. The finished outside diameter can reach 64.10 mm. The raw cylindrical surface axis can be offset up to 0.45 mm from the pilot axis. The team requires at least 0.80 mm radial stock at every circumferential location before turning. Ignore tilt and form error. Find the minimum actual forging diameter guaranteeing the stock.',
      label:'Minimum raw diameter', unit:'mm', value:66.6, abs:0, context:'length limit',
      limitFeedback:{
        below:"On the thin side the axis offset subtracts directly from the available radius. Provide the required radial stock on top of that loss before doubling to a diameter.",
        above:"This forging leaves excess stock even at the closest approach. Set the thin-side stock equal to its minimum and distinguish radius from diameter."
      },
      slips:[
        {value:65.7,feedback:'A raw axis offset uses some of the radial stock on one side. Budget for that loss.'},
        {value:65.35,feedback:'The two allowances are radial. Convert their sum to a diameter difference.'},
      ],
      hint:'In an end view find the shortest distance from the pilot axis to the raw surface.',
      solution:[
        {text:'Draw a diameter through both axes. An offset toward one edge consumes stock on that side. The nearest point of the raw surface is one raw radius minus the offset from the pilot axis.',math:String.raw`r_{\rm near}=D_{\rm raw}/2-e`},
        {text:'Use the largest finished radius and the largest permissible offset together. The remaining radial thickness at this nearest point must reach 0.80 mm.',math:String.raw`D_{\rm raw}/2-0.45-32.05\ge0.80`},
        {text:'Solve at equality for the smallest acceptable actual diameter.',math:String.raw`D_{\rm raw,min}=2(0.80+0.45+32.05)=66.60\ \mathrm{mm}`},
      ],
      check:'With the largest allowed offset the opposite side has 1.70 mm stock. The closer side controls cleanup.',
    }},
    {week:'02',task:{
      kind:'choice',
      prompt:'A casting study compares four regions with the supplied predicted completion times for freezing. The only liquid feed path to the junction runs through the neck. Ignore alternative feeding through the mold, and take a fully frozen neck to block flow. What issue is most directly indicated?',
      math:String.raw`\begin{array}{c|cccc}\text{region}&\text{thin web}&\text{junction}&\text{neck}&\text{reservoir}\\\hline t_f\ (\mathrm s)&30&95&72&126\end{array}`,
      correct:1,
      options:[
        {text:'The reservoir stays liquid long enough to feed the junction to 95 s.',feedback:'A reservoir cannot feed through a blocked path.'},
        {text:'The neck blocks feeding during the last 23 s of junction freezing.',feedback:'The critical path closes 23 s before the junction finishes.'},
        {text:'The thin web supplies liquid during the final 65 s of junction freezing.',feedback:'The web finishes freezing at 30 s and is outside the specified feed path.'},
        {text:'Reducing the poured mass would keep the neck open through 95 s.',feedback:'Changing mass alone supplies no revised evidence about the neck freezing time.'},
      ],
      hint:'Order the times along the actual path between reservoir and junction.',
      solution:[
        {text:'During the final part of junction freezing the neck is already solid.',math:String.raw`t_{\rm junction}-t_{\rm neck}=95-72=23\ \mathrm s`},
        {text:'The reservoir remains partly liquid during this interval but lies across the closed neck.',math:String.raw`t_{\rm reservoir}>t_{\rm junction}>t_{\rm neck}`},
      ],
      check:'These timings identify a risk. They do not quantify porosity or establish a particular defect without inspection.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'An ideal cylindrical billet starts with area 500 mm² and height 60 mm. Uniform incompressible deformation reduces height to 40 mm. In this virtual trial the true flow stress at equivalent true strain ε follows the stated hardening law. Assume uniaxial compression with negligible friction and no barreling. Estimate the instantaneous load magnitude at the end of the stroke.',
      math:String.raw`\sigma_f=(160+120\epsilon)\ \mathrm{MPa}`,
      label:'Final load', unit:'kN', value:.75*(160+120*Math.log(1.5)), abs:0.03,
      slips:[
        {value:.50*(160+120*Math.log(1.5)),feedback:'The final contact area exceeds the original area because volume is conserved.'},
        {value:.75*(160+60*Math.log(1.5)),feedback:'Mean flow stress over the strain interval describes total work. The requested end load uses instantaneous flow stress.'},
      ],
      hint:'Update both area and flow stress at the final height.',
      solution:[
        {text:'The billet volume is constant. The final compressive strain magnitude uses a logarithmic ratio.',math:String.raw`A_f=500(60/40)=750\ \mathrm{mm^2},\qquad \epsilon_f=\ln(60/40)`},
        {text:'Because the material hardens, the instantaneous stress at the end exceeds the mean over the stroke. Use the final true strain in the supplied law to find that end value.',math:String.raw`\sigma_f=160+120\ln(1.5)\approx208.656\ \mathrm{MPa}`},
        {text:'Apply that stress to the current area. The product of MPa and mm² is in newtons. Divide by one thousand to report kilonewtons.',math:String.raw`F=\frac{750[160+120\ln(1.5)]}{1000}\ \mathrm{kN}\approx156.492\ \mathrm{kN}`},
      ],
      check:'Both the current area and the hardening stress exceed their initial values. The end load exceeds the initial 80 kN.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A sheet blank has two straight portions of 42 and 28 mm measured between the free edges and bend tangencies. The finished part turns through 120°. The inside bend radius is 3.0 mm, thickness is 2.0 mm and the calibrated neutral-axis position is 0.40 times thickness from the inside surface. Neglect stretching along the straight portions. Find developed length.',
      label:'Flat length', unit:'mm', value:70+2*Math.PI/3*3.8, abs:0.006,
      slips:[
        {value:70+2*Math.PI/3*3,feedback:'The inside surface lies inside the neutral axis. Use its offset from the inside radius.'},
        {value:70+Math.PI/3*3.8,feedback:'The given angle is the change of direction, already the swept bend angle.'},
      ],
      hint:'The two straight lengths stop at tangencies. Add the neutral-axis arc joining them.',
      solution:[
        {text:'Offset the inside radius by the calibrated fraction of thickness.',math:String.raw`R_n=3.0+0.40(2.0)=3.80\ \mathrm{mm}`},
        {text:'The stated straight lengths already stop at the arc tangencies. Add only the arc at the neutral surface. Because the bend turns through one third of a revolution, this arc is one third of the neutral circumference.',math:String.raw`L_{\rm bend}=\frac{120^\circ}{360^\circ}2\pi R_n\approx7.959\ \mathrm{mm}`},
        {text:'Use the swept angle in radians to get the arc length.',math:String.raw`L=42+28+3.80(120\pi/180)=77.959\ \mathrm{mm}`},
      ],
      check:'The arc exceeds the inside arc by 1.676 mm. No outside-leg setback is needed for tangent lengths.',
    }},
    {week:'05',task:{
      kind:'choice',
      prompt:'In a steady cutting operation a continuous metal chip spreads sideways. In the tool frame the incoming layer is 5.0 mm wide and 0.20 mm thick at 3.0 m/s. The outgoing chip is 6.0 mm wide and 0.40 mm thick. Both sections are rectangular and normal to their local motion. With constant density, no material loss and uniform speed across each section, which outgoing speed agrees with continuity?',
      correct:3,
      options:[
        {text:'1.80 m/s',feedback:'Thickness alone halves the speed. Increasing the exit width should slow the chip further. Reverse the width ratio.'},
        {text:'1.50 m/s',feedback:'This follows from the thickness ratio alone and would apply if the chip kept its original width.'},
        {text:'7.20 m/s',feedback:'The area grows by a factor of 2.4. Multiplying speed by that factor increases the mass flow instead of preserving it.'},
        {text:'1.25 m/s',feedback:'The outgoing area is 2.4 times the incoming area, so the same volume per second moves through it at 1/2.4 of the speed.'},
      ],
      hint:'Count the volume crossing each section per unit time. Include both transverse dimensions at each section.',
      solution:[
        {text:'Compute areas perpendicular to the motion in the same frame.',math:String.raw`A_{\rm in}=5.0(0.20)=1.0\ \mathrm{mm}^2,\qquad A_{\rm out}=6.0(0.40)=2.4\ \mathrm{mm}^2`},
        {text:'Density cancels in the steady mass balance. Solve for the chip speed.',math:String.raw`v_{\rm out}=v_{\rm in}\frac{A_{\rm in}}{A_{\rm out}}=3.0\frac{1.0}{2.4}=1.25\ \mathrm{m/s}`},
      ],
      check:'In one second each section passes 3000 mm³. A fixed-width approximation would give 1.50 m/s and overstate the chip transport speed.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A virtual drill cycle feeds through a flat 18 mm plate from an initial point position 2.0 mm above the top surface. The drill is 10 mm in diameter with a 120° included point angle. Full diameter must emerge 1.0 mm beyond the bottom. Spindle speed is 1200 rpm and feed is 0.12 mm/rev throughout the forward travel. Ignore acceleration and return. Find feed time.',
      label:'Forward time', unit:'s', value:(21+5/Math.tan(Math.PI/3))/2.4, abs:0.008,
      slips:[
        {value:8.75,feedback:'This travel brings only the drill point through the specified distance. The full-diameter shoulder trails it.'},
        {value:(21+10/Math.tan(Math.PI/3))/2.4,feedback:'The radial leg of the point triangle is half the full drill diameter.'},
      ],
      hint:'Find the axial distance between the point and the start of full diameter from a half-angle triangle.',
      solution:[
        {text:'The drill radius is 5 mm and the half-angle to the axis is 60°.',math:String.raw`h_p=5/\tan60^\circ=2.887\ \mathrm{mm}`},
        {text:'The leading point reaches the exit first. The full cutting diameter trails it by the point height. When the full diameter is 1 mm past the bottom, the point must already be 1 mm plus that height beyond the plate.',math:String.raw`s=2+18+1+h_p\approx23.887\ \mathrm{mm}`},
        {text:'Feed speed is 144 mm/min or 2.4 mm/s. Include approach and full-diameter breakthrough.',math:String.raw`t=(2+18+1+h_p)/2.4=9.953\ \mathrm s`},
      ],
      check:'The 18 mm material thickness alone takes 7.5 s. The extra travel accounts for about 2.45 s.',
    }},
    {week:'07',task:discrete({
      kind:'number',
      prompt:'Virtual wear trials on one insert and stock combination follow VTⁿ = C with n = 0.25. At 180 m/min, life to the specified wear criterion is 48 cutting minutes. A second process uses 216 m/min, with 2.20 cutting minutes per part. The tool must remain in service for each entire part and no part may cross the wear criterion. Ignore interruptions and other limits. How many complete parts can one edge finish?',
      label:'Whole parts', unit:'', value:10, abs:0.01,
      slips:[
        {value:11,feedback:'The remaining fraction of a part cannot be allocated to that edge under the stated rule.'},
        {value:18,feedback:'Life varies as a power with exponent −1/n. The change in speed is not a simple inverse proportion.'},
      ],
      hint:'Eliminate the constant C between conditions and check the time consumed by the last whole part.',
      solution:[
        {text:'Both tests refer to the same wear threshold.',math:String.raw`T_2=48(180/216)^{1/0.25}=23.148\ \mathrm{min}`},
        {text:'Only complete parts are permitted.',math:String.raw`N=\lfloor23.148/2.20\rfloor=10`},
      ],
      check:'Ten parts consume 22.0 minutes. Eleven require 24.2 minutes and cross the estimated limit.',
    },{count:['part', 'parts', 'part/edge', 'parts/edge', 'part per edge', 'parts per edge']})},
    {week:'01',task:{
      kind:'choice',
      prompt:'A purchasing comparison uses fixed setup charges plus constant variable cost per accepted unit. Both routes satisfy the drawing. Route A has fixed cost 1800 and variable cost 18 per unit. Route B has fixed cost 6000 and variable cost 11 per unit. A firm order is for 520 units. A possible future order of 200 units could reuse the same setup at no extra charge. No probability or cancellation penalty is provided. Which conclusion follows?',
      correct:0,
      options:[
        {text:'With one setup, A costs less at 520 units and B costs less at 720.',feedback:'The crossover at 600 accepted units lies between 520 and 720.'},
        {text:'The lower setup charge makes A cheaper at 520 and at 720 units.',feedback:'The variable savings of B reach 5040 at 720 units, exceeding the setup difference.'},
        {text:'The lower unit charge makes B cheaper on the firm 520-unit order.',feedback:'At 520 units the savings have not yet recovered its higher setup charge.'},
        {text:'The two order sizes suffice to rank the routes by expected cost.',feedback:'The second order is possible but its occurrence probability has not been specified.'},
      ],
      hint:'Find the total cost difference as a function of accepted quantity.',
      solution:[
        {text:'Subtract A cost from B cost, including the once-only setup charges.',math:String.raw`C_B-C_A=4200-7N`},
        {text:'Compare the signs under the two supported quantities.',math:String.raw`\Delta C(520)=560,\qquad\Delta C(720)=-840`},
      ],
      check:'At 600 units both cost 12,600. Assigning a value to the possible order would require another decision assumption.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A casting model uses freezing time t = C(V/A)². A cylindrical reservoir has height equal to diameter D. Its entire side and top cool through the mold, and its bottom face is excluded where it joins the casting. The junction has V/A = 10 mm. The same C applies to both. What minimum reservoir diameter gives a predicted time at least 1.44 times the junction time?',
      label:'Minimum diameter', unit:'mm', value:60, abs:0, context:'length limit',
      limitFeedback:{
        below:"This reservoir freezes too soon in the model. Derive its volume-to-area ratio with only the cylindrical side and top exposed to the mold.",
        above:"The model predicts a longer freeze than required. Reduce the diameter until the squared reservoir-to-junction modulus ratio meets the time ratio."
      },
      slips:[
        {value:72,feedback:'That treats the entire bottom as an additional cooling face. The attachment face is excluded.'},
        {value:50,feedback:'Matching the freezing times falls short of the required time ratio.'},
      ],
      hint:'Calculate the reservoir modulus from its actual cooling surfaces.',
      solution:[
        {text:'Volume is πD³/4. The side area is πD² and the top area is πD²/4.',math:String.raw`M_r=V/A=(\pi D^3/4)/(5\pi D^2/4)=D/5`},
        {text:'The junction face transfers heat to more metal in this model. Only the side and top count as cooling area. Dividing the two freezing-time laws then cancels the common mold constant.',math:String.raw`\frac{t_r}{t_j}=\left(\frac{M_r}{M_j}\right)^2,\qquad M_j=10\ \mathrm{mm}`},
        {text:'Take the square root of the required time ratio before applying the modulus ratio.',math:String.raw`(D/50)^2\ge1.44\quad\Rightarrow\quad D\ge60\ \mathrm{mm}`},
      ],
      check:'The threshold modulus is 12 mm. A timing calculation alone cannot establish available feed mass or path continuity.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'Two simulated press strokes reach the same final geometry. The first has a higher peak force and smaller area under its force–travel curve than the second. Both curves are nonnegative and travel is measured at the workpiece. Which conclusion follows?',
      correct:2,
      options:[
        {text:'The higher peak makes the first stroke require more forming work.',feedback:'Peak force gives one ordinate. Energy requires integration over travel.'},
        {text:'The matching final geometry makes the work equal on both strokes.',feedback:'The measured curves may reflect different friction or deformation paths. Their stated areas differ.'},
        {text:'The greater peak force accompanies less work in the first stroke.',feedback:'Peak force and integrated work constrain different parts of the press performance.'},
        {text:'The smaller area gives the first stroke lower peak mechanical power.',feedback:'Peak power also depends on the instantaneous travel speed.'},
      ],
      hint:'Identify the independent variable under each measured curve.',
      solution:[
        {text:'Work is the force integral over workpiece displacement.',math:String.raw`W=\int F(x)\,dx,\qquad F_{\rm peak}=\max_x F(x)`},
        {text:'The first curve has smaller integral and a larger maximum. Instantaneous power would require a time history.',math:String.raw`P(t)=F(x(t))\dot x(t)`},
      ],
      check:'A short high force peak can raise the capacity requirement while contributing little work.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An orthogonal cutting trial reports tangential cutting force 720 N and thrust force 240 N. Use the signed shear-plane projection below for a shear angle of 30°. The uncut thickness is 0.25 mm and width is 3.0 mm. In a single-plane model find the mean shear stress.',
      math:String.raw`F_s=F_c\cos\phi-F_t\sin\phi,\qquad A_s=bt_0/\sin\phi`,
      label:'Mean shear stress', unit:'MPa', value:(720*Math.cos(Math.PI/6)-120)/1.5, abs:0.1,
      slips:[
        {value:(720*Math.cos(Math.PI/6)+120)/1.5,feedback:'Use the supplied sign for the thrust projection.'},
        {value:(720*Math.cos(Math.PI/6)-120)/.75,feedback:'The oblique plane area exceeds the uncut cross section.'},
      ],
      hint:'Project the forces and determine the shear area before taking the quotient.',
      solution:[
        {text:'The projection removes the opposing component of thrust.',math:String.raw`F_s=720\cos30^\circ-240\sin30^\circ=503.54\ \mathrm N`},
        {text:'The uncut area is the projection of the shear plane. Dividing by the sine of the shear angle enlarges that area. Force parallel to the plane divided by this actual area gives the mean shear stress.',math:String.raw`A_s\sin\phi=bt_0,\qquad A_s=\frac{3.0(0.25)}{0.5}=1.50\ \mathrm{mm^2}`},
        {text:'The inclined shear area is 1.50 mm².',math:String.raw`\tau_s=503.54/1.50=335.69\ \mathrm{MPa}`},
      ],
      check:'The inferred stress is an area average for the stated shear-plane idealization. It gives no spatial stress distribution.',
    }},
    {week:'06',task:{
      kind:'number',
      prompt:'A model milling pass uses a six-tooth cutter at 1500 rpm with feed of 0.080 mm per tooth. The feed path includes 160 mm of actual cut and 20 mm total approach and overtravel at the same feed. The section being removed is 5 mm deep by 18 mm wide. An additional 12 s is required for return and indexing. Find cycle-average material removal rate in cm³/min.',
      label:'Cycle-average removal', unit:'cm³/min', value:32, abs:0.02,
      slips:[
        {value:64.8,feedback:'That is the ideal rate during engagement. Include travel outside the cut and the 12 s service interval.'},
        {value:57.6,feedback:'That averages over the feed motion only. Include the separate return and indexing time.'},
      ],
      hint:'Divide the volume actually removed by the entire elapsed cycle time.',
      solution:[
        {text:'Feed speed and total cycle time include all teeth and all feed travel.',math:String.raw`v_f=6(1500)(0.080)=720\ \mathrm{mm/min},\quad t=180/720+12/60=0.45\ \mathrm{min}`},
        {text:'Only the engaged length contributes removed volume.',math:String.raw`\overline Q=\frac{160(5)(18)/1000}{0.45}=32\ \mathrm{cm^3/min}`},
      ],
      check:'The cutter is engaged for 13.33 s of the 27 s cycle. That fraction of the 64.8 cm³/min engaged rate gives the same average.',
    }},
  ],
} satisfies Assessment
