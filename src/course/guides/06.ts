import {decide as d,type Guides} from '../teaching'
export default [
{
 id:'06-01',objective:'Place a cut beside a wheel and report the shear on either side and the bending moment at the wheel.',
 encounter:'Imagine sawing through a track and holding the left piece in place. Your hand has to supply a force and a turning effect. Slide the cut a hair past the wheel. What changes in your hand?',
 prediction:d('As the wheel moves onto the piece you hold, which reading jumps?','Vertical shear','Bending moment','The wheel adds its entire load to the force balance at once. Its distance from the cut starts at zero.','Hold the cut almost against the wheel. How much leverage does the wheel have about that cut?'),
 investigate:'Set the carriage at 0.40 m and the weight to 100 N. Move the cut from 0.39 to 0.41 m. Read both traces at each stop. Set the cut exactly at 0.40 m to see which side the instrument reports.',
 explain:[
 'Imagine the hidden half of the track still attached. It must hold the visible piece in equilibrium. A vertical force across the cut is called shear. A couple across it is the bending moment.',
 'For the left piece, count upward external forces as positive. The left reaction contributes everywhere. Subtract the wheel load only after you pass it. The moment changes smoothly because the new load’s arm grows from zero.',
 'On a straight segment of the moment diagram the slope is the shear. A switch from positive shear to negative shear locates a local maximum. An applied couple would require a separate jump in the moment diagram.'
 ],
 reason:d('A cut lies exactly under an ideal point force. Which value needs a side specified?','Shear, because it has two one-sided limits','Moment, because the force occupies both sides','You can approach from either side and get the same moment. The shear differs by the load.','Move the load in or out of the vertical force balance while keeping its arm arbitrarily small.'),
 example:{
  brief:'A weightless 1 m bridge carries 120 N at 0.25 m from the pin. A roller supports the other end. Find the actions 0.60 m from the pin.',
  estimate:'The nearer support should carry most of the load. A cut to the right of the load has the lightly loaded roller on its far side, so expect modest shear.',
  model:'Balance the whole span first, then isolate the left piece. Take positive shear downward on its cut face and positive moment counterclockwise.',
  steps:['About A, the roller must balance 120 N × 0.25 m. Its arm is 1 m, giving 30 N. The pin supplies the remaining 90 N.','The left piece contains the wheel. V = 90 − 120 = −30 N. The internal force actually points up on this face.','About the cut, M = 90 × 0.60 − 120 × (0.60 − 0.25) = 12 N·m.'],
  result:'This section carries −30 N of shear and a positive 12 N·m bending moment.',
  check:'Use the shorter right piece. A 30 N reaction at an arm of 0.40 m gives the same 12 N·m. Shrink the arm to zero at the roller and the moment vanishes.'
 },
 finish:{prompt:'At another wheel the shear just to the left is +48 N. A 75 N downward force acts there. Give the shear immediately to the right in N.',unit:'N',answer:-27,tolerance:.02,hint:'A downward point load is a negative step in this shear diagram.',solution:'Subtract the whole load. +48 − 75 = −27 N. The slope of the moment diagram has reversed.'},
 setup:d('Beyond the only wheel, a cut sits a distance d left of the roller. Which moment calculation uses the fewest forces?','Use the right piece and multiply the roller reaction by d.','Multiply the wheel load by d.','The roller is the only force on that right piece. Its distance to the cut is d.','Sketch the short piece. Is the wheel even on it?'),
 reflect:'If the plotted moment jumps while shear stays smooth, what would you look for on the real track?',
 takeaway:'A point load changes the slope of the moment diagram by changing shear.',
 glossary:[['Shear force','The internal force tangent to a cut surface. On this track it balances vertical loads.'],['Bending moment','The internal couple needed to balance the turning effects on one side of a cut.'],['Point load','A force modeled at one position when the contact patch is small on the scale of the span.']]
},
{
 id:'06-02',objective:'Locate the neutral axis of a T and account for the distance of each part from that axis.',
 encounter:'A T rail has a wide cap above a narrow stem. Both pieces contain the same amount of steel. One is thin and high. The other runs almost the whole depth.',
 prediction:d('Where would you draw the line that separates shortening from stretching?','Closer to the cap than half the total depth','Exactly halfway between the top and bottom faces','The stem and cap have equal areas. Their centers sit 25 and 52.5 mm above the foot. Halfway between them is 38.75 mm, well above the half-depth of 27.5 mm.','Mark the center of each rectangle before you measure anything from the outer faces.'),
 investigate:'Leave the 4 mm stem 50 mm tall and the cap 5 mm thick. Sweep the cap width from 20 to 60 mm. At 40 mm, compare the areas. Use the centers at 25 and 52.5 mm above the foot to find each part’s contribution to I.',
 explain:['Measure every height from the same face. Treat each rectangle as a weight at its own center, with weight proportional to area. The balance point is the centroid. For this uniform beam in pure elastic bending it also locates the neutral axis.','For bending you need more than a balance point. A strip twice as far from the axis gives four times the contribution per unit area. Moving a rectangle’s reference axis by d adds its area times d² to its own centroidal second moment.','A different material in the cap changes the elastic force per unit strain. In a composite beam you need a stiffness-weighted balance.'],
 reason:d('Why can parts with equal areas and equal centroid offsets contribute different amounts to I?','The spread of area around each part’s own center still matters.','The part above the axis gets a negative offset contribution.','Each part brings its own centroidal moment. The offset term A d² is positive on both sides.','Check the exponent on d, then compare the two rectangular depths.'),
 example:{
  brief:'Bond a 30 × 4 mm cap to a 4 × 30 mm stem. The stem stops at the underside of the cap. Find the horizontal centroidal I in mm⁴.',
  estimate:'Both rectangles have 120 mm² of area. The centroid should be above 17 mm, halfway between the outer faces, and below the cap at 30 mm.',
  model:'Use two nonoverlapping rectangles of the same steel. Measure upward from the foot of the stem.',
  steps:['The centers sit at 15 and 32 mm. Their equal areas put the combined centroid at (15 + 32)/2 = 23.5 mm.','Each center is 8.5 mm from the combined axis. Each offset term is 120 × 8.5² = 8,670 mm⁴.','About their own axes, the stem gives 4 × 30³/12 = 9,000 mm⁴ and the cap gives 30 × 4³/12 = 160 mm⁴.'],
  result:'The total is 9,000 + 160 + 2 × 8,670 = 26,500 mm⁴. The tall stem contributes more, even though the offsets are equal.',
  check:'The first moments about the chosen line are +1,020 and −1,020 mm³. They cancel. Omitting the offsets would discard more than half the answer.'
 },
 finish:{prompt:'A bonded 60 mm² patch has a centroidal I of 80 mm⁴. Its center is 5 mm below the beam’s axis. What does the patch contribute about the beam axis?',unit:'mm⁴',answer:1580,tolerance:.5,hint:'Include the local term as well as the squared offset.',solution:'80 + 60 × (−5)² = 1,580 mm⁴. The side of the axis does not change the squared term.'},
 setup:d('You double only the width of a cap. Which quantity has to be found again before using the parallel-axis theorem?','The centroid of the whole section','The vertical center of the cap alone','The cap keeps its own vertical center. Doubling its area moves the combined axis upward, so both offsets change.','Which value weights the cap’s center in the average?'),
 reflect:'Which line would you use as the datum on a shop drawing, and how would you check that you never changed it?',
 takeaway:'Balance the first moments to find the axis. Add the second moments to measure the spread.',
 glossary:[['Centroid','The area-weighted mean position of a section.'],['Second moment of area','The sum of each area element times the square of its distance to a chosen axis. Its dimensions are length to the fourth power.'],['Parallel-axis theorem','Moving from a centroidal axis to a parallel axis a distance d away adds A d² to the second moment of area.']]
},
{
 id:'06-03',objective:'Choose the stiffer orientation for a specified bending load and distinguish sag, stress and support reactions.',
 encounter:'A level camera crosses a steel bar. In the footage, a nearby roof climbs past a fixed guide. The director allows half a millimeter of camera drop. You have the same bar and the same shot to make.',
 prediction:d('Where along the 1 m span would you look for the largest camera drop?','Halfway between the two supports','Right over a support','The supports prevent vertical displacement at their seats. The central load has the largest distance product a(L − a).','At a support, where can the vertical load go without bending a long length of bar?'),
 investigate:'Set the final camera position to 0.50 m. Record the sag and peak stress with the rail flat. Select “On edge” and compare both readings. The model assumes the bar is unloaded for the turn and the lens height is reset before the next take.',
 explain:['The bar keeps the same steel and the same area. Turn it on edge and the outer fibers move four times farther from the neutral axis, the line where bending stress changes sign.','For a given curvature, a distant fiber stretches more. Its force also has a longer lever arm. That is why the second moment of area counts distance twice. For a rectangle, I = bh³/12.','The height quadruples but the width falls to a quarter. The product changes by 4³/4 = 16. The support forces still balance the same load at the same point. A square tube would present the same section after a quarter turn.'],
 reason:d('If stiffness grows sixteenfold, why does peak bending stress fall by only a factor of four?','The outer fiber is also four times farther from the axis.','Each support now takes a quarter of its old force.','In Mc/I the numerator grows by four while I grows by sixteen. In the deflection equation only I changes.','Check the force balance, then compare the distances to the outer face.'),
 example:{
  brief:'A 100 N camera stands at the center of a 1,000 mm simply supported steel rail. Test both orientations of a solid 40 × 10 mm section against 0.50 mm of sag.',
  estimate:'A meter of rail only 10 mm high is slender. Before calculating, expect turning it on edge to bring a millimeter-scale error well below 1 mm.',
  model:'Treat the two wheels as one static load. Use E = 200,000 N/mm². Ignore rail weight, twist, shear flexibility and motion during exposure. The pin and roller permit end rotation.',
  steps:['Symmetry gives 50 N at each end. At center, M = 50 N × 500 mm = 25,000 N·mm, or 25 N·m.','Flat, I = 40 × 10³/12 = 3,333⅓ mm⁴. With P in newtons and L in millimeters, PL³/(48EI) gives 3.125 mm. The outer stress is 25,000 × 5 / I = 37.5 MPa.','On edge, I = 10 × 40³/12 = 53,333⅓ mm⁴. Sag is 3.125/16 = 0.1953125 mm. The outside face is now at 20 mm, giving 9.375 MPa.'],
  result:'Set the rail on its narrow face. The lab reads 0.195 mm of sag. The camera gauge rounds the same result to 0.20 mm. Each support still carries 50 N.',
  check:'In both formulas a zero load gives zero response. A 90° turn of a square would give a stiffness ratio of one. Neither check says whether the steel would yield under a much heavier rig.'
 },
 finish:{prompt:'The same rail on edge takes a 64 N lens package at center. Under 100 N it dropped 0.1953125 mm. Predict the new drop in mm in the elastic range.',unit:'mm',answer:.125,tolerance:.0005,hint:'Only the load in the numerator has changed.',solution:'At fixed span, section and modulus the drop scales with load. Multiply 0.1953125 by 64/100 to get 0.125 mm.'},
 setup:d('A new bracket keeps the area fixed while the rectangular height is adjustable. Which expression makes the useful change visible?','Substitute b = A/h to obtain I = Ah²/12.','Hold b fixed and infer that I grows with h³.','The area restriction makes width a dependent dimension. Doubling the height at fixed area quadruples I.','Would keeping b fixed still use the same amount of steel?'),
 reflect:'What must be re-zeroed after the rail is turned so that the two shots measure the same thing?',
 takeaway:'At fixed area, giving a solid rectangle more depth in the bending direction raises stiffness with the square of that depth.',
 glossary:[['Neutral axis','The line of zero longitudinal bending strain in the section.'],['Flexural rigidity','The product EI of elastic modulus and second moment of area about the bending axis.'],['Sag','The downward displacement relative to an unloaded reference.'],['Extreme fiber','Material farthest from the neutral axis on the side being checked.']]
},
{
 id:'06-04',objective:'Find the first elastic buckling load and identify the unbraced direction that governs it.',
 encounter:'Stand the camera rail upright as a mast. A head pushes straight down on it. The old cure for sag seems obvious until you look down from above and notice a second direction in which it can bow.',
 prediction:d('With no lateral braces, does a 90° turn of the rectangular mast raise its first buckling load?','No. The weak plane rotates with it.','Yes. It gets the same stiffness gain as the camera track.','The mast is free to bend about either principal axis. The smaller moment of area still governs.','Look for a lateral constraint that would keep the mast from bowing the other way.'),
 investigate:'Keep 400 mm² of area and a 2 m length. Change the depth from 10 through 20 to 40 mm. Check the lowest critical load. Then switch from two pins to a fixed base and free top.',
 explain:['A long column can lose its straight equilibrium even while the direct compressive stress is modest. A slight sideways deflection gives the load a lever arm. The resulting moment increases that deflection.','Euler’s ideal load scales with the smallest available EI and falls with the square of effective length. The effective length KL describes the end restraints. Two pins give K = 1. A fixed base and free top give K = 2.','The visible bow shows a possible shape. The ideal onset calculation gives no finite post-buckling displacement. Real crookedness, joint play and yielding require additional checks.'],
 reason:d('Why does the square outperform either extreme rectangle at fixed area here?','It raises the smaller of the two principal second moments.','It weighs less per meter.','Every candidate has 400 mm². At equal dimensions neither axis can become stronger at the expense of a weaker one.','Exchange width and height. Which of the two values controls a free choice of direction?'),
 example:{
  brief:'Compare a 10 × 40 mm mast and a 20 × 20 mm mast, both 2 m long, pinned at both ends. Take E = 200 GPa. The centered compressive force is 3 kN.',
  estimate:'The two rectangles use the same area. The square doubles the smaller dimension. At fixed area, expect the weak-axis value of I to grow fourfold.',
  model:'Use a slender, perfectly straight uniform column with both planes unbraced. Take E = 200,000 N/mm² and KL = 2,000 mm.',
  steps:['For the rectangle, the smaller inertia is 40 × 10³/12 = 3,333⅓ mm⁴. The other value is sixteen times larger and does not govern.','For the square either axis gives 20⁴/12 = 13,333⅓ mm⁴.','Insert each I in π² EI/(KL)². The first loads are about 1.645 kN and 6.580 kN.'],
  result:'The 3 kN load exceeds the rectangular column’s ideal onset. It lies below the square’s ideal onset. This comparison alone cannot qualify a real mast.',
  check:'Doubling the length would divide both results by four. Rotating either mast swaps or preserves the two inertia values, so the smaller one stays the same.'
 },
 finish:{prompt:'Keep the square and its 2 m physical length. Change the two pins to a fixed base and free top. Starting from 6.580 kN, give the new critical load in kN.',unit:'kN',answer:1.645,tolerance:.002,hint:'K goes from 1 to 2 and appears inside a square.',solution:'The effective length doubles. Divide 6.580 by 4 to obtain 1.645 kN.'},
 setup:d('A brace halves the effective length in only one plane. How should you choose the first load now?','Calculate π² EI/(KL)² in both planes and keep the lower load.','Use the smaller I with the shorter length automatically.','The critical values must use the actual inertia and restraint in the same plane.','Does the brace constrain motion perpendicular to its own line of action?'),
 reflect:'Which physical detail at the camera end would you inspect before choosing K?',
 takeaway:'A stability check must consider every direction still free to move.',
 glossary:[['Buckling','Loss of stability of a compressed equilibrium shape.'],['Effective length','The length of a pin-ended column with the same ideal critical load, written KL.'],['Mode shape','A pattern of motion or deformation with an arbitrary amplitude in a linear eigenvalue problem.']]
}
] satisfies Guides
