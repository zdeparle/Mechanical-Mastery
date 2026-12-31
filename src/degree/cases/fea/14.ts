import drawings from '../../figures/cases/fea/14'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Where is the hottest point on the sensing strip?',
  weeks:['01','04','10','11'],
  setup:'Sketch the expected slope of temperature at each end. Under what circumstances could the hottest point be missing from a list of nodal temperatures?',
  main:{
    brief:'A uniform strip of length 0.400 m generates 200 W per metre along its length. Its constant conductivity times area is 2.00 W·m/K. Hold the end x = 0 at 30.0 °C and insulate the other end. Assume steady one-dimensional conduction with no other heat paths. Use two equal linear finite elements and consistent heat generation. A reaction is positive for power supplied to the strip. Treat the data as exact.',
    tasks:[
      num('What temperature does the assembled system predict at the insulated end?','End temperature','°C',38,.001,'Each element shares its uniform generation equally between its endpoints. Keep the interior node contributions from both elements.',[
        t('The element conductance is 2/0.2 = 10 W/K. Source contributions are 20, 40 and 20 W. The final element has a 2 K rise.'),
        t('The first carries the two free-node loads toward the base, giving another 6 K. The end reaches 38 °C.')],
        'Insulation specifies a flux boundary. It does not fix a temperature.',[[36,'This is the middle temperature. The end node still receives a source contribution.']]),
      num('Find the signed thermal reaction at the fixed-temperature node using the full assembled row.','Base reaction','W',-80,.001,'Keep the source assigned to the constrained node.',[
        t('The row residual is 10(30 − 36) − 20 = −80 W.')],
        'All 80 W generated must leave through the base.',[[-60,'Element end flow alone omits the source associated with the base.'],[80,'Power leaves the strip at the fixed-temperature boundary.']]),
      num('At x = 0.100 m, find the exact continuum temperature minus the interpolated element temperature.','Difference','ΔK',.5,.0001,'Integrate the heat generated between x and the insulated end to obtain the local temperature gradient.',[
        t('The exact rise is 100(0.400x − x²/2) K with x in metres. At 0.100 m it is 3.5 K.'),
        t('The linear interpolation between 30 and 36 °C gives 33 °C, leaving 0.5 K difference.')],
        'A concave-down temperature curve lies above its chord.'),
      decide('An engineer cites exact global balance and exact nodal temperatures as proof that every calculated local heat flux is exact. How should you respond?',[
        ['Agree because the reaction fixes the flux everywhere.','Generation changes axial heat flow with position.'],['Reject it because the element gradients are piecewise constant.','The exact flow must change to remove heat produced inside the element.'],['Reject it because linear interpolation precludes exact nodal values.','This model does reproduce the nodal values.']],1,'Differentiate the two temperature fields within an element.',[
          t('Compare signed heat rates along +x. The first element gives −60 W throughout, while the continuum rises from −80 W at the base to −40 W at the middle. Dividing each rate by the same area gives the corresponding flux.')],
        'The first element gives the mean heat flow over that interval.')
    ],
    defend:'Derive the continuum field from conservation. Explain why the assembly can reproduce nodal temperatures without giving the correct gradient at either end of an element.',
    review:[
      t('Let K be conductivity times area and g the generation per unit length. The signed downstream heat flow F satisfies F′ = g and F(L) = 0. Thus F = g(x − L) and F = −KT′.'),
      t('Integration from the base gives the exact quadratic and, on each interval, a line segment with slope equal to the average exact gradient.',String.raw`T(x)=T_0+\frac{g}{K}(Lx-x^2/2)`),
      t('The consistent loads make those interval averages satisfy the nodal equations. For h = 0.20 m the maximum difference between the quadratic and each chord is gh²/(8K) = 0.5 K.')
    ]},
  transfer:{
    brief:'The distal end now rejects heat through a linear thermal connection of 5 W/K to a 30 °C reservoir. All other data stay fixed. The strip must stay at or below 34.3 °C everywhere. Keep the same mesh for comparison with an independent continuum calculation.',
    tasks:[
      num('Find the new distal temperature in the two-element model.','New end temperature','°C',34,.001,'Add the connection to the final equation and use temperature rise over 30 °C.',[
        t('With rises u and v at the middle and end, 20u − 10v = 40 and −10u + 15v = 20. Both rises are 4 K. Adding the 30 °C base temperature gives 34 °C at the end.')],
        'The end now loses 20 W to the reservoir.',[[38,'The new end no longer has zero outward heat flow.']]),
      num('Using the continuum balance, find the actual maximum temperature anywhere along the strip.','Maximum temperature','°C',34.5,.001,'The maximum is where axial heat flow crosses zero. Account for heat lost at both ends.',[
        t('With 20 W leaving at the far end, 60 W leaves at the base. Flow F = −60 + 200x vanishes at x = 0.300 m.'),
        t('Integrating (60 − 200x)/2 up to x = 0.300 m gives a 4.5 K rise. The peak is 34.5 °C.')],
        'Both ends of the second element are cooler than its true center.',[[34,'The mesh misses an interior maximum.']]),
      decide('What is the decision for the stated limit?',[
        ['Accept using the nodal maximum.','The required maximum is local.'],['Withhold any judgment even under this exact continuum model.','The exact bound can be evaluated here.'],['The strip fails the modeled limit even though all the nodes pass.','The interior extremum reaches 0.2 K above the criterion.']],2,'Compare the criterion with the spatial field the client specified.',[
          t('The model predicts a peak of 34.5 °C above a 34.3 °C limit.')],
        'The result is conditional on this one-dimensional model.')
    ],
    defend:'Give a numerical check that could expose this failure if a closed form were unavailable. Explain the limitation of refining only near the base.',
    review:[
      t('Place a node at 0.300 m, halve the mesh globally or compare with a quadratic approximation. Monitor the maximum and its location, including element interiors.'),
      t('Base refinement may improve a boundary gradient without capturing the distal extremum. Convergence checks must track the decision quantity.')
    ]},
  rubric:['Did I include the constrained-node source in the signed reaction?','Did I check the difference between nodal agreement and gradient accuracy?','Did I locate the new peak independently before judging the requirement?']
} satisfies StudyCase
