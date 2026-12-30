import type {Assessment} from '../../types'

export default {
  id:'mid-b', title:'Engineering graphics and design · Midterm B', minutes:100,
  description:'Sketch true cut surfaces and functional contacts before calculating. Compare extreme conditions for interchangeability. Use the ideal geometric models and stated limits in each problem, with millimeters for all dimensions unless another unit is given.',
  questions:[
    {week:'01',task:{
      kind:'choice',
      prompt:'A motor cover clears the coupling by 4 mm when installed. It must be removed for service without loosening the motor, unplugging a fixed cable or shifting the shaft. The cover hooks over two studs and the proposed removal path rotates it 40° before it can slide free. Which evidence directly tests the new requirement?',
      correct:3,
      options:[
        {text:'A dimensioned section through the 4 mm installed clearance.',feedback:'The installed gap describes only the initial configuration. Rotation can move another edge closer to the coupling or cable.'},
        {text:'A stress calculation for the studs under the installed cover weight.',feedback:'That addresses load transfer in service. It cannot establish access along the removal path.'},
        {text:'Two views showing the cover before removal and after it clears the studs.',feedback:'Collision or loss of tool access can occur between two clear endpoints.'},
        {text:'A clearance study of cover and tool motion past the fixed obstacles.',feedback:'This keeps the stated interfaces fixed while testing whether the complete service motion is possible.'},
      ],
      hint:'Identify every body that moves during service and every body that must remain fixed. Compare the specified motion with the positions shown in each proposed check.',
      solution:[
        {text:'Installed clearance tests one pose. The cover must also clear both studs, the coupling, the fixed cable and any tool needed to release it throughout the specified removal.'},
        {text:'Record the constrained sequence, limiting clearances and allowed tool approach. A swept-volume check or a representative removal trial tests the actual service requirement.'},
      ],
      check:'Reverse the planned motion to check whether replacement is also possible. An installation operation may require access that removal does not.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'An edge spans from lower point A to higher point B. Its front view runs 15 mm horizontally and rises 20 mm. The corresponding top projection has length 39 mm. Find the projected length on the right-side yz plane. Take x horizontal across the front, y depth and z height. The views use the same scale.',
      label:'Right-view length', unit:'mm', value:Math.sqrt(1696), abs:0.042,
      slips:[
        {value:Math.sqrt(1921),feedback:'This is the full spatial length. The side view drops the 15 mm x difference.'},
        {value:36,feedback:'This is the depth difference. The side view also includes the 20 mm height change.'},
      ],
      hint:'Extract the depth from the top view, then use depth and height in the side view.',
      solution:[
        {text:'The top projection includes the same x difference of 15 mm as the front projection.',math:String.raw`|\Delta y|=\sqrt{39^2-15^2}=36\ \mathrm{mm}`},
        {text:'The right view combines this depth with the rise.',math:String.raw`L_{yz}=\sqrt{36^2+20^2}=\sqrt{1696}\approx41.183\ \mathrm{mm}`},
      ],
      check:'Combining the side length with the omitted 15 mm component gives the same true length as combining the top length with the 20 mm height.',
    }},
    {week:'03',task:{
      kind:'choice',
      prompt:'A manifold contains two parallel vertical bores at different y coordinates. An offset section follows a stepped cutting path through both axes and displays their centerlines in one view. Their walls and shoulders are visible in true axial cuts. Which conclusion is supported by that section alone?',
      correct:0,
      options:[
        {text:'The cut preserves shoulder depth from the top face without determining y separation.',feedback:'Each axial cut retains its vertical dimensions. The offset path brings different depths in plan into one displayed section.'},
        {text:'The shared view places both bore axes in one plane parallel to the image.',feedback:'The point of offsetting the cut is to reveal features at different depths in plan within a combined view.'},
        {text:'The step between portions of the cutting path is a material ledge inside the manifold.',feedback:'The step belongs to the cutting path. A ledge requires independent evidence from the actual feature boundaries.'},
        {text:'The offset leaves one bore hidden behind solid material in the axial view.',feedback:'Each cut segment crosses the corresponding bore axis. Such a segment can reveal its true axial profile.'},
      ],
      hint:'Distinguish the material outline from the path taken by the imagined cutting plane. Identify which coordinate remains true in both local cuts.',
      solution:[
        {text:'Each local vertical cutting plane passes through a bore axis. The common top and the local shoulder can be compared in the vertical direction.'},
        {text:'The path changes y between the bores. Their combined representation omits that physical setback, so recover it from the plan and the labeled cut path.'},
      ],
      check:'An axial diameter and a shoulder depth can be consistent in the displayed section even when the bores are far apart in plan.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A through bolt clamps a rigid stack consisting of a base 16.00 ± 0.10 mm thick, a cap 8.00 ± 0.08 mm thick and two washers each 1.50 ± 0.05 mm thick. A nut seated on the stack has height 6.00 ± 0.10 mm. The bolt’s under-head length is L ± 0.20 mm. What is the smallest nominal L that guarantees at least 2.00 mm projection beyond the nut? Ignore compression, thread runout and chamfers.',
      label:'Minimum nominal bolt length', unit:'mm', value:35.58, abs:0, context:'length limit',
      limitFeedback:{
        below:"A short bolt through the tallest stack and tallest nut can leave too little projection. Include both washers and the bolt’s length variation.",
        above:"Even the shortest allowed bolt extends farther than required. Set its projection equal to the minimum for the tallest stack and nut."
      },
      slips:[
        {value:35,feedback:'This is the nominal stack plus the desired projection, with all tolerances omitted.'},
        {value:35.38,feedback:'This is the shortest acceptable actual bolt at the largest stack. The nominal length must also absorb the bolt’s own negative deviation.'},
      ],
      hint:'Combine the greatest possible stack and nut height with the shortest possible bolt.',
      solution:[
        {text:'At maximum material thickness the grip and nut occupy the entire worst-case axial stack.',math:String.raw`S_{\max}=16.10+8.08+2(1.55)+6.10=33.38\ \mathrm{mm}`},
        {text:'The shortest actual under-head length is L − 0.20 mm.',math:String.raw`L-0.20-33.38\ge2.00\quad\Rightarrow\quad L\ge35.58\ \mathrm{mm}`},
      ],
      check:'A bolt exactly 35.38 mm long at its lower limit leaves 2.00 mm beyond the largest stack. Usable thread engagement would need a separate check.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'An ideal inspection setup establishes its side reference with two pads separated by L along x. The first pad is fixed at the intended line while the second can be misplaced by up to 0.015 mm normal to it. A critical point is 240 mm along x from the first pad. A separate origin-setting error can add up to 0.020 mm at that point in either direction. Find the least L to keep the combined transverse offset at or below 0.050 mm in the small-angle model.',
      label:'Required pad spacing', unit:'mm', value:120, abs:0, context:'length limit',
      limitFeedback:{
        below:"Shorter spacing increases the reference angle. Subtract the origin error from the allowed offset before using the critical point’s distance from the first pad.",
        above:"The wider pad spacing leaves extra allowance for angular error. Solve for the spacing where angular and origin offsets together just reach the limit."
      },
      slips:[
        {value:72,feedback:'This spends the full 0.050 mm on angular displacement and leaves no room for the origin error.'},
        {value:240*.015/.07,feedback:'The two unknown errors may have the same sign and reinforce. Add their magnitudes in a worst-case budget.'},
      ],
      hint:'Reserve the translation allowance first. Use the angular part’s remaining allowance to constrain the contact spacing.',
      solution:[
        {text:'A displaced second pad tilts the reference line about the first. The critical point sees that same slope over its own 240 mm lever arm. Increasing pad separation reduces this angular error.',math:String.raw`|\theta|_{\max}\simeq\frac{0.015}{L},\qquad |y_{\rm tilt}|\le 240\frac{0.015}{L}`},
        {text:'Unknown signs can reinforce. The angular contribution may consume at most 0.030 mm.',math:String.raw`0.020+240\frac{0.015}{L}\le0.050`},
        {text:'Solve the inequality with positive spacing.',math:String.raw`L\ge\frac{240(0.015)}{0.030}=120\ \mathrm{mm}`},
      ],
      check:'The critical point is two pad spacings from the fixed pad at the chosen limit. That doubles 0.015 mm into 0.030 mm before the separate shift is added.',
    }},
    {week:'06',task:{
      kind:'number',unitWords:'v1',
      prompt:'A cylindrical shaft has diameter limits 40.018 to 40.032 mm at the specified assembly temperature. A ring has bore limits 39.992 to 40.006 mm at that temperature. For an ideal concentric pair before elastic deformation, what is the greatest radial overlap? Give a positive magnitude in micrometers.',
      label:'Maximum radial overlap', unit:'μm', value:20, abs:0, context:'length limit',
      limitFeedback:{
        below:"The widest shaft and narrowest bore can overlap more than this. Compare their radii before any elastic change.",
        above:"Even the widest shaft paired with the narrowest bore cannot give this radial overlap. A diametral mismatch is shared between the two sides."
      },
      slips:[
        {value:40,feedback:'That is the greatest difference of diameters. Radial overlap is one half of it.'},
        {value:6,feedback:'That is the smallest radial overlap, using the smallest shaft and the largest bore.'},
      ],
      hint:'Find the largest difference of shaft radius minus bore radius. Select opposite size extremes.',
      solution:[
        {text:'The largest shaft and smallest bore give the largest diametral interference.',math:String.raw`I_{d,\max}=40.032-39.992=0.040\ \mathrm{mm}`},
        {text:'A concentric radius is half a diameter.',math:String.raw`I_{r,\max}=0.040/2=0.020\ \mathrm{mm}=20\ \mathrm{\mu m}`},
      ],
      check:'Even the smallest shaft exceeds the largest bore. Radial overlap stays between 6 and 20 μm. Contact pressure requires material and wall geometry data.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A design calls for flatness of a single machined face within 0.025 mm. The available report gives the maximum perpendicular residual range on 20 exact sample points for a candidate plane as 0.031 mm. The plane came from a least-squares calculation. What can you conclude from this report alone?',
      correct:2,
      options:[
        {text:'Fail the surface. Least squares minimizes the width of the enclosing zone.',feedback:'Least squares minimizes a squared-error objective. A differently oriented zone can have a smaller maximum-to-minimum spread.'},
        {text:'Pass the surface. The mean signed residual vanishes in the fitted plane.',feedback:'The residual mean is insensitive to positive and negative extremes that determine the enclosing zone.'},
        {text:'Reject this orientation. A narrower enclosure may fit the same points.',feedback:'One failed enclosure does not exclude every orientation. Even a feasible sampled enclosure leaves unsampled material to check.'},
        {text:'Defer the result. The zone must be parallel to the opposite face.',feedback:'This single-surface flatness condition permits a freely oriented enclosure. A datum-relative requirement would add a different constraint.'},
      ],
      hint:'Identify the objective minimized by the supplied fit. Compare it with the minimum separation of two enclosing planes.',
      solution:[
        {text:'The report establishes one residual spread at one orientation. The minimum over allowed orientations cannot exceed this reported value.',math:String.raw`w_{\min}\le0.031\ \mathrm{mm}`},
        {text:'That upper bound lies above the tolerance, so it does not classify even the sample. A lower bound beyond 0.025 mm would establish failure. A feasible enclosure would establish only that the tested points fit.'},
      ],
      check:'Additional surface points cannot shrink a true minimum enclosing zone. A reliable failing subset is decisive in a way that a sparse passing subset is not.',
    }},
    {week:'01',task:{
      kind:'number',
      prompt:'A stylus tip must stay within 0.090 mm of its unloaded vertical coordinate under a specified static load. Two upstream joints can each shift down by as much as 0.018 mm. The remaining displacement comes from small rotation of the stylus arm, whose tip is 180 mm horizontally from the pivot. Use the first-order model with all worst-case shifts downward. What is the greatest allowable angular magnitude in radians?',
      label:'Rotation allowance', unit:'rad', value:0.0003, abs:0, context:'specified limit',
      limitFeedback:{
        below:"The first-order model leaves some of the tip allowance unused at a smaller nonnegative rotation. Subtract the two worst joint shifts before dividing by the arm length.",
        above:"Convert your rotation into a tip shift using the horizontal arm length. With both joints down, the combined shift exceeds the stated limit."
      },
      slips:[
        {value:0.0005,feedback:'This allocates the whole displacement to rotation. Reserve the two joint contributions first.'},
        {value:0.0004,feedback:'This subtracts the displacement from just one joint. Both upstream joints can reach their limits together.'},
      ],
      hint:'Translate the two joint limits into the same displacement budget as the tip motion. The lever arm converts radians to length.',
      solution:[
        {text:'The two shifts can consume 0.036 mm before the arm rotates.',math:String.raw`d_{\rm rot}=0.090-2(0.018)=0.054\ \mathrm{mm}`},
        {text:'For a small rotation the tip shift is approximately the horizontal arm times the angle in radians.',math:String.raw`|\theta|_{\max}=0.054/180=0.000300\ \mathrm{rad}`},
      ],
      check:'A 300 microradian rotation contributes 54 μm. Adding two shifts of 18 μm reaches the 90 μm assembly limit.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'A round opening lies in a thin planar face. Its orthographic projection on the front view is an ellipse. The angle between the face normal and the viewing direction is 60°. The ellipse’s minor diameter measures 9.00 mm in the full-scale projection. Ignoring material thickness, find the true circular diameter that an auxiliary view normal to the face would show.',
      label:'True circular diameter', unit:'mm', value:18, abs:0.018,
      slips:[
        {value:9,feedback:'Only a length parallel to the projection plane retains its true magnitude. The minor diameter is foreshortened.'},
        {value:9/Math.sin(Math.PI/3),feedback:'The given angle is between the normal and viewing direction. At zero angle the full circle is visible, which identifies the cosine relation.'},
      ],
      hint:'Imagine the face rotating from a front-parallel position around a diameter. The diameter normal to the rotation axis loses projected length.',
      solution:[
        {text:'One diameter stays parallel to the viewing plane and becomes the major axis. The perpendicular diameter projects with a cosine factor.',math:String.raw`d_{\min}=D\cos60^\circ`},
        {text:'Recover the true size by undoing the projection.',math:String.raw`D=9.00/0.500=18.0\ \mathrm{mm}`},
      ],
      check:'At zero inclination both projected diameters equal 18 mm. As the face approaches edge-on the minor diameter tends to zero.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A blind drilled hole has a 12.0 mm finished diameter and a conical bottom with included point angle 120°. The drawing specifies a full-diameter cylindrical depth of 16.0 mm from the entry face. At least 2.00 mm of material must remain on the axis beneath the drill tip. Choose the thinnest plate that meets the requirement. Thickness is available in increments of 0.001 mm. Use exact ideal geometry.',
      label:'Required plate thickness', unit:'mm', value:21.465, abs:0, context:'length limit',
      limitFeedback:{
        below:"The tip extends beyond the cylindrical depth. Use the half angle to find that extra height and round the total required thickness up to an available size.",
        above:"The plate can be thinner. Reconstruct the cone from the hole radius and half angle, add the required web and choose the first available thickness."
      },
      slips:[
        {value:21.464,feedback:'At that setting the web is just under 2 mm. Subtract the unrounded tip depth from your plate thickness.'},
        {value:18,feedback:'This distance leaves material below the end of the cylindrical portion. Include the additional penetration of the point.'},
        {value:18+6/Math.tan(Math.PI/6),feedback:'The half-angle between the conical wall and the drill axis is 60°, since the supplied included angle is 120°.'},
      ],
      hint:'Draw one side of the axial section and distinguish the full-diameter shoulder from the deepest point. Relate radius to point height.',
      solution:[
        {text:'The cone radius is 6 mm. Its half-angle is 60° at the point.',math:String.raw`h_{\rm point}=\frac{6}{\tan60^\circ}=2\sqrt{3}\ \mathrm{mm}`},
        {text:'Add the full-depth cylinder, the point height and the required bottom web.',math:String.raw`t\ge16+2\sqrt{3}+2\approx 21.464102\ \mathrm{mm}`},
        {text:'A plate 21.464 mm thick leaves about 1.999898 mm under the tip. Go up one increment to 21.465 mm.'},
      ],
      check:'The selected plate leaves about 2.000898 mm under the tip. A drawing for production would also need limits on drill depth and point angle.',
    }},
    {week:'04',task:{
      kind:'choice',
      prompt:'Two reference coordinates on one rigid layout are generated from a single shared physical offset d. Their locations are x₁ = d + a and x₂ = d + b, where d = 10.00 ± 0.15 mm, a = 15.00 ± 0.04 mm and b = 50.00 ± 0.06 mm. The a and b errors can vary independently. Which pitch limits follow from this model?',
      correct:1,
      options:[
        {text:'34.60 to 35.40 mm',feedback:'Both coordinates use the exact same realized d. Opposite extremes of that one physical offset cannot occur simultaneously.'},
        {text:'34.90 to 35.10 mm',feedback:'Subtracting x₁ from x₂ removes d. Independent extreme deviations of a and b contribute 0.10 mm in either direction.'},
        {text:'34.98 to 35.02 mm',feedback:'Errors in a and b may have opposite signs, making their effects reinforce in the pitch.'},
        {text:'35.00 mm with no variation',feedback:'The common term cancels, but the two individual coordinate increments remain independently variable.'},
      ],
      hint:'Write one signed dimension loop for x₂ − x₁ using the actual d once in each expression. Simplify before taking extremes.',
      solution:[
        {text:'The common offset translates both locations together.',math:String.raw`p=(d+b)-(d+a)=b-a`},
        {text:'The smallest pitch uses the smallest b and largest a. Reverse them for the largest pitch.',math:String.raw`p_{\min}=49.94-15.04=34.90,\qquad p_{\max}=50.06-14.96=35.10\ \mathrm{mm}`},
      ],
      check:'Shifting d by 0.15 mm moves both coordinates by 0.15 mm while leaving their separation unchanged.',
    }},
    {week:'07',task:{
      kind:'number',
      prompt:'Four corners of a rectangular pad have exact heights 0, 12, −3 and 17 μm in the order (0,0), (1,0), (0,1), (1,1) using normalized in-plane coordinates. Under the vertical residual model, find the minimum possible range of the four residuals after subtracting a plane. Consider only these points. The opposite corner sums of any plane must agree.',
      label:'Minimum sampled range', unit:'μm', value:4, abs:0, context:'length limit',
      limitFeedback:{
        below:"Both diagonal means must fall within the residual range. Subtracting any plane shifts the two means equally, so a range this small cannot contain both.",
        above:"The lower bound can be attained. Put the two residuals on each diagonal at the same level, then check that the remaining heights have equal opposite-corner sums."
      },
      slips:[
        {value:8,feedback:'This is the discrepancy between opposite pair sums. Compare their averages to obtain a lower bound on the residual range.'},
        {value:2,feedback:'A centered optimal plane can leave extreme residuals of ±2 μm. The full zone must span both signs.'},
      ],
      hint:'Compare the mean residual on each diagonal. The difference is fixed for every plane. Then construct residuals that attain this difference as a full range.',
      solution:[
        {text:'Both diagonal midpoints coincide, so subtracting a plane shifts each diagonal mean by the same value.',math:String.raw`\frac{0+17}{2}-\frac{12-3}{2}=4\ \mathrm{\mu m}`},
        {text:'Try equal residuals a at opposite corners (0,0) and (1,1), and b at the other two. Their difference must be four. Centering those levels about zero gives +2 and −2. Subtract them to recover plane heights.',math:String.raw`(0,12,-3,17)-(2,-2,-2,2)=(-2,14,-1,15)`},
        {text:'The overall residual range must enclose both diagonal means. To reach that lower bound, subtract the plane shown.',math:String.raw`p(u,v)=-2+16u+v\quad(\mathrm{\mu m})`},
        {text:'The four residuals attain the lower bound.',math:String.raw`[2,-2,-2,2]\ \mathrm{\mu m}\quad\Rightarrow\quad w_{\min}=4\ \mathrm{\mu m}`},
      ],
      check:'The raw corner range was 20 μm. Allowing tilt removes much of that range, yet the twist between the two diagonals cannot be removed by a plane.',
    }},
  ],
} satisfies Assessment
