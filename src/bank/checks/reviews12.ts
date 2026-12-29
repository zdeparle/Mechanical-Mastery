import {calc,fmt,one} from '../author'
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
} satisfies Checks
