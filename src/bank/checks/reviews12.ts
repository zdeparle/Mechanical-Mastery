import {calc,fmt,one,table} from '../author'
import type {Checks} from './attach'

export default {
  '12-01-apply':({b})=>{
    const slot=b?16.012:20.031,tongue=b?16.034:20.013,gap=slot-tongue
    return calc(
      'A finished slot measures '+slot+' mm across. The guide tongue measures '+tongue+' mm across in the same direction. Report their signed full-width clearance in micrometers, positive for a gap.',
      'μm',gap*1000,[
        [gap,'The subtraction gives millimeters. Each of them contains a thousand micrometers.','prefix'],
        [-gap*1000,'Start with the space available in the slot and subtract the tongue width. A wider tongue gives interference.','sign']],
      'Which part provides the opening?',
      'Subtract the two widths before converting units. A difference of 0.001 mm corresponds to 1 μm.',
      'Subtracting '+tongue+' mm from '+slot+' mm gives '+fmt(gap)+' mm. This is '+fmt(gap*1000)+' μm across the full width, indicating '+(gap>0?'clearance.':'interference.'),
      {label:'Full clearance',assumptions:'The parts are aligned and undeformed. Use the measured dimensions at a common temperature.'})
  },
  '12-01-mixed':({b})=>{
    const l=b?-12:12,h=b?-6:20,p=b?3:-5,q=b?10:2,low=l-q,high=h-p
    return one(
      'The basic width is missing from a drawing, but the slot and tongue share that same width before deviations. Slot deviations run from '+l+' to '+h+' μm. Tongue deviations run from '+p+' to '+q+' μm. What signed clearance range follows?',
      low+' to '+high+' μm',[
        ['No clearance limits until the basic width is restored.','The common basic width appears once in the slot and once in the tongue. It cancels in their difference.','reference'],
        [Math.min(l-p,h-q)+' to '+Math.max(l-p,h-q)+' μm','Using the two lower limits together misses the tightest combination. Pair the smallest slot with the largest tongue first.','extremes'],
        [-high+' to '+(-low)+' μm','The available space is the slot. Subtract the solid tongue from it so a wider tongue gives negative clearance.','sign']],
      'Add the same symbol B to every deviation to recover each possible width.',
      'Subtract tongue from slot at the tightest and loosest combinations. Look for the term that disappears in both calculations.',
      'The common basic width cancels. The smallest difference is '+l+' − ('+q+') = '+low+' μm. The largest is '+h+' − ('+p+') = '+high+' μm. Every allowed pair has '+(low>0?'clearance.':'interference.'),
      {assumptions:'Signed deviations from a common basic width. Treat all endpoint combinations as possible. Report full slot width minus full tongue width.'})
  },
  '12-02-debug':({b})=>{
    const high=b?.023:.036,low=b?.045:.019,width=high+low
    return calc(
      'A drawing allows a collar to be '+high+' mm above nominal or '+low+' mm below it, including all sizes between these limits. The inspection sheet asks for the full tolerance width in micrometers. What should be recorded?',
      'μm',width*1000,[
        [width,'This number spans the interval in millimeters. Convert the width to the smaller unit on the inspection sheet.','prefix'],
        [width*500,'Half of the interval measures the distance from its midpoint to either end. The sheet asks for the full span.','range']],
      'Measure both deviations relative to the same nominal value.',
      'Write the lower deviation as negative. Subtract it from the positive upper deviation, then convert the result to micrometers.',
      'The width is '+high+' − (−'+low+') = '+fmt(width)+' mm. Each millimeter spans 1000 μm, so the full interval is '+fmt(width*1000)+' μm.',
      {label:'Tolerance width',min:0,assumptions:'Treat each stated deviation as an allowed limit on the same linear dimension.'})
  },
  '12-02-mixed':({b})=>{
    const low=b?30:20,high=b?80:60,held=b?'Q':'P',good=b?'P':'Q',side=b?'lower':'upper'
    const rows=b?[['P',36,6],['Q',77,5]]:[['P',22,4],['Q',56,4]]
    return one(
      'Accept a gap only if its entire possible interval is within '+low+' to '+high+' μm, inclusive. Reject only if every possible value fails. Otherwise hold. Which report follows?',
      'Accept '+good+'. Its interval reaches the '+side+' limit. Hold '+held+'.',[
        ['Reject '+held+' as definitely too '+(b?'large':'small')+'. Accept '+good+'.','An interval partly outside the specification can still contain passing values. Check whether the whole interval misses.','certainty'],
        ['Accept both. '+held+' clears the '+side+' limit.','Passing one limit is insufficient. Check the opposite end of the interval as well.','constraint'],
        ['Hold both. '+good+' crosses the '+side+' limit.','Apply the stated error bound once in each direction. The endpoint on this side just reaches the limit.','boundary'],
        ['Hold both. Touching a limit is forbidden.','The drawing permits equality at either endpoint. An interval may touch a limit while staying entirely inside.','inequality'],
        ['Hold both. '+good+' crosses the '+(b?'upper':'lower')+' limit.','Check the end away from the touched limit. It lies inside the specified range.','bound']],
      'Write each possible interval as its reading minus and plus the bound.',
      'Containment permits acceptance. Partial overlap calls for a hold. Disjoint intervals establish rejection.',
      b?'P spans 30 to 42 μm. Its lower endpoint is permitted. Q spans 72 to 82 μm, straddling the upper limit of 80 μm. Accept P and hold Q.':'P spans 18 to 26 μm, straddling the lower limit of 20 μm. Q spans 52 to 60 μm and reaches the allowed upper endpoint. Hold P and accept Q.',
      {figure:table(['Gap','Reading (μm)','± bound (μm)'],rows,'Two corrected gap measurements with hard error bounds.'),assumptions:'Treat the stated error bounds as hard limits. Use the same decision rule for both readings.'})
  },
  '12-03-mixed':({b})=>one(
    'A printed valve body contains a bent passage that requires temporary support. No straight tool can reach the bend. '+(b?'Two flush ports are available and the shop has a qualified soluble support. Joining separate pieces is forbidden.':'No flush ports are allowed. The shop has a qualified joining method, and can remove support from exposed channels only.')+' Which plan satisfies those limits?',
    b?'Print in one piece with soluble support, flush through both ports and verify that the passage is clear.':'Print the channel open in two pieces, remove support, inspect and join the pieces.',
    [['Thicken the wall alongside the bend.','Changing the outside thickness creates no route from the support to an exit.','tool-access'],
     ['Keep the trapped support and reduce the layer height.','Finer layers do not provide the required removal operation.','process'],
     ['Increase the internal volume while keeping solid mechanical supports around the bend.','More space inside still leaves the removal route blocked. Check how material can leave the part.','tool-access'],
     ['Insert a short rigid cutter along the inlet to remove all material around the bend.','A shorter straight cutter cannot follow the curved passage. Confirm a continuous route for the tool or for the dissolved support.','reach']],
    'Trace a removal path all the way from the bend to the exterior.',
    b?'A straight cutter cannot turn the corner. Check whether a qualified removal medium can reach both ends.':'The shop can reach an open face before joining. Check which order preserves that access.',
    b?'The two ports permit circulation of the qualified removal medium. Soluble support can leave through the ports while the part remains one piece. Confirm removal before release.':'Opening the channel along the joining plane exposes the support before assembly. Remove it and inspect both surfaces before the qualified join closes the passage.',
    {assumptions:'Fictional process constraints. The finished channel must be clear. Both proposed build orientations need temporary support. Use only the removal or joining routes explicitly allowed.'}),
  '12-04-apply':({b})=>{
    const feature=b?'A press loads a plate through a pad of measured width 12 mm. The model uses a point load.':'A formed clip has a measured inside bend radius of 2 mm. The model uses a sharp inside corner.'
    const peaks=b?[61,80,104]:[42,64,80]
    const shift=(peaks[2]-peaks[1])/peaks[1]*100,other=(peaks[2]-peaks[1])/peaks[2]*100
    const revision=b?'Model the measured contact width.':'Model the measured bend radius.'
    return one(
      feature+' Three successively finer meshes agree on tip motion. Their peak stresses are '+peaks.join(', ')+' MPa. Which note correctly reports the increase from the middle to the fine mesh, relative to the middle mesh, and addresses the peak?',
      fmt(shift)+'% increase. '+revision+' Check local convergence again.',[
        [fmt(shift)+'% increase. Use the stable tip motion to validate the local peak.','The tip motion is a separate observable. Agreement there can coexist with an unresolved local stress.','validation'],
        [fmt(shift)+'% increase. Select the mesh that gives the preferred margin.','Choosing a result by its margin supplies no evidence of convergence. Set a criterion independently of the desired result.','selection'],
        [fmt(shift)+'% increase. Treat the finest value as a verified upper bound.','Three increasing values do not establish an upper bound. Local refinement may still drive the reported value higher.','convergence'],
        [fmt(other,3)+'% increase. '+revision+' Check local convergence again.','The revision addresses the physical idealization. Compute the increase relative to the middle reading, the starting value of that step.','percent']],
      'Find the change between the last two readings and divide by the earlier of those two.',
      'Identify the omitted physical detail at the peak. Select a revision that represents that detail, then checks the local result on finer meshes.',
      'The increase is '+(peaks[2]-peaks[1])+'/'+peaks[1]+' = '+fmt(shift)+'%. '+(b?'A point load can produce a mesh-dependent local stress. Represent the finite pad contact and check convergence of a defined local measure, including any edge effects.':'A sharp reentrant corner can produce a mesh-dependent peak. Introduce the measured bend radius and check the local stress under further refinement.'),
      {assumptions:'Linear elasticity throughout. The three meshes represent the same geometry and load. The objective is a physically meaningful local stress. Separate validation is still required.'})
  },
  '12-04-concept':({b})=>one(
    'A model matches the analytical solution for a uniform test strip. '+(b?'A separate fixture measures a new strip under the intended load and gives uncertainty bounds.':'A second computer reruns the same inputs. No physical strip has been tested.')+' Which statement describes the evidence?',
    b?'The reference checks the implementation. The fixture allows a physical comparison at the tested load.':'The reference checks the implementation. A physical comparison is still missing.',
    [['Agreement with the analytical solution proves the model describes every physical strip.','A correct implementation can still omit relevant physics. Its reference solution shares the same assumptions.','validation'],
     ['The measured dimensions must now have zero uncertainty.','Solving the equations correctly leaves the uncertainty of measured inputs unchanged.','uncertainty'],
     ['A second run of the same code can replace an independent measurement.','A repeated run checks numerical repeatability. A physical comparison requires an observation of the system.','repeatability']],
    'Identify where each set of numbers came from.',
    'A solution of the same equations checks the implementation. Look for a separate observation of the actual device.',
    b?'The analytical solution provides a verification case. The fixture provides independent measurements for validation over the tested conditions. Agreement elsewhere still needs evidence.':'Both results come from computations. They can check implementation and repeatability but give no independent observation of the physical response.'),
  '12-04-debug':({b})=>one(
    'For the same part and load, halving cell width twice gives displacements of '+(b?'1.20, 1.50 and 1.40':'1.20, 1.50 and 1.60')+' mm. What do these three solver outputs establish?',
    b?'The corrections change direction and shrink in magnitude by a factor of three.':'The corrections keep the same direction and shrink in magnitude by a factor of three.',
    [['The finest answer must match a physical gauge reading.','Reducing cell size only tests numerical sensitivity within the chosen equations. A physical comparison still needs a measurement.','validation'],
     ['The final numerical error is exactly zero.','A smaller nonzero correction does not prove that further refinement would make no change.','certainty'],
     [b?'Both corrections are positive.':'The second correction is negative.','Compute each fine result minus the next coarser one. Retain both signs.','convergence']],
    'Find the signed change from the first run to the second and from the second to the third.',
    'The first correction is +0.30 mm. Compare the next correction with this one before drawing conclusions about accuracy.',
    'The next correction is '+(b?'−0.10 mm, opposite in sign.':'+0.10 mm, in the same direction.')+' Its magnitude is one third of the first. Three values describe the observed trend without proving a limiting value or validation.'),
  '12-04-mixed':({b})=>{
    const left=b?240:120,right=b?160:280,moment=(left-right)*.25,side=moment>0?'left':'right'
    return one(
      'A geometrically symmetric frame has supports at equal distances from its center. Two downward loads act 0.25 m to either side of center, '+left+' N on the left and '+right+' N on the right. A mirror model enforces equal reactions. Which check can test how the real reactions differ?',
      'Keep the loads separate. Test whether the '+side+' reaction exceeds '+(left+right)/2+' N.',[
        ['Replace both loads by their average and retain mirror symmetry.','Averaging retains total force but erases the moment due to unequal loads. The model would still enforce equal sharing.','selection'],
        ['Compare only the sum of measured reactions with '+(left+right)+' N.','The reaction sum tests total vertical force. The same sum can describe many different left and right shares.','observable'],
        ['Refine the mesh while keeping the mirror condition.','A finer symmetric mesh still prohibits an asymmetric response. The model needs the actual load distribution.','verification']],
      'Take moments about the midpoint between the supports. What happens to this moment if the loads are averaged?',
      'The larger applied load requires a larger reaction on its side. Test a measured quantity that can change when the load share changes.',
      'The loads total '+(left+right)+' N but also produce '+Math.abs(moment)+' N·m '+(moment>0?'counterclockwise':'clockwise')+' about the center. Balancing that moment requires a larger '+side+' reaction. It must exceed '+(left+right)/2+' N, half the total. Compare that prediction with the individual support reading.',
      {assumptions:'Planar static frame with negligible self-weight. A pin and a roller on level ground provide two vertical reactions. Both loads lie between them. Ignore other loads.'})
  },
} satisfies Checks
