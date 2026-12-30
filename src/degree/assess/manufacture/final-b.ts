import {discrete} from '../../discrete'
import type {Assessment} from '../../types'

export default {
  id:'final-b', title:'Manufacturing processes · Final B', minutes:160,
  description:'Challenge a process change using independent checks of geometry, material use, cycle time and acceptance evidence. Use the specified models only within their stated assumptions.',
  questions:[
    {week:'08',task:{
      kind:'number',
      prompt:'A pilot mold produces a 196.8 mm long panel from a 200 mm cavity between two reference faces. Assume shrinkage along this axis stays the same fraction of cavity length with the new tool. Find the cavity length needed for a finished 220 mm panel at the same conditioning state.',
      label:'New cavity length', unit:'mm', value:220/.984, abs:0.008,
      slips:[
        {value:223.2,feedback:'A fixed length correction ignores the different target length. Use the measured fractional shrinkage.'},
        {value:223.52,feedback:'Adding the shrinkage fraction of the finished length is a first-order approximation. The fraction is defined on cavity length.'},
      ],
      hint:'Keep the ratio of final length to cavity length constant.',
      solution:[
        {text:'The measured retained length fraction along this axis is 0.984.',math:String.raw`L_f/L_c=196.8/200=0.984`},
        {text:'Invert the measured relation at the new finished dimension.',math:String.raw`L_{c,2}=220/0.984=223.577\ \mathrm{mm}`},
      ],
      check:'Substitution gives 220 mm after shrinkage. A different material, thermal history or direction would need its own evidence.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'A powder compact densifies from 6.0 to 7.5 g/cm³ without losing mass. Shrinkage is isotropic. A feature aligned with one edge must be 60.0 mm after sintering. What green length is required under this model?',
      label:'Green length', unit:'mm', value:60*Math.cbrt(7.5/6), abs:0.008,
      slips:[
        {value:75,feedback:'That applies a volume ratio to one dimension. The three dimensions shrink together.'},
        {value:60*Math.cbrt(6/7.5),feedback:'Green density is lower. The initial length must exceed the final length under isotropic densification.'},
      ],
      hint:'Recover a volume ratio from equal masses, then take the scale factor appropriate to one length.',
      solution:[
        {text:'The green body volume exceeds its final volume because the mass is constant.',math:String.raw`V_g/V_f=\rho_f/\rho_g=7.5/6.0=1.25`},
        {text:'Mass conservation fixes a volume ratio. Isotropic shrinkage applies the same linear factor in three perpendicular directions. Multiply the three length factors to recover the volume factor before taking the cube root.',math:String.raw`\frac{V_g}{V_f}=\left(\frac{L_g}{L_f}\right)^3`},
        {text:'For isotropic scaling the volume ratio is the cube of the length ratio.',math:String.raw`L_g=60(1.25)^{1/3}=64.633\ \mathrm{mm}`},
      ],
      check:'The green length is about 7.72% larger than final length. The corresponding green volume is 25% larger.',
    }},
    {week:'01',task:{
      kind:'choice',
      prompt:'A machined cavity must be accessible to the proposed cutter. A drawing revision keeps the pocket opening unchanged but reduces an internal concave corner radius from 6 mm to 2 mm across the entire depth. The current route uses only an end mill of diameter 8 mm with its axis normal to the floor and simple planar contouring. What follows from geometry alone?',
      correct:2,
      options:[
        {text:'The unchanged opening lets the tool produce the revised corner.',feedback:'Access through the opening is only one condition. The offset contour must also fit the corner.'},
        {text:'Slowing the feed lets the same tool finish the revised corner.',feedback:'Changing speed does not reduce the swept radius of the cutter.'},
        {text:'The cutter radius exceeds the radius available in the corner.',feedback:'A cylindrical envelope of radius 4 mm cannot create the specified concave corner in the given orientation.'},
        {text:'Increasing the cleanup stock lets the tool reach the smaller radius.',feedback:'Stock adds material for machining. It leaves the tool envelope unchanged.'},
      ],
      hint:'Compare the required concave corner with the swept cutter envelope in a plane normal to the tool.',
      solution:[
        {text:'The current cutter radius is half the diameter.',math:String.raw`R_{\rm tool}=8/2=4\ \mathrm{mm}`},
        {text:'The original 6 mm corner admits this radius. The revised 2 mm corner is smaller than the available cutter radius.',math:String.raw`2<R_{\rm tool}<6`},
      ],
      check:'A smaller cutter could satisfy this geometric condition. Reach, stiffness and process time would need further review.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A simulated seam energy log shows 18 kJ of electrical energy delivered over the first 60 mm and 27 kJ over the next 90 mm. Net fractions reaching the joint are 0.70 and 0.80 respectively. Use the reported intervals only. Find the length-weighted mean net heat input in J/mm.',
      label:'Mean net heat', unit:'J/mm', value:228, abs:0.1,
      slips:[
        {value:300,feedback:'That is mean electrical energy per length before the two transfer factors.'},
        {value:225,feedback:'An unweighted average of segment heat per length gives the shorter and longer segments equal importance.'},
      ],
      hint:'Sum the net heat deposited in the two segments, then divide by total length.',
      solution:[
        {text:'Apply each segment’s transfer fraction to its own energy record.',math:String.raw`E=0.70(18)+0.80(27)=34.2\ \mathrm{kJ}`},
        {text:'Normalize by the 150 mm total length.',math:String.raw`H=34200/150=228\ \mathrm{J/mm}`},
      ],
      check:'The local values are 210 and 240 J/mm. The longer second segment carries more weight in the mean.',
    }},
    {week:'11',task:{
      kind:'choice',
      prompt:'In a planar locating model a rigid plate has three free motions, two translations and rotation. Two maintained frictionless point contacts are separated along the lower straight edge and have parallel upward normals. A third point contacts a vertical edge with a horizontal normal. Assume small motion and an external clamp maintaining all contacts. Which statement describes the ideal locating constraints?',
      correct:0,
      options:[
        {text:'The lower pair fixes height and rotation. The side point blocks lateral travel.',feedback:'Separated normal contacts give independent conditions on a rotating body.'},
        {text:'The lower normals are parallel. One lower point repeats the other’s constraint.',feedback:'A small rotation gives different normal motion at the two separated lower points.'},
        {text:'Each maintained contact restrains normal motion and tangential motion.',feedback:'The model prescribes one normal condition per maintained contact.'},
        {text:'The lower normals are vertical. Horizontal translation remains available.',feedback:'The third point provides a separate horizontal constraint.'},
      ],
      hint:'Write normal motion of a point on the lower edge as vertical translation plus rotation times horizontal distance.',
      solution:[
        {text:'Place the origin at the first lower contact. For separation a, the two constraints are independent if a is nonzero.',math:String.raw`v_y=0,\qquad v_y+a\omega=0\quad\Rightarrow\quad\omega=0`},
        {text:'Once rotation vanishes, the side constraint sets horizontal translation to zero.',math:String.raw`v_x-y_3\omega=0\quad\Rightarrow\quad v_x=0`},
      ],
      check:'Coincident lower contact points would lose the rotational constraint. This calculation assumes the clamp keeps both in contact.',
    }},
    {week:'02',task:{
      kind:'number',
      prompt:'Two virtual casting sections use the same mold constant and the same power-law exponent n, initially unknown, in the relation t = CMⁿ. Measured freezing times are 24 s and 81 s at respective cooling moduli 8 mm and 12 mm. Estimate n for this pair of conditions.',
      label:'Fitted exponent', unit:'', value:3, abs:0.002,
      slips:[
        {value:2,feedback:'The exponent is inferred from the supplied timing data. A square law would predict 54 s for the second condition.'},
        {value:3.375,feedback:'That is the time ratio. Compare its logarithm with the logarithm of the modulus ratio.'},
      ],
      hint:'Divide the measured times so the common coefficient cancels.',
      solution:[
        {text:'Taking the ratio cancels the mold constant.',math:String.raw`81/24=(12/8)^n=1.50^n`},
        {text:'Take logarithms to solve for the exponent.',math:String.raw`n=\ln(3.375)/\ln(1.50)=3`},
      ],
      check:'The exponent reproduces both observations. With only two points there is no independent test of this fitted power law.',
    }},
    {week:'12',task:{
      kind:'choice',
      prompt:'A production team calculates a large Cpk using the pooled within-group variation and the overall mean. A time plot of the group means shows a persistent shift after a fixture replacement, exceeding the established control rule. What should the team conclude about the pooled capability estimate?',
      correct:3,
      options:[
        {text:'Use the pooled spread within groups to predict performance after the change.',feedback:'A location shift can change future conformance even when each subgroup is internally tight.'},
        {text:'Use the high capability index as evidence of a stable measurement system.',feedback:'The part records alone do not isolate measurement variation from process changes.'},
        {text:'Exclude groups made on the new fixture and forecast with the old capability index.',feedback:'Future production uses the new configuration. The old regime may no longer apply.'},
        {text:'Investigate the fixture change before using a stable period to estimate capability.',feedback:'A single center and within-group spread can hide different process regimes.'},
      ],
      hint:'Ask whether the center used by the index describes future production after the intervention.',
      solution:[
        {text:'A within-group spread describes short-term dispersion. A persistent center shift changes the relation between that dispersion and either specification limit.'},
        {text:'Preserve the intervention record, investigate process and measurement changes and establish a representative stable baseline before using the index predictively.'},
      ],
      check:'Even a precise estimate of the pooled mean can fall between two distinct centers that never occur in operation.',
    }},
    {week:'03',task:{
      kind:'number',
      prompt:'A forming test on a compact cylindrical slug increases diameter uniformly from 20 to 25 mm at constant volume. Original height is 50 mm. Infer final height without assuming constant contact area. Ignore loss and barreling.',
      label:'Final height', unit:'mm', value:32, abs:0.01,
      slips:[
        {value:40,feedback:'The cross-sectional area changes with the square of diameter.'},
        {value:78.125,feedback:'The larger area must be accompanied by a smaller height at constant volume.'},
      ],
      hint:'Set the two cylindrical volumes equal before substituting the dimensions.',
      solution:[
        {text:'The ratio of final to initial cross-sectional area is fixed by diameter.',math:String.raw`A_f/A_i=(25/20)^2=1.5625`},
        {text:'Incompressibility makes height change by the reciprocal area ratio.',math:String.raw`h_f=50(20/25)^2=32\ \mathrm{mm}`},
      ],
      check:'The two products D²h both equal 20,000 mm³ before multiplication by π/4.',
    }},
    {week:'13',task:{
      kind:'number',
      prompt:'A forming station can start 84 pieces per hour. Exactly 90% advance to finishing. Every arriving piece needs one finishing visit, 20% of arrivals require a second visit, and one quarter of those second visits lead to a third and last visit. No pieces are lost in finishing. The finisher can perform 78 equal visits per hour. Assume steady fractional rates with enough space between stations. What is the maximum sustained output of good pieces per hour?',
      label:'Good part rate', unit:'parts/h', value:62.4, abs:0, context:'specified limit',
      limitFeedback:{
        below:"Both stations can support more good parts per hour. Compare the arrival limit from forming with finishing capacity after counting all repeat visits.",
        above:"Finishing would need more visits per hour than it can supply. Count the third visits only among pieces that already needed a second."
      },
      slips:[
        {value:75.6, feedback:'The forming station could feed this many good pieces per hour. Check whether the finisher can handle all repeat visits.'},
        {value:65, feedback:'This allows for second visits only. The third visits also use finishing time.'},
        {value:53.793103448275865, feedback:'A quarter of the pieces needing a second visit need a third. The quarter applies to a subset of the arrivals.'},
      ],
      hint:'Count required finishing visits for a group of one hundred arriving pieces. Compare both stations in units of good output per hour.',
      solution:[
        {text:'Out of 100 arrivals, 20 need a second visit and five of those need a third. Each good piece uses 1.25 visits on average.', math:'v=1+0.20+0.20(0.25)=1.25'},
        {text:'The forming station supplies at most 75.6 pieces per hour. The finishing constraint is tighter.', math:'\\dot N_{\\rm good}=\\min(84(0.90),78/1.25)=62.4\\ \\mathrm{parts/h}'},
      ],
      check:'At 62.4 pieces per hour the first, second and third visits consume 62.4, 12.48 and 3.12 slots per hour. Those add to 78.',
    }},
    {week:'14',task:{
      kind:'choice',
      prompt:'A hollow fixture route passed a pilot using one lot of favorable raw blanks, one operator and a new tool. A proposed release covers multiple suppliers, a full tool-change interval and two fixtures. The acceptance rule requires evidence across the proposed range. Which follow-up most directly addresses that rule?',
      correct:1,
      options:[
        {text:'Increase the consecutive pilot sample to reduce its standard error.',feedback:'More parts on that one setup do not sample the missing operating conditions.'},
        {text:'Test combinations of supplier, fixture and tool age and retain their labels.',feedback:'The trial population then covers the service range stated in the release claim.'},
        {text:'Pool measurements across suppliers, fixtures and tool ages without labels.',feedback:'The test would lose the ability to find condition-specific failures.'},
        {text:'Replace further observations with the nominal drawing dimensions.',feedback:'Drawing values are requirements against which the trial is checked. They are not trial outcomes.'},
      ],
      hint:'Compare the pilot population with the population covered by the release.',
      solution:[
        {text:'List the changed sources of variation and identify combinations that can influence the limiting dimensions or process route.'},
        {text:'Prespecify coverage, measurement methods and pass rules. Keep each observation traceable to its condition and report uncovered combinations.'},
      ],
      check:'Extra observations at the original setting improve local precision but do not demonstrate robustness to a new supplier or worn tool.',
    }},
    {week:'04',task:{
      kind:'number',
      prompt:'A virtual tool blanks a rectangular outline 60 by 40 mm and punches four circular holes of diameter 8 mm. In this model the holes shear simultaneously in one stage and the outer perimeter in a separate stage, with no overlap of loads. Sheet thickness is 1.5 mm and effective shear stress is 240 MPa. Find the larger stage force.',
      label:'Largest stage force', unit:'kN', value:72, abs:0.02,
      slips:[
        {value:(200+32*Math.PI)*1.5*.24,feedback:'The two stages do not overlap. Compare force peaks instead of summing them.'},
        {value:32*Math.PI*1.5*.24,feedback:'That captures all four holes. Compare their combined perimeter to the outer rectangle.'},
      ],
      hint:'Calculate both active shear perimeters and take the larger one.',
      solution:[
        {text:'The outer perimeter is 200 mm and the total hole perimeter is about 100.53 mm.',math:String.raw`P_1=2(60+40),\qquad P_2=4\pi(8)`},
        {text:'Peak stage force uses the greater perimeter under equal stress and thickness.',math:String.raw`F_{\max}=200(1.5)(240)=72000\ \mathrm N=72\ \mathrm{kN}`},
      ],
      check:'If the stages acted simultaneously, this simplified model would instead predict a peak just over 108 kN.',
    }},
    {week:'08',task:{
      kind:'choice',
      prompt:'A process report gives shrinkage along the melt flow direction as 2.0% of cavity length and across it as 0.5%. A square cavity has sides aligned with those directions. The target after conditioning is a square. Which conclusion follows for the tooling if shrinkage fractions stay fixed, with no warpage or change of flow direction?',
      correct:3,
      options:[
        {text:'A square cavity keeps the conditioned part square.',feedback:'The retained length fractions differ between the two orthogonal directions.'},
        {text:'A square cavity leaves the longer side along the flow.',feedback:'The larger contraction shortens the along-flow dimension more.'},
        {text:'One scale factor on both cavity sides gives the target square.',feedback:'Uniform scaling preserves the unequal ratio of the two finished dimensions.'},
        {text:'The cavity needs more length along flow than across it.',feedback:'The larger shrinkage requires the larger initial dimension at equal finished size.'},
      ],
      hint:'Write one retained-length fraction in each direction.',
      solution:[
        {text:'For the same cavity dimension A, the finished side lengths are unequal.',math:String.raw`L_\parallel=0.980A,\qquad L_\perp=0.995A`},
        {text:'For a trial square cavity 100 mm on a side, the final dimensions would be 98.0 and 99.5 mm. The along-flow side comes out shorter. Enlarging both sides by the same factor would leave their ratio unchanged.'},
        {text:'Invert each relation at a common target L.',math:String.raw`A_\parallel=L/0.980>L/0.995=A_\perp`},
      ],
      check:'Using the average shrinkage might reduce average size error while leaving a shape error.',
    }},
    {week:'05',task:{
      kind:'number',
      prompt:'A spindle drive draws 4.25 kW at constant cutting speed 150 m/min and 1.00 kW at the same speed without cutting. Model incremental transmission efficiency as 0.80. Neglect feed power and other load changes. Find the tangential cutting force magnitude.',
      label:'Cutting force', unit:'N', value:1040, abs:0.5,
      slips:[
        {value:1300,feedback:'That assigns all incremental electrical input to cutting at the tool. Include drive loss.'},
        {value:1360,feedback:'Remove the matched idle load before applying the incremental drive efficiency.'},
      ],
      hint:'Use the cutting speed in meters per second and the net power at the cutting edge.',
      solution:[
        {text:'At the stated incremental efficiency, cutting power is 80% of the rise above idle.',math:String.raw`P_c=0.80(4.25-1.00)=2.60\ \mathrm{kW}`},
        {text:'Divide by the edge speed, 150/60 = 2.5 m/s.',math:String.raw`F_c=2600/2.5=1040\ \mathrm N`},
      ],
      check:'Multiplying this force by speed returns the net tool power. The 0.65 kW incremental drive loss closes the input balance.',
    }},
    {week:'10',task:{
      kind:'number',
      prompt:'A pair of identical fasteners lies on a vertical line 100 mm apart. A steady downward 4.0 kN force acts on a rigid joining plate at a horizontal eccentricity of 75 mm from the group center. Assume direct shear is shared equally and the in-plane moment is resisted by equal and opposite horizontal fastener forces. Neglect preload friction and out-of-plane effects. Find the resultant in-plane force magnitude on either fastener.',
      label:'Force per fastener', unit:'kN', value:Math.sqrt(13), abs:0.003,
      slips:[
        {value:2,feedback:'That is each direct vertical share. The eccentricity also creates a couple.'},
        {value:5,feedback:'The horizontal couple component and direct vertical shear are perpendicular. Add their vectors.'},
      ],
      hint:'Separate the direct shear and the force couple required by moment equilibrium.',
      solution:[
        {text:'The two vertical shares are 2.0 kN each. The eccentric moment determines the horizontal pair.',math:String.raw`H(100)=4.0(75)\quad\Rightarrow\quad H=3.0\ \mathrm{kN}`},
        {text:'The resultant is the magnitude of two perpendicular components.',math:String.raw`R=\sqrt{2^2+3^2}=3.606\ \mathrm{kN}`},
      ],
      check:'The horizontal components cancel in the force sum. Their opposite directions supply the required 300 N·m couple.',
    }},
    {week:'06',task:{
      kind:'choice',
      prompt:'A cutter rotates at fixed rpm and traverses a workpiece at fixed table speed. Two equally spaced effective teeth are replaced with four equally spaced effective teeth of the same swept diameter. Assume all teeth cut and engagement width and depth stay fixed. Which statement follows?',
      correct:1,
      options:[
        {text:'Feed per tooth and ideal removal rate both halve.',feedback:'The same area advances at the same table speed, preserving volume per unit time.'},
        {text:'Feed per tooth halves and ideal removal rate stays fixed.',feedback:'Each revolution now divides the same advance among twice as many cutting edges.'},
        {text:'Feed per tooth stays fixed and removal rate doubles.',feedback:'That would require increasing the table speed with tooth count.'},
        {text:'Twice the tooth passage rate doubles the cutting speed.',feedback:'Circumferential speed depends on swept diameter and spindle rate. Tooth-passing frequency is a different quantity.'},
      ],
      hint:'Use table feed per revolution as the common quantity for the two tools.',
      solution:[
        {text:'The advance per revolution is fixed, so doubling effective teeth halves the advance per tooth.',math:String.raw`f_z=v_f/(nz)`},
        {text:'The geometric removal rate depends on the swept area and table speed.',math:String.raw`Q=a_p a_e v_f`},
      ],
      check:'The tooth-passing frequency doubles even though cutting speed and nominal removal rate stay fixed.',
    }},
    {week:'12',task:{
      kind:'number',unitWords:'v1',
      prompt:'A dimensional check has a historical mean of 12.000 mm and individual standard deviation of 0.018 mm. Use a fixed upper subgroup-mean limit of historical mean plus three standard errors for groups of nine independent measurements. A new subgroup mean is 12.023 mm. Find the signed amount by which this mean exceeds the upper limit. Report micrometers, positive above the limit.',
      label:'Signed excess', unit:'μm', value:5, abs:0.02,
      slips:[
        {value:-31,feedback:'That uses an individual standard deviation to set the group-mean limit. Account for subgroup size.'},
        {value:23,feedback:'This is the displacement from the historical center. Subtract the distance to the control limit.'},
      ],
      hint:'Calculate the fixed upper limit using a subgroup mean standard deviation before comparing the new result.',
      solution:[
        {text:'Each observation has a standard deviation of 18 μm. The average of nine independent observations has a smaller standard deviation. Apply the three-standard-error rule to that average, since the plotted statistic is a subgroup mean.',math:String.raw`s_{\bar x}=18/\sqrt9=6\ \mu\mathrm m,\qquad 3s_{\bar x}=18\ \mu\mathrm m`},
        {text:'A nine-piece mean has one third the individual standard deviation under independence.',math:String.raw`UCL=12.000+3(0.018/\sqrt9)=12.018\ \mathrm{mm}`},
        {text:'Subtract the upper limit from the new mean and change the length unit.',math:String.raw`12.023-12.018=0.005\ \mathrm{mm}=+5\ \mathrm{\mu m}`},
      ],
      check:'The control rule flags a change in the mean. Individual specification conformance would require separate limits and observations.',
    }},
    {week:'07',task:{
      kind:'choice',
      prompt:'A team fits a Taylor wear life relation to trials all ending at a specified flank-wear threshold. During a new test a required surface finish fails earlier, while measured flank wear remains below the threshold. Which interpretation is warranted?',
      correct:0,
      options:[
        {text:'Record the earlier finish failure as a limit on usable life.',feedback:'The wear law describes time to its fitted endpoint. The first quality failure may occur sooner.'},
        {text:'Use the longer wear prediction since the exponent is unchanged.',feedback:'Product acceptance still requires adequate finish on each part.'},
        {text:'Record the finish failure time as the flank-wear endpoint.',feedback:'The stated wear threshold had not been reached at that time.'},
        {text:'Conclude that a fresh edge will restore the specified finish.',feedback:'The observation does not isolate wear from vibration, runout or other contributors.'},
      ],
      hint:'Compare the event that ends a fitted wear trial with the event that ends usable production.',
      solution:[
        {text:'Under simultaneous requirements the usable count is limited by the first violated condition.',math:String.raw`T_{\rm usable}=\min(T_{\rm wear},T_{\rm finish},T_{\rm dimension},\ldots)`},
        {text:'If the run stops for finish, the wear record only shows that the wear endpoint had not yet been reached. Preserve that distinction in subsequent analysis.'},
      ],
      check:'Check independent finish measurements and process conditions before attributing the leading failure to a particular cause.',
    }},
    {week:'09',task:{
      kind:'number',
      prompt:'An additive build contains 48.12 mm of programmed height including supports. The layer increment is 0.20 mm and any partial last increment needs one complete layer cycle. Each layer adds 9.0 s overhead. The supplied total deposited volume is 27,000 mm³, processed at an effective 18 mm³/s during active deposition. Setup adds 6.0 min once. Assume no other time. Find total build time.',
      label:'Build time', unit:'min', value:67.15, abs:0.006,
      slips:[
        {value:67,feedback:'Using only 240 layer cycles omits the partial final layer.'},
        {value:61.15,feedback:'Include the once-only setup along with deposition and layer overhead.'},
      ],
      hint:'Round the physical layer count upward before multiplying by the repeated overhead.',
      solution:[
        {text:'The required height exceeds 240 complete layer increments.',math:String.raw`N=\lceil48.12/0.20\rceil=241,\qquad t_{\rm layer}=241(9)=2169\ \mathrm s`},
        {text:'The active volume takes 1500 s and setup takes 360 s.',math:String.raw`t=(2169+1500+360)/60=67.15\ \mathrm{min}`},
      ],
      check:'Layer overhead alone consumes more time than deposition. A volume-only comparison would miss that sensitivity.',
    }},
    {week:'11',task:discrete({
      kind:'number',
      prompt:'A fixture error study takes one reading at each of several independent seatings. Each reading has independent random error with standard deviation 12 μm and a calibration offset common to the full run with standard uncertainty 3 μm. Assume the two components are independent. What minimum whole number of seatings makes standard uncertainty of the mean at most 5 μm?',
      label:'Minimum seatings', unit:'', value:9, abs:0.01,
      slips:[
        {value:6,feedback:'The common offset persists in the mean. It uses part of the allowed uncertainty budget.'},
        {value:4,feedback:'The repeat standard uncertainty decreases with the square root of count. Solve the variance inequality.'},
      ],
      hint:'Separate terms that average down from terms shared by the whole run.',
      solution:[
        {text:'Only the independent seating variance divides by n.',math:String.raw`u_{\bar x}^2=12^2/n+3^2\le5^2`},
        {text:'The remaining repeat variance budget is 16 μm².',math:String.raw`n\ge144/(25-9)=9`},
      ],
      check:'Eight seats give a standard uncertainty of √27 μm, just over the limit. Nine attain exactly 5 μm.',
    },{count:['seating','seatings','reading','readings']})},
    {week:'14',task:{
      kind:'number',
      prompt:'A qualification lot uses a cast internal passage as a pilot for boring to a finished diameter between 42.00 and 42.04 mm. At least 0.50 mm radial stock must remain everywhere before boring. The raw hole can be as large as 40.70 mm. Model both circular axes as parallel with offset e. What is the largest allowable axis offset that guarantees cleanup for every permitted diameter combination?',
      label:'Maximum axis offset', unit:'mm', value:0.15, abs:0, context:'length limit',
      limitFeedback:{
        below:"There is room for a larger offset. Find the smallest radial stock with both axes centered and reserve the required cleanup before shifting the raw hole.",
        above:"The raw bore can extend too far toward the finished wall. Use the largest raw radius, the smallest finished radius and the full axis offset on the thin side."
      },
      slips:[
        {value:0.17,feedback:'For an internal bore the smallest finished diameter gives the least enlargement. Use the lower finished limit.'},
        {value:0.65,feedback:'That is the radial enlargement before reserving the required cleanup stock.'},
      ],
      hint:'Find the farthest point of the raw hole from the finish axis and compare it with the smallest final radius.',
      solution:[
        {text:'For an internal bore, the raw opening must stay entirely inside the finished opening. Along the line joining the two axes, the farthest raw edge is a radius plus the offset from the finish axis. That side has the least metal to remove.',math:String.raw`r_{\rm far}=D_{\rm raw}/2+e,\qquad a_{\min}=D_{\rm finish}/2-r_{\rm far}`},
        {text:'The most demanding combination has the largest raw hole and smallest finish bore.',math:String.raw`a_{\min}=42.00/2-(40.70/2+e)=0.65-e`},
        {text:'Keep at least 0.50 mm for cleanup everywhere.',math:String.raw`e_{\max}=0.65-0.50=0.15\ \mathrm{mm}`},
      ],
      check:'At the limiting offset the far side of the raw hole lies 20.50 mm from the finished axis, leaving 0.50 mm before the final radius.',
    }},
  ],
} satisfies Assessment
