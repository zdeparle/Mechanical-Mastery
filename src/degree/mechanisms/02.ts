import figures from '../figures/mechanisms/02'
import type {Week} from '../types'

export default {
  figures,
  id:'02', title:'Four-bar synthesis and transmission angles',
  question:'A four-bar linkage can assemble at the desired output positions. Can the crank travel between them while transmitting the required moment?',
  goals:['Solve position closure on a specified four-bar branch.','Use geometric synthesis to find a fixed pivot from three precision positions.','Screen a full crank revolution for closure and force transmission.'],
  needs:['Circle intersections','Law of cosines','Moments of a two-force link'],
  workshop:'04-03',
  onPaper: {
    after:"Screen a full turn and the available lever arm",
    title:"Can a four-bar connect two valid poses?",
    ask:"A planar four-bar has ground pins O = (0, 0) and D = (70, 0) mm. The crank OA is 10 mm, coupler AB and rocker DB are each 50 mm. A drawing calls for B = (40, 40) mm when the crank points right and B = (30, −30) mm after a counterclockwise half-turn. With rigid links and ideal pins, can a continuous motion join the specified poses? Ignore interference. Find where B actually finishes if assembled as specified at the start.",
    steps:[
      {text:"The crank pin starts at (10, 0) and ends at (−10, 0) mm. Each requested B position is 50 mm from both A and D, so the two snapshots separately pass the length checks.",
        math:"30^2+40^2=40^2+30^2=50^2"},
      {text:"Track the signed side of B relative to the directed line from A to D. At either endpoint AD points right. The initial B is on its left side and the requested final B on its right.",
        math:"[(D-A)\\times(B-A)]_z:\\quad +2400\\ \\to\\ -2400\\ \\mathrm{mm^2}"},
      {text:"A continuous sign change requires collinearity somewhere. The diagonal ranges from 60 to 80 mm, strictly inside the two tangency limits 0 and 100 mm. The circles always have two distinct intersections."},
      {text:"The mechanism stays on the starting branch. After the half-turn B must be at (30, 30) mm. Changing crank direction or adding another complete revolution cannot reach the specified branch."},
    ],
    verify:"At the widest separation the triangle still has altitude √(50² − 40²) = 30 mm. This is the smallest altitude on the turn. The actual and requested endpoints remain 60 mm apart.",
  },
  sections:[
    {title:'Close the vector loop on a named branch',steps:[
        {text:'Put ground pivots O and D at (0, 0) and (g, 0). Let OA have length a at input angle θ, AB length b at angle β and DB length c at angle φ. Measure all angles from +x. Walking from O to B by the two available paths gives two equations.',math:String.raw`\begin{aligned}a\cos\theta+b\cos\beta&=g+c\cos\phi\\a\sin\theta+b\sin\beta&=c\sin\phi\end{aligned}`},
        {text:'For a prescribed input, A is known and B lies at the intersection of circles centered on A and D. Use the unit vector e = (D − A)/d and rotate it 90° counterclockwise to get the unit vector n. This convention puts the plus branch to the left when looking from A to D. Subtract the two squared distances to obtain the projection u of AB along AD.',math:String.raw`d=|D-A|,\quad u=\frac{b^2-c^2+d^2}{2d},\quad B=A+u\mathbf e\pm\sqrt{b^2-u^2}\,\mathbf n`},
        {text:'For d > 0 and a positive radicand, opposite signs represent two assemblies. At a zero radicand the two positions coincide. A negative radicand means the prescribed input cannot be assembled. A near-zero value warrants a careful check of dimensions and roundoff before interpreting the mechanism as passing through a toggle.'},
      ]},
    {title:'Screen a full turn and the available lever arm',steps:[
        {text:'For positive a and g, the distance d runs from |g − a| to g + a over a full revolution. Require the entire interval to fit inside the closed range from |b − c| to b + c. Strict containment avoids tangencies and the zero-distance special case.'},
        {text:'The Grashof test for a generic four-bar compares the sum of shortest and longest lengths with the other two. A smaller sum permits at least one link to turn fully relative to a neighbor. Which link rotates relative to ground depends on the inversion. Equality permits a change-point configuration. The direct d test addresses a particular input choice.'},
        {text:'Let μ be the interior angle between BA and BD. The law of cosines gives μ. When the massless coupler carries only its two end forces, they must act along AB. The perpendicular distance from D to their line of action is c|sin μ|. The transmitted moment magnitude is |F|c|sin μ|. A useful transmission angle is the smaller of μ and 180° − μ.',math:String.raw`\cos\mu=\frac{b^2+c^2-d^2}{2bc},\qquad |F|=\frac{|M_D|}{c|\sin\mu|}`},
        {text:'The worst acute transmission angle occurs at a distance endpoint because the interior angle increases monotonically with d. Choosing a minimum acceptable angle is a design decision based on allowable force and geometry. It does not by itself check interference or dynamic loading.'},
      ]},
    {title:'What part of the crank turn can carry the load?',steps:[
      {text:'For a four-bar with g = 100, a = 50 and b = c = 100 mm, the distance AD varies from 50 to 150 mm. The linkage closes throughout one revolution. Could it transmit a 40 N·m resisting moment at D with at most 500 N of coupler force?'},
      {text:'Use a quasistatic two-force coupler with ideal pins. Convert the rocker radius to meters for the moment check. Both an acute and an obtuse interior angle can give too little leverage.',
        math:'\\sin\\mu\\ge\\frac{40}{500(0.100)}=0.8,\\qquad \\lvert\\cos\\mu\\rvert\\le0.6'},
      {text:'Use millimeters for the geometry. The two bounds on the cosine give an interval for the squared diagonal.',
        math:'\\begin{aligned}8000&\\le d^2\\le32000\\\\ d^2&=12500-10000\\cos\\theta\\end{aligned}'},
      {text:'The upper bound never governs. The lower one requires cos θ ≤ 0.45. On the turn from 0° to 360° the resisting moment can be present from about 63.26° to 296.74° under this criterion.'},
      {text:'As a check, θ = 180° requires about 403 N while θ = 0° requires 826 N. Changing the loading schedule could help even with the same geometry.'}
    ]},
    {title:'Synthesize a pivot from three desired positions',steps:[
        {text:'Suppose a point B must pass through three noncollinear positions while attached to a constant-length rocker DB. The unknown fixed pivot D must be equidistant from those points. Subtract the first squared-distance equation from each of the other two. The quadratic terms in D cancel.',math:String.raw`2(B_i-B_1)\cdot D=|B_i|^2-|B_1|^2,\qquad i=2,3`},
        {text:'Solve the two linear equations, then use any position to recover c. Nearly collinear points can yield a faraway pivot and high sensitivity to manufacturing or measurement error.'},
        {text:'For three prescribed poses of a whole coupler, apply this construction to two distinct points fixed in the coupler. The resulting two dyads supply candidate ground pivots. A final motion analysis must still verify sequence, assembly branch and travel between the precision poses.'},
      ]},
  ],
  worked:[
    {title:'Locate two assemblies',prompt:'At one input position A = (20, 0) mm and D = (100, 0) mm. The coupler and output lengths are both 50 mm. Find the moving pin B and the acute transmission angle.',
      steps:[
        {text:'The circle centers are 80 mm apart. Equal radii place the common chord midway, at x = 60 mm.'},
        {text:'The offset perpendicular to AD is √(50² − 40²) = 30 mm. The assemblies are B = (60, +30) and (60, −30) mm.'},
        {text:'The interior angle at B has cosine (5000 − 6400)/5000 = −0.28, giving 106.26°. The acute transmission angle is 73.74°.'},
      ],check:'Both assemblies have the same force ratio at this pose. Their signed output moment directions for a given coupler sense can differ.'},
    {title:'Recover a rocker from position data',prompt:'A rocker tip must occupy (70, 30), (20, 80) and (−10, 70) mm. Find its fixed pivot.',
      steps:[
        {text:'The first and second points have midpoint (45, 55) mm. Their perpendicular bisector is y = x + 10.'},
        {text:'The second and third points have midpoint (5, 75) mm. Their perpendicular bisector has slope −3 and equation y = −3x + 90.'},
        {text:'Intersection gives D = (20, 30) mm. Distance from D to each point is 50 mm.'},
      ],check:'The third offset is (−30, 40) mm, giving an independent 3–4–5 check of the recovered radius.'},
    {
      title:"Design a rocker for unequal stroke times",
      prompt:"A planar four-bar has ground pivots O = (0, 0) and D = (90, 0) mm. A crank OA of length r drives a longer coupler AB of length l. The rocker DB should reverse at B = (120, 40) and B = (60, 40) mm. Use ideal pins and ignore interference. Determine r and l, check that a full turn connects both targets on a single branch, and find the ratio of the longer stroke time to the shorter at constant counterclockwise crank speed.",
      steps:[
        {text:"Both targets lie 50 mm from D. At a rocker reversal B pauses, so the moving pin A must move perpendicular to both OA and AB. These links must be collinear. The far target puts the two lengths in series and the near one folds them back.",math:"l+r=\\sqrt{120^2+40^2},\\qquad l-r=\\sqrt{60^2+40^2}\\quad(\\mathrm{mm})"},
        {text:"Half the sum and difference give l ≈ 99.30 mm and r ≈ 27.19 mm. Throughout a turn AD stays strictly between the difference and the sum of the two closing lengths. All distances below are in mm.",math:"49.30\\approx l-50 < 90-r\\approx62.81,\\qquad 90+r\\approx117.19 < l+50\\approx149.30"},
        {text:"Check the assembly branch as well. A lies on the ray OB toward B at the far target and opposite B at the near target. In both cases B lies to the left of directed line AD. The two circle intersections never merge, so following this branch reaches both targets."},
        {text:"The crank points along OB at the far reversal and 180° away from OB at the near reversal. The two strokes take about 195.26° and 164.74° of crank travel. Their time ratio is about 1.185.",math:"\\theta_f=\\tan^{-1}(40/120),\\qquad\\theta_n=180^\\circ+\\tan^{-1}(40/60)"},
      ],
      check:"Using the unrounded lengths, A is approximately (25.79, 8.60) mm at the far limit and (−22.62, −15.08) mm at the near limit. Subtracting from the respective B coordinates gives the same coupler length of about 99.30 mm in each pose.",
    },
  ],
  practice:[
    {kind:'number',label:'Maximum center distance',unit:'mm',value:145,abs:0.01,slips:[
        {value:75,feedback:'The difference gives the nearest position. The question asks for the farthest.'},
      ],prompt:'A four-bar input pivot and output pivot are 110 mm apart. The input crank is 35 mm long. What is the largest distance from the input crank pin to the output pivot over a full revolution of the crank considered alone?',hint:'Look for the pose placing both lengths along one straight line with the crank pointing away from the output pivot.',
      solution:[
        {text:'When the crank points away, the fixed pivot spacing and crank length add.'},
        {text:'The maximum separation is 110 + 35 = 145 mm.'},
      ],check:'This poses a closure requirement on the other two links before full rotation can be claimed.'},
    {kind:'choice',correct:0,options:[
        {text:'The last two links fall short at the farthest pose.',feedback:'They reach at most 145 mm while the farthest pose needs 150 mm.'},
        {text:'The short output alone blocks a complete turn.',feedback:'A short output alone does not rule out a full turn. The distance between the two pivots must lie within the range spanned by the moving links.'},
        {text:'The two branches require a jump during the turn.',feedback:'Two distinct regular assemblies can each vary continuously over a range of angles.'},
      ],prompt:'The lengths in mm of a planar four-bar are ground 100, input 50, coupler 70 and output 75. What prevents the proposed input from turning through every angle?',hint:'Compare the largest separation between the input pin and fixed output pivot with the sum of the remaining links.',
      solution:[
        {text:'The center distance spans 50 to 150 mm. The other two links cover 5 to 145 mm.'},
        {text:'An interval of inputs near the farthest pose fails the upper closure bound.'},
      ],check:'The near-distance inequality is satisfied and cannot explain this failure.'},
    {kind:'number',label:'Coupler force magnitude',unit:'N',value:600,abs:0.1,slips:[
        {value:300,feedback:'This uses the entire rocker length as a moment arm. The force is inclined.'},
      ],prompt:'A pin-ended massless coupler acts on an 80 mm rocker. The included angle between the links is 30°. Find the axial force magnitude needed to balance 24 N·m at the rocker pivot. Ignore bearing friction.',hint:'Resolve force perpendicular to the rocker or use its perpendicular moment arm.',
      solution:[
        {text:'The effective arm is 0.080 sin 30° = 0.040 m.'},
        {text:'Divide 24 N·m by 0.040 m to obtain 600 N.'},
      ],check:'At 90° the same rocker would require 300 N for the same moment.'},
    {kind:'number',label:'Rocker radius',unit:'mm',value:50,abs:0.02,slips:[
        {value:100,feedback:'This is the hypotenuse of the right triangle. It is a diameter of the desired circle.'},
      ],prompt:'Three desired tip positions in mm are (0, 0), (60, 0) and (0, 80). Find the radius of the fixed-pivot circle through them.',hint:'The perpendicular bisectors of the horizontal and vertical chords intersect at the circle center.',
      solution:[
        {text:'The bisectors give a center at (30, 40) mm.'},
        {text:'The radius to the origin is √(30² + 40²) = 50 mm.'},
      ],check:'Each of the other two points has the same distance to the recovered pivot.'},
  ],
  assignment:{title:'Choose a crank while preserving output leverage',brief:'A candidate four-bar has ground length 120 mm, coupler length 100 mm and rocker length 80 mm. Compare input crank lengths 30 and 40 mm. The output moment magnitude may reach 25 N·m at any pose. Use a quasi-static two-force coupler model. The brief calls for full input rotation and an acute transmission angle of at least 55° throughout.',
    deliverables:['Test full rotation for both inputs by checking both closure bounds.','Find both extreme interior angles, the worst acute angle and the maximum required axial coupler force for each candidate.','Derive the largest continuous crank length between 30 and 40 mm that meets the angle requirement. Explain the limits of the proposed selection.'],
    review:[
        {text:'The coupler and rocker cover distances from 20 to 180 mm. The two crank choices require 90 to 150 and 80 to 160 mm. Both close throughout without tangency.'},
        {text:'At 30 mm the interior angle runs from 58.75° to 112.41°. Its worst acute value is 58.75°, requiring at most about 365.5 N. At 40 mm the interior range is 51.32° to 125.10°. Its worst acute value is 51.32°, requiring about 400.3 N. Only the shorter listed crank passes.'},
        {text:'At the near pose d = 120 − a. Requiring μ ≥ 55° gives a ≤ 120 − √(16400 − 16000 cos 55°) = 35.013 mm. The far pose must also satisfy μ ≤ 125°. Since d = 120 + a there, the far bound is a ≤ √(16400 − 16000 cos 125°) − 120 ≈ 39.93 mm. The smaller near-pose limit governs.'},
        {text:'These are nominal geometric limits. A practical choice still needs tolerances, a check that the output stroke meets its purpose and a check for interference throughout the selected branch.'},
      ]},
  readings:[
    {title:'Carnegie Mellon, mechanisms, four-link mechanisms',url:'https://www.cs.cmu.edu/~rapidproto/mechanisms/chpt5.html',lookFor:'Trace how the fixed link and input choice affect full rotation.'},
    {title:'University of Illinois, four-bar linkages',url:'https://mechref.engr.illinois.edu/dyn/aml.html',lookFor:'Compare the angle ranges of the two assembly branches.'},
    {title:'Ohio University ME 301, kinematics and dynamics of machines',url:'https://people.ohio.edu/williams/html/PDF/NotesBook3011.pdf',lookFor:'Locate graphical and analytical ways to select a pivot for prescribed poses.'},
  ],
} satisfies Week
