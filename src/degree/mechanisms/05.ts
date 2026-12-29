import figures from '../figures/mechanisms/05'
import type {Week} from '../types'

export default {
  figures,
  id:'05', title:'Involute gears and tooth forces',
  question:'A gear pair still gives the correct speed ratio after the shafts move apart. What has changed at the teeth?',
  goals:['Relate module, pitch and base circles to an involute mesh.','Resolve an applied torque into tangential and separating tooth forces.','Compute working pressure angle and transverse contact ratio after a center-distance change.'],
  needs:['Angular velocity and torque','Projection onto perpendicular axes','Circle tangency and inverse cosine'],
  workshop:'04-01',
  sections:[
    {title:'Identify the circles that do different jobs',steps:[
        {text:'Consider external spur gears on fixed parallel axes. Let z be tooth count and m the transverse module, a length equal to reference pitch diameter divided by tooth count. The circular pitch along the reference circle is πm. Multiply the reference radius and circular pitch by cos α to obtain the base radius and base pitch. Both are fixed by the manufactured tooth geometry even if shaft spacing later changes.',math:String.raw`d=mz,\qquad r_b=\frac{mz}{2}\cos\alpha,\qquad p_b=\pi m\cos\alpha`},
        {text:'An involute is the path of an endpoint of a taut line unwound from a base circle. Its normal is tangent to that base circle. For two mating involutes the common normal lies along a line tangent to both base circles. This fixed line of action crosses the centerline at the working pitch point.'},
        {text:'Matching base pitch lets successive teeth take over contact. For a standard pair use matching module and reference pressure angle, compatible profiles and suitable tooth clearance. Correct base pitch alone cannot rule out interference between tips and roots.'},
      ]},
    {title:'Separate the force that transmits torque from bearing load',steps:[
        {text:'For external gears the pitch velocities agree at the rolling point and the angular velocities have opposite signs. Tooth flanks generally slide relative to one another elsewhere. For a prescribed center distance a the working pitch radii divide the distance in proportion to the tooth counts.',math:String.raw`\frac{\omega_2}{\omega_1}=-\frac{z_1}{z_2},\qquad r_{w1}=\frac{az_1}{z_1+z_2},\qquad \cos\alpha_w=\frac{r_{b1}+r_{b2}}{a}`},
        {text:'Ignore friction and dynamic effects. The mesh force lies on the line of action, at the working pressure angle to the pitch tangent. Its tangential component transmits torque. Its radial component tends to separate the shafts. Ideal spur teeth have no axial component.',math:String.raw`F_t=\frac{|T_1|}{r_{w1}},\qquad F_r=F_t\tan\alpha_w,\qquad F_n=\frac{F_t}{\cos\alpha_w}=\frac{|T_1|}{r_{b1}}`},
        {text:'The final equality provides a useful check. For a given torque and fixed base circle, the normal force is unchanged in this frictionless model even while its components vary. Bearing calculations need both components with their proper directions.'},
      ]},
    {title:'Can an idler with zero net torque still load its pin?',steps:[
      {text:'A spur idler of working radius 60 mm receives power from a gear to its left and delivers power to one above. Take right as +x, up as +y and counterclockwise moments as positive. The idler turns clockwise at steady speed. Ignore weight and losses.'},
      {text:'At the left pitch point an upward 600 N tangential force drives it. At the top pitch point the resisting tangential force must point left. Their moments are −36 and +36 N·m.'},
      {text:'The two radial forces separate the gears. At a working pressure angle of 20° each has magnitude 600 tan 20° ≈ 218.4 N. The left neighbor pushes the idler right and the upper neighbor pushes it down.',
        math:'\\mathbf F_{\\rm left}=(218.4,600)\\,\\mathrm N,\\qquad \\mathbf F_{\\rm top}=(-600,-218.4)\\,\\mathrm N'},
      {text:'Balance the vector sum. The pin exerts approximately (381.6, −381.6) N on the idler, a magnitude of 540 N. The housing receives the opposite force. The shaft moment balance alone would give no warning of this load.'}
    ]},
    {title:'Count how continuously the teeth share contact',steps:[
        {text:'A tooth enters and leaves contact where the active line of action meets the tip circles. Let rₐ denote tip radius. For a pair whose involutes cover this whole interval without interference, subtract the distance between the two base tangency points from the sum of the two tip tangent lengths.',math:String.raw`\ell_c=\sqrt{r_{a1}^2-r_{b1}^2}+\sqrt{r_{a2}^2-r_{b2}^2}-a\sin\alpha_w`},
        {text:'Divide by the base pitch to get the transverse contact ratio. A value of 1.6 describes an ideal average of 1.6 pairs in contact. During 60% of a tooth period two pairs overlap and during the remaining 40% one pair carries the load.',math:String.raw`\varepsilon_\alpha=\frac{\ell_c}{p_b}`},
        {text:'A ratio below one leaves gaps in ideal transverse engagement. A ratio above one provides geometric overlap but does not guarantee equal load sharing. Profile deviations, elastic deformation, backlash and misalignment affect the actual load history.'},
      ]},
  ],
  worked:[
    {title:'Recover the shaft loads',prompt:'An external spur pinion has 24 teeth, module 2.5 mm and reference pressure angle 20°. At standard center distance it drives a 72-tooth gear with a steady pinion torque of 45 N·m at +900 rpm. Ignore losses. Find the output speed, torque magnitude and mesh forces.',
      steps:[
        {text:'Reference diameters are 60 and 180 mm, giving standard center distance 120 mm. Output speed is −300 rpm. Power conservation gives torque magnitude 135 N·m.'},
        {text:'The working pinion radius is 0.030 m. The tangential force is 45/0.030 = 1500 N.'},
        {text:'Separating force is 1500 tan 20° = 546 N and normal force is about 1596 N. The forces on the two gears are equal and opposite.'},
      ],check:'Multiplying the tangential force by the larger pitch radius of 0.090 m recovers 135 N·m. Using the full normal force with that radius would overpredict torque.'},
    {title:'Interpret an overlap measurement',prompt:'An ideal gear pair has base pitch 6.0 mm and an available active contact length of 9.6 mm. A geometry change shortens usable contact by 1.2 mm while preserving base pitch. Compare the ideal tooth engagement intervals.',
      steps:[
        {text:'Initially the ratio is 9.6/6 = 1.60. Two pairs share contact over 60% of a tooth period and one pair over 40%.'},
        {text:'The shortened length is 8.4 mm, giving a ratio of 1.40. The fraction with just one engaged pair rises to 60%.'},
        {text:'At unchanged base-circle speed the time for one base pitch has not changed. More of that period depends on a single tooth pair carrying the load.'},
      ],check:'A value averaged over a tooth period should not be used to divide peak load equally among a fractional number of teeth.'},
    {
      title:"Where do the tooth surfaces stop sliding?",
      prompt:"An external involute spur pair has 20 and 60 teeth, module 3 mm and standard center distance. The pinion turns counterclockwise at 120 rad/s. Let P be the pitch point, n a fixed unit vector along the line of action toward the end of contact, and t the result of rotating n counterclockwise by 90°. At two valid contacts, Q = P + qn with q = −4 mm and +5 mm. Find the signed velocity of the pinion surface relative to the gear along t at each position. Assume rigid teeth and maintained contact.",
      steps:[
        {text:"The pitch radii are 30 and 90 mm. The gear turns at −40 rad/s. The two rigid velocity fields agree at P, where each pitch speed is 3.60 m/s.",math:"\\omega_2=-120(20/60)=-40\\ \\mathrm{rad/s},\\qquad 120(0.030)=40(0.090)"},
        {text:"Moving from P to Q changes each velocity by angular speed times q in the t direction. Subtract the two velocity fields. The common pitch velocity drops out.",math:"\\mathbf v_1(Q)-\\mathbf v_2(Q)=(\\omega_1-\\omega_2)q\\,\\mathbf t"},
        {text:"Use q in meters. The slip reverses at the pitch point, even though neither angular velocity changes sign.",math:"v_{\\rm slide}(-4\\ \\mathrm{mm})=-0.640\\ \\mathrm{m/s},\\qquad v_{\\rm slide}(5\\ \\mathrm{mm})=+0.800\\ \\mathrm{m/s}"},
        {text:"Constant speed ratio requires equal normal velocities where the teeth meet. Tangential speeds agree only at q = 0 for this pair."},
      ],
      check:"At +5 mm the pinion velocity gains +0.600 m/s along t relative to its pitch value, while the gear velocity changes by −0.200 m/s. Their difference is +0.800 m/s. The relative velocity has zero projection on n everywhere on this line.",
    },
  ],
  practice:[
    {kind:'number',label:'Reference center distance',unit:'mm',value:105,abs:0.01,slips:[
        {value:210,feedback:'The sum of both pitch diameters is twice the center distance.'},
      ],prompt:'Two unshifted external spur gears have 20 and 50 teeth and common module 3 mm. Find the standard center distance.',hint:'Find both reference pitch diameters. Add their radii.',
      solution:[
        {text:'Reference diameters are 60 and 150 mm.'},
        {text:'The pitch radii add to 30 + 75 = 105 mm.'},
      ],check:'Tooth tips extend beyond the pitch circles and must enter the mating spaces.'},
    {kind:'number',label:'Separating force',unit:'N',value:363.9702,abs:0.2,slips:[
        {value:342.02,feedback:'Multiplying by sine would be appropriate if 1000 N were the full normal contact force.'},
      ],prompt:'The tangential force of a frictionless spur mesh is 1000 N at a working pressure angle of 20°. Find the separating force magnitude.',hint:'The tangent relates radial to tangential force when the given component lies along the pitch tangent.',
      solution:[
        {text:'The radial-to-tangential ratio is tan 20°.'},
        {text:'The separating force is approximately 364 N.'},
      ],check:'Combining this with 1000 N tangentially gives a normal magnitude greater than 1000 N.'},
    {kind:'choice',correct:0,options:[
        {text:'The speed ratio stays fixed and working pressure angle rises.',feedback:'Tooth count fixes the speed ratio. Increasing center distance decreases the cosine of the working angle.'},
        {text:'Speed ratio and pressure angle both rise.',feedback:'Both working radii grow in the same proportion, preserving their ratio.'},
        {text:'The working pressure angle falls to maintain the original contact ratio.',feedback:'The active length generally decreases as the larger separation increases the tangent-point spacing.'},
      ],prompt:'The shafts of two involute spur gears are moved slightly farther apart while both gears and teeth remain unchanged and adequate involute engagement is maintained. What happens?',hint:'Keep the base radii fixed and inspect the cosine of the working pressure angle.',
      solution:[
        {text:'The ratio depends on the two tooth counts, which do not change.'},
        {text:'The sum of base radii is fixed, so dividing by a larger center distance gives a smaller positive cosine and a larger working angle.'},
      ],check:'A large enough increase could spoil engagement. The question assumes the pair still operates on the involutes.'},
    {kind:'number',label:'Contact ratio',unit:'',value:1.5,abs:0.002,slips:[
        {value:0.66667,feedback:'The numerator is the usable contact path. The pitch is the distance to the next tooth pair.'},
      ],prompt:'A spur pair has transverse base pitch 7.20 mm and a usable path of contact of 10.80 mm. Find its ideal transverse contact ratio.',hint:'Compare lengths measured along the common line of action.',
      solution:[
        {text:'One tooth pair traverses 10.80 mm of active path.'},
        {text:'Another pair enters after 7.20 mm, so the ratio is 10.80/7.20 = 1.50.'},
      ],check:'For this ideal two-dimensional mesh, half the tooth period has two pairs engaged.'},
  ],
  assignment:{title:'Review a housing center-distance change',brief:'A 20-tooth pinion and 40-tooth gear have module 3 mm, reference pressure angle 20° and tip radii 33 and 63 mm. The housing proposal changes shaft spacing from 90 to 91 mm. Use 36 N·m steady pinion torque and assume frictionless, interference-free involute action with full tip-limited contact. The project asks for a transverse contact ratio of at least 1.40.',
    deliverables:['Compute the two base radii, base pitch, working radii and pressure angles at both spacings.','Resolve tangential, separating and normal forces for both. Explain why the normal magnitude provides an independent check.','Compute active contact length and ratio at both spacings. Evaluate a 90.5 mm alternative and identify further housing checks.'],
    review:[
        {text:'The base radii are 28.191 and 56.382 mm. Base pitch is about 8.856 mm. Working radii change from 30 and 60 mm to 30.333 and 60.667 mm. Working angle rises from 20° to 21.664°.'},
        {text:'Tangential force falls from 1200 to 1186.8 N. Separating force rises from 436.8 to 471.4 N. The normal remains 36/0.028191 ≈ 1277 N by the fixed base-radius moment arm.'},
        {text:'Active lengths are 14.482 and 11.670 mm. The corresponding ratios are 1.635 and 1.318. The 91 mm proposal misses the overlap requirement despite having the same speed ratio.'},
        {text:'At 90.5 mm the working radii are 30.167 and 60.333 mm. The angle is 20.852°, giving about 1193.4 N tangential and 454.6 N separating at the same normal load. The active length is 13.049 mm and the ratio is 1.473. That nominal alternative passes this screen. Backlash, center tolerance, shaft deflection and the real tooth profiles still need review.'},
      ]},
  readings:[
    {title:'Carnegie Mellon, mechanisms, the involute curve',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt7.html',lookFor:'Trace the connection between an unwound line, a base circle and the common normal.'},
    {title:'Union College MER 419, contact ratio and interference',url:'https://rbb.union.edu/courses/MER419/content/data/Lectures/MER419%20L18%20Gear%20Fundementals%20III.pdf',lookFor:'Identify the distances along the line of action that set the contact ratio.'},
    {title:'Union College MER 419, spur gear bending stress',url:'https://rbb.union.edu/courses/MER419/content/data/Lectures/MER419%20L19%20Spur%20Gear%20Bending%20Stress.pdf',lookFor:'Resolve the tooth force before treating the tooth as a bending member.'},
  ],
} satisfies Week
