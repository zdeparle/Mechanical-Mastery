import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'Take Q positive and z positive. Which change would spoil the symmetry argument for a purely axial field?',
      options: [
        {text: 'Double the radius while keeping the charge uniform', feedback: 'Every element would still have a matching partner across the axis.'},
        {text: 'Move all the charge to one semicircle and distribute it evenly there', feedback: 'Perpendicular components toward the empty side can now add instead of canceling.'},
        {text: 'Reverse the sign of every charge element', feedback: 'That would reverse the field without changing which components cancel.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'What happens to the axial component if the observation point moves from z to −z?',
      options: [
        {text: 'It remains unchanged because all distances are unchanged', feedback: 'Distances fix the elemental magnitudes. Their axial projections also depend on direction.'},
        {text: 'It becomes zero because the ring is symmetric', feedback: 'Opposite points cancel the transverse components. Off the center plane, their axial projections reinforce.'},
        {text: 'It reverses sign at equal magnitude', feedback: 'The projection numerator changes sign and the common distance stays fixed.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'At electrostatic equilibrium, where should you place a closed surface that encloses the cavity and has zero field everywhere on the surface?',
      options: [
        {text: 'Entirely within the metal surrounding the cavity', feedback: 'The conductor’s interior field vanishes there. The surface includes the cavity charge and the inner wall.'},
        {text: 'Inside the cavity around the separate charge', feedback: 'This encloses a nonzero charge, so its flux cannot vanish.'},
        {text: 'Just outside the conductor', feedback: 'That encloses the combined nonzero charge of the metal and the separate source.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Remove the cavity charge again without electrical contact. What condition governs the new outer total?',
      options: [
        {text: 'The outer surface retains its charge from the occupied state', feedback: 'Charge can redistribute between conductor surfaces as the internal source moves away.'},
        {text: 'The empty cavity wall has zero net charge, so the outer total returns to −2 nC', feedback: 'A surface in the metal now encloses just the inner wall. Its flux remains zero.'},
        {text: 'The conductor must lose 7 nC as the source leaves', feedback: 'No charge passed through contact with the conductor. The separate charge leaves with its own charge.'},
      ],
      correct: 1,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'At any point on x = 0, which feature makes the two point-charge potentials easiest to compare?',
      options: [
        {text: 'Their field vectors are parallel everywhere on the plane', feedback: 'Only at the midpoint are the two field vectors parallel. Off-axis they have opposite transverse components.'},
        {text: 'The total charge enclosed by the plane vanishes', feedback: 'An open plane is not a closed Gaussian surface, and enclosed charge alone would not determine potential.'},
        {text: 'The two source distances are equal', feedback: 'Each potential is a signed scalar proportional to its charge and inversely proportional to the same distance.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'What can you infer about a small positive test charge moved entirely within that plane?',
      options: [
        {text: 'The charge experiences no electric force', feedback: 'Equal potential along the plane leaves open the possibility of a field normal to it.'},
        {text: 'The electric field does zero work along the path', feedback: 'Both endpoints have the same potential, even if a force acts across the plane.'},
        {text: 'The field must point along the chosen path', feedback: 'Any nonzero tangential field would cause a potential change along the plane.'},
      ],
      correct: 1,
    },
  },
  {
    week: '04', example: 2, after: 2,
    start: {
      prompt: 'What distinguishes the isolated experiment from the one connected to a supply?',
      options: [
        {text: 'The isolated plates cannot exchange free charge through an external circuit', feedback: 'Their free charge stays fixed as the dielectric changes the relation between voltage and charge.'},
        {text: 'The dielectric changes the plate separation only in the isolated case', feedback: 'The gap geometry is fixed in both experiments.'},
        {text: 'The isolated pair stays at 6 V because it has no current path', feedback: 'Without a source the voltage can change as capacitance changes at fixed free charge.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'For the connected experiment, why needn’t all the work supplied by the 6 V source appear as extra field energy?',
      options: [
        {text: 'The supply voltage must drop as capacitance rises', feedback: 'The stated ideal supply keeps the voltage fixed.'},
        {text: 'A linear dielectric must dissipate half the supplied energy as heat', feedback: 'Linearity alone imposes no such loss. Even an ideal lossless insertion can transfer mechanical energy.'},
        {text: 'The electric force can do mechanical work as material enters the gap', feedback: 'Source work is VΔQ while field energy changes by VΔQ/2 at fixed V. The difference can enter a mechanical energy balance.'},
      ],
      correct: 2,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'With steady longitudinal current and no side branches, which quantity is the same through every cross-section?',
      options: [
        {text: 'The current density', feedback: 'The same charge per second spreads across larger areas as width grows.'},
        {text: 'The current', feedback: 'A sustained difference between sections would accumulate charge between them.'},
        {text: 'The voltage drop per unit length', feedback: 'The narrower region has larger current density and needs a larger electric field at fixed resistivity.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For equal short lengths near opposite ends, where is the Joule heating per unit length greater?',
      options: [
        {text: 'At the narrow end, by a factor approaching two', feedback: 'The local resistance per length there is twice as large, with the same current through both slices.'},
        {text: 'At the wide end, by a factor approaching two', feedback: 'The wider slice has more conducting paths and lower resistance per length.'},
        {text: 'At the narrow end, by a factor approaching four', feedback: 'The volumetric heating scales with current density squared. Heating per length also accounts for the smaller cross-section.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 1, after: 1,
    start: {
      prompt: 'Could the unknown node settle above 6 V with only these resistors and the three stated node voltages?',
      options: [
        {text: 'Yes, the 6 V and 1 V nodes could add to 7 V', feedback: 'These source potentials feed separate branches. They are not connected end to end.'},
        {text: 'Yes, if the resistance to ground is large enough', feedback: 'Even removing that path leaves the other two currents outward for a trial above 6 V.'},
        {text: 'No, all branch currents would then leave the node', feedback: 'Without another branch supplying current, that would violate charge balance.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Try v = 3 V in the outward-current equation. What does the sign of the sum tell you?',
      options: [
        {text: 'It is negative, so the balanced voltage must be higher', feedback: 'The sum is −1/3 mA and grows as v increases. Raising v brings it toward zero.'},
        {text: 'It is negative, so the balanced voltage must be lower', feedback: 'Lowering v would make every outward current more negative.'},
        {text: 'It vanishes because 3 V is halfway from ground to 6 V', feedback: 'The conductances are unequal and a third branch connects to 1 V.'},
      ],
      correct: 0,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'The angle is quoted to the coil normal. At what orientation would the torque magnitude be greatest for the same field and current?',
      options: [
        {text: 'The normal perpendicular to the field', feedback: 'The magnetic moment points along that normal. Its perpendicular component gives the turning effect.'},
        {text: 'The normal at 45° to the field', feedback: 'The parallel part of the moment contributes no torque. At 45° only about 71% of the moment acts perpendicular to the field.'},
        {text: 'The coil plane perpendicular to the field', feedback: 'This makes the normal parallel or antiparallel to the field, eliminating the torque.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Reverse the current without rotating the coil. What changes?',
      options: [
        {text: 'The moment and field reverse together', feedback: 'The applied uniform field is independent of the coil current in the model.'},
        {text: 'The torque magnitude doubles', feedback: 'The magnetic moment magnitude and included-angle sine stay the same.'},
        {text: 'The torque vector reverses at the same magnitude', feedback: 'Current reversal reverses the magnetic moment. Its cross product with the fixed field reverses too.'},
      ],
      correct: 2,
    },
  },
  {
    week: '08', example: 3, after: 1,
    start: {
      prompt: 'Place the +z current at negative x and the −z current at positive x. From the left lead alone, which way does the magnetic field point at the midpoint?',
      options: [
        {text: 'Along +x', feedback: 'That points radially outward. The field circles the lead.'},
        {text: 'Along −y', feedback: 'That sense would follow from reversing the left current or moving to its other side.'},
        {text: 'Along +y', feedback: 'The displacement from the left lead points along +x. The circulation direction follows +z crossed with +x.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Double the spacing while keeping the currents and evaluating at the new midpoint. What happens to the combined field?',
      options: [
        {text: 'It falls to one quarter', feedback: 'An inverse-square law would give this factor. A long straight lead has inverse-distance dependence.'},
        {text: 'It halves', feedback: 'Each lead is twice as far away and their fields still point the same way there.'},
        {text: 'It stays the same because the two currents have opposite signs', feedback: 'They still reinforce at the midpoint, but both contributions are smaller.'},
      ],
      correct: 1,
    },
  },
  {
    week: '09', example: 2, after: 2,
    start: {
      prompt: 'If the return path were open while the bar kept moving, which effect could still occur?',
      options: [
        {text: 'Steady current through the return resistor', feedback: 'An open path prevents sustained circuit current.'},
        {text: 'Charge separation along the moving bar', feedback: 'Magnetic deflection can build a compensating electric field even with no closed return path.'},
        {text: 'The same steady magnetic drag as with the resistor connected', feedback: 'The modeled drag on the bar requires a conduction current.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which independent energy check applies to the closed circuit at constant speed?',
      options: [
        {text: 'Compare the mechanical input with I²R in the resistor', feedback: 'With neither acceleration nor inductive storage nor other losses, the driving power supplies the resistive heating.'},
        {text: 'Compare the mechanical input with IR', feedback: 'That product has units of volts. Multiplication by current gives watts.'},
        {text: 'Compare the magnetic drag force with I²R', feedback: 'Force and power have different units. The bar speed converts between them.'},
      ],
      correct: 0,
    },
  },
  {
    week: '10', example: 3, after: 1,
    start: {
      prompt: 'Why would adding 8 Ω and 17 Ω as positive contributions to the impedance magnitude give the wrong current?',
      options: [
        {text: 'Inductive and capacitive voltage drops have opposite quadrature signs', feedback: 'The same current flows through both. Their reactive voltage components point in opposite directions.'},
        {text: 'Only the larger reactance contributes in series', feedback: 'Both carry the same current and both affect the voltage sum.'},
        {text: 'The two reactive drops are in phase with the resistor drop', feedback: 'Each ideal reactive drop is a quarter cycle away from the resistive one.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'A meter multiplies 6 V RMS by 0.4 A RMS and displays 2.4. How should you interpret that number?',
      options: [
        {text: '2.4 W of average resistor heating', feedback: 'The phase difference means only a fraction of the product represents average power.'},
        {text: '2.4 VA of apparent power', feedback: 'Average real power also requires the cosine of the phase angle.'},
        {text: '2.4 W of average energy storage', feedback: 'Ideal reactances return stored energy over a cycle. Their net average power is zero.'},
      ],
      correct: 1,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'Why can a magnetic field circulate around a contour inside the vacuum gap?',
      options: [
        {text: 'A conduction current crosses the vacuum between the plates', feedback: 'The model needs no carriers traversing the gap.'},
        {text: 'The mere presence of stored charge supplies steady circulation', feedback: 'Static charge alone produces no changing electric flux.'},
        {text: 'The electric flux through the contour changes while the plates charge', feedback: 'The displacement current enters the circulation law even when no conduction current crosses that disk.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'For concentric contours still inside the plate radius, how should the field magnitude vary with radius r?',
      options: [
        {text: 'Proportionally to r', feedback: 'The enclosed displacement current grows as r². Dividing by the circumference leaves one power of r.'},
        {text: 'Proportionally to 1/r', feedback: 'That would follow from enclosing the same current at all radii. Here the enclosed area changes.'},
        {text: 'Proportionally to r²', feedback: 'That describes enclosed current. Circulation is field times circumference, which also grows with r.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 1, after: 2,
    start: {
      prompt: 'With the incidence fixed, how does raising the external index toward 1.50 affect the critical angle inside the prism?',
      options: [
        {text: 'It lowers the critical angle', feedback: 'The external-to-internal index ratio increases, making the inverse sine larger.'},
        {text: 'It raises the critical angle', feedback: 'The limiting refracted ray runs along the boundary, so the incident sine at that limit equals the increasing index ratio.'},
        {text: 'It leaves the critical angle unchanged', feedback: 'The incoming medium is the same, but the allowed transmitted directions depend on the outer medium too.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'For the liquid case, on which side of 45° should the transmitted angle lie when measured from the normal?',
      options: [
        {text: 'Below 45°', feedback: 'That would describe entering a higher-index medium from a lower one.'},
        {text: 'Exactly 45°', feedback: 'Matching the angle would require matching indices at this nonzero incidence.'},
        {text: 'Above 45° but below 90°', feedback: 'The liquid index is lower than the prism index, so the ray bends away from the normal and still propagates.'},
      ],
      correct: 2,
    },
  },
  {
    week: '13', example: 1, after: 1,
    start: {
      prompt: 'When the first ideal polarizer receives unpolarized light, why is there no single incident angle to put into a cosine-squared law?',
      options: [
        {text: 'The incoming polarization has no preferred transverse direction', feedback: 'Averaging squared projections onto the first axis gives the appropriate transmitted fraction.'},
        {text: 'The first polarizer passes every transverse direction equally', feedback: 'It selects one axis. The mixture of incident directions is what calls for averaging.'},
        {text: 'The averaging must use the signed field projection', feedback: 'Opposite field signs can cancel in a field average but still transmit positive intensity.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Suppose the middle polarizer were removed. What would happen downstream of the last polarizer?',
      options: [
        {text: 'The intensity would rise because there is one less loss', feedback: 'The remaining two axes are crossed. Removing the middle projection removes the component along the final axis.'},
        {text: 'The intensity would stay fixed because the outer axes did not change', feedback: 'The light reaching the last polarizer would now be polarized along the first axis.'},
        {text: 'The ideal transmitted intensity would fall to zero', feedback: 'A field polarized at 0° has zero projection onto 90°.'},
      ],
      correct: 2,
    },
  },
  {
    week: '14', example: 3, after: 1,
    start: {
      prompt: 'Why does the decoder need a direction indication as well as a count of transitions?',
      options: [
        {text: 'Only the A-channel period depends on direction', feedback: 'The distance per cycle is fixed by the scale. Direction changes the order of channel states.'},
        {text: 'Opposite motions can generate the same number of edges', feedback: 'The order of transitions distinguishes increments from decrements for displacement.'},
        {text: 'Backward edges correspond to a different step length', feedback: 'The calibrated scale factor is the same magnitude for either sense.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Add one forward edge followed immediately by one backward edge. What changes?',
      options: [
        {text: 'Total travel grows by 10 μm and displacement stays fixed', feedback: 'Two 5 μm increments add in path length and cancel in the signed count.'},
        {text: 'Total travel grows by 5 μm and displacement stays fixed', feedback: 'Each counted edge contributes a full step to travel, including the reverse step.'},
        {text: 'Both totals stay fixed', feedback: 'Only net displacement cancels a round trip. Travel counts both legs.'},
      ],
      correct: 0,
    },
  },
] satisfies Tutorial[]
