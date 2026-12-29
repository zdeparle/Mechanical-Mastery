import type {Tutorial} from './schema'

export default [
  {
    week: '01', example: 2, after: 1,
    start: {
      prompt: 'Assume a uniform elastic tie with a centered pull and allowable tensile stress S. What does increasing its cross-sectional area do at fixed load and length?',
      options: [
        {text: 'It reduces stress but leaves extension unchanged', feedback: 'With modulus fixed, the reduced stress also lowers strain along the whole tie.'},
        {text: 'It reduces both stress and extension', feedback: 'The same axial force acts over more area, and the axial stiffness EA/L increases.'},
        {text: 'It reduces extension but leaves stress unchanged', feedback: 'Stress would remain fixed only if the prescribed quantity were a force per area.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Suppose the extension limit is relaxed to 0.500 mm. What area would then meet both criteria with the least material?',
      options: [
        {text: '60 mm²', feedback: 'This meets the new extension limit but puts the stress above 150 MPa.'},
        {text: '120 mm²', feedback: 'This still works but retains the full stiffness of the tighter design.'},
        {text: '80 mm²', feedback: 'The stretch bound falls to 60 mm². The unchanged stress bound now sets the area.'},
      ],
      correct: 2,
    },
  },
  {
    week: '02', example: 3, after: 1,
    start: {
      prompt: 'At fixed wavelength and diffraction order, which angular trend would be consistent with the larger spacing? Measure the Bragg angle from the lattice planes.',
      options: [
        {text: 'A larger angle', feedback: 'That would increase both d and sin θ in the product 2d sin θ, changing the selected wavelength.'},
        {text: 'An unchanged angle', feedback: 'At fixed order and wavelength a spacing change requires a compensating change in sin θ.'},
        {text: 'A smaller angle', feedback: 'The product d sin θ must stay fixed, so the sine must fall as spacing grows.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Which detail would most directly challenge an interpretation of the full shift as elastic strain?',
      options: [
        {text: 'The two measurements were taken at different temperatures with no thermal correction', feedback: 'Thermal expansion can change the spacing even at zero applied stress.'},
        {text: 'Both peaks were indexed to the same plane family', feedback: 'Matched indexing supports the comparison, though it cannot control temperature or composition.'},
        {text: 'The difference was divided by the initial spacing', feedback: 'That is exactly how a fractional change relative to a reference is formed.'},
      ],
      correct: 0,
    },
  },
  {
    week: '03', example: 2, after: 1,
    start: {
      prompt: 'The solute is 10% of the total mass. What should you expect for its share of occupied sites?',
      options: [
        {text: 'More than 10%', feedback: 'A gram of solute supplies twice as many atoms as a gram of host in this model.'},
        {text: 'Exactly 10%', feedback: 'Equal site and mass fractions would follow for equal molar masses, which these are not.'},
        {text: 'Less than 10%', feedback: 'A heavier solute would supply fewer atoms per gram. This one is lighter.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Double the assigned solute molar mass to 60 g/mol while keeping the two masses fixed. What is the new site fraction?',
      options: [
        {text: '1/9', feedback: 'That is the solute-to-host count ratio. The denominator must include solute sites too.'},
        {text: '1/11', feedback: 'Halving the solute count also changes the total count, so the original fraction does not simply halve.'},
        {text: '1/10', feedback: 'Now both species supply the same number of atoms per gram, making the mass fraction and site fraction equal.'},
      ],
      correct: 2,
    },
  },
  {
    week: '04', example: 1, after: 1,
    start: {
      prompt: 'Before resolving stress, what geometric condition must this candidate slip direction satisfy?',
      options: [
        {text: 'It must be parallel to the tensile axis', feedback: 'Alignment with the load is not required. A plane containing that axis would receive no traction under this uniaxial stress.'},
        {text: 'It must be parallel to the plane normal', feedback: 'That would describe separation across the plane rather than sliding within it.'},
        {text: 'It must be perpendicular to the plane normal', feedback: 'The proposed direction has to lie within the slip plane.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'If the tensile axis were changed to [110] with the same plane and slip direction, what resolved shear would you obtain?',
      options: [
        {text: '120 MPa', feedback: 'That is the normal traction on the plane under this alignment. It has no component along the slip direction.'},
        {text: 'Zero', feedback: 'The load axis coincides with the plane normal and its projection onto [1, −1, 0] vanishes.'},
        {text: '60 MPa', feedback: 'The previous equal projections no longer apply after rotating the load axis.'},
      ],
      correct: 1,
    },
  },
  {
    week: '05', example: 2, after: 1,
    start: {
      prompt: 'For a constant surface concentration and constant D, take η = x/(2√(Dt)). How long would it take to reach the same normalized threshold at twice the depth?',
      options: [
        {text: 'Twice as long', feedback: 'Doubling time increases diffusion length by a factor of √2.'},
        {text: 'Four times as long', feedback: 'Keeping η constant makes depth proportional to the square root of time.'},
        {text: 'Half as long', feedback: 'A shorter duration gives a shallower penetration at this fixed threshold.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'A second material has four times the diffusivity. Which duration preserves the same depth and normalized threshold?',
      options: [
        {text: '900 s', feedback: 'Reducing time to one quarter keeps Dt fixed.'},
        {text: '1800 s', feedback: 'Halving time while quadrupling D would double Dt and increase depth by √2.'},
        {text: '14400 s', feedback: 'Making both factors four times larger would increase depth fourfold.'},
      ],
      correct: 0,
    },
  },
  {
    week: '06', example: 1, after: 1,
    start: {
      prompt: 'Assume the entire alloy consists of α and β. What should their relative masses look like before solving?',
      options: [
        {text: 'More α than β', feedback: 'The overall composition lies closer to the α endpoint. A larger α share pulls the weighted mean toward it.'},
        {text: 'Equal masses', feedback: 'Equal phase masses would put the overall composition halfway between the two endpoints at 50 wt% B.'},
        {text: 'More β than α', feedback: 'A majority of the B-rich phase would lift the overall B content above the midpoint.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'An audit accidentally exchanges the two phase mass labels. What would recomputing the B content show?',
      options: [
        {text: '35 wt% B, since the total mass is unchanged', feedback: 'Total mass can close while a component balance fails.'},
        {text: '50 wt% B, since both phases are still present', feedback: 'That would require equal phase masses, which swapping the labels cannot produce.'},
        {text: '65 wt% B, since the B-rich phase is now assigned 6 kg', feedback: 'This gives 4.8 kg of B in β and 0.4 kg in α, exceeding the original B inventory.'},
      ],
      correct: 2,
    },
  },
  {
    week: '07', example: 2, after: 1,
    start: {
      prompt: 'Which construction finds the midpoint on this axis without choosing a logarithm base?',
      options: [
        {text: 'Add the same number of seconds on the left as you subtract on the right', feedback: 'Equal time differences locate the midpoint on a linear axis.'},
        {text: 'Take half the longer time', feedback: 'A log position depends on the ratio of the two endpoints, so the earlier time cannot be ignored.'},
        {text: 'Use the same multiplicative factor from the first time to the middle and from the middle to the last', feedback: 'Equal log intervals correspond to equal time ratios regardless of the logarithm base.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A reader labels the point at 20 s as 50% transformed. What additional assumption would justify that interpolation?',
      options: [
        {text: 'The fraction increases monotonically', feedback: 'Many increasing curves through the two given fractions have different midpoint values.'},
        {text: 'The fraction varies linearly with log time between the two lines', feedback: 'Under that extra assumption equal log intervals give equal changes in transformed fraction.'},
        {text: 'The fraction varies linearly with elapsed time', feedback: 'That would put the halfway fraction at the arithmetic mean of the two times.'},
      ],
      correct: 1,
    },
  },
  {
    week: '08', example: 1, after: 1,
    start: {
      prompt: 'Assume the measured travel is the sum of specimen gauge extension and the calibrated external displacement. How do you isolate the external part?',
      options: [
        {text: 'Divide load by compliance', feedback: 'Compliance has displacement per force units. Dividing by it would not produce a length.'},
        {text: 'Multiply the load in kN by the compliance in mm/kN', feedback: 'Both elements carry the same load in series, so the product gives the external displacement in mm.'},
        {text: 'Multiply the crosshead travel by the compliance', feedback: 'That would multiply two lengths and retain an unwanted inverse-force unit.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Which reported quantity would be unchanged if you accidentally used all the crosshead travel as gauge extension?',
      options: [
        {text: 'The engineering strain', feedback: 'The extra displacement would raise the calculated strain.'},
        {text: 'The secant modulus', feedback: 'The stress would be divided by an inflated strain, making the inferred modulus too small.'},
        {text: 'The nominal engineering stress', feedback: 'Its inputs are force and original area. Neither depends on which displacement you use.'},
      ],
      correct: 2,
    },
  },
  {
    week: '09', example: 3, after: 1,
    start: {
      prompt: 'Use linear elastic mode-I fracture mechanics under plane stress. What dimensions should the energy release rate G have?',
      options: [
        {text: 'Energy per newly extended crack area', feedback: 'The reduction in potential energy is measured per increment of projected crack area.'},
        {text: 'Energy per unit material volume', feedback: 'That describes a strain energy density. Crack growth introduces an area measure instead.'},
        {text: 'Force per unit area', feedback: 'That is stress. The stress intensity factor also carries a square root of length.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'Hold K fixed while doubling E in the same plane-stress model. What happens to G?',
      options: [
        {text: 'It doubles', feedback: 'An increased modulus would increase stored energy at fixed strain, but the quantity held here is K.'},
        {text: 'It halves', feedback: 'The plane-stress relation K²/E puts modulus in the denominator.'},
        {text: 'It stays fixed', feedback: 'A stress intensity and a modulus are both needed to convert the crack field to an energy per area.'},
      ],
      correct: 1,
    },
  },
  {
    week: '10', example: 2, after: 1,
    start: {
      prompt: 'Before summing the block, which cycle group uses the larger share of its reference life?',
      options: [
        {text: 'The 20000-cycle group because it has more cycles', feedback: 'Its reference life is also much longer. Count alone cannot rank these fractions.'},
        {text: 'The 6000-cycle group because its relative count is larger', feedback: 'It uses one tenth of its reference life while the larger count uses only one twentieth.'},
        {text: 'Both groups equally because they occur in the same block', feedback: 'Exposure to each level has its own reference-life denominator.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'Reverse the two groups within every block. What does the stated linear usage model preserve?',
      options: [
        {text: 'The cycle number at which an arbitrary partial-block marker is crossed', feedback: 'The early part of each block now accumulates usage at a different rate per cycle.'},
        {text: 'The usage after any fixed number of individual cycles', feedback: 'Equal cycle counts can include different mixes of the two levels before the block ends.'},
        {text: 'The usage at the end of every complete block', feedback: 'Addition gives the same total for the same counts, even though the intermediate values change.'},
      ],
      correct: 2,
    },
  },
  {
    week: '11', example: 1, after: 1,
    start: {
      prompt: 'Assume a steady power law for strain rate, Aσⁿ, with common A. Which operation removes the unknown A?',
      options: [
        {text: 'Subtract the measured rates', feedback: 'The difference still contains the common multiplier.'},
        {text: 'Subtract the two stress values', feedback: 'A stress increment alone cannot identify a power law without using the measured rates.'},
        {text: 'Divide the higher-stress rate by the lower-stress rate', feedback: 'The same coefficient cancels, leaving a ratio raised to n.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'A follow-up holds stress at 75 MPa. What would a prediction from these two data points alone assume?',
      options: [
        {text: 'The same power law holds between the two tested stresses', feedback: 'Two points fix a log-log slope but cannot test whether that slope stays constant in the interval.'},
        {text: 'The strain rate at 75 MPa must be the arithmetic mean', feedback: 'That interpolation assumes a straight line on ordinary axes rather than the proposed power law.'},
        {text: 'The rate must be the geometric mean because stress is halfway in MPa', feedback: 'Equal log-stress intervals would require the geometric mean stress, which differs from 75 MPa.'},
      ],
      correct: 0,
    },
  },
  {
    week: '12', example: 2, after: 1,
    start: {
      prompt: 'What does holding the spacer shortening fixed specify in this uniaxial model?',
      options: [
        {text: 'A constant compressive strain', feedback: 'The shortening and original thickness fix the engineering strain throughout the hold.'},
        {text: 'A constant compressive force', feedback: 'That would let shortening change as the spacer responds over time.'},
        {text: 'A constant strain rate of 0.005 per second', feedback: 'The ratio of shortening to thickness is a strain. During the hold its time derivative is zero.'},
      ],
      correct: 0,
    },
    pause: {
      prompt: 'If the loaded area doubled at the same thickness and fixed shortening, what happens to the fraction of initial force retained?',
      options: [
        {text: 'It doubles because there is twice the loaded area', feedback: 'The initial force also doubles, so the common area cancels.'},
        {text: 'It stays at 35%', feedback: 'The force ratio is the modulus ratio for a common strain and unchanged area during each hold.'},
        {text: 'It falls to 17.5% because stress spreads over more area', feedback: 'This test fixes deformation. Force adjusts with area to produce the stress set by the material response.'},
      ],
      correct: 1,
    },
  },
  {
    week: '13', example: 2, after: 1,
    start: {
      prompt: 'Take continuous aligned fibers, perfect bonding and a uniform axial strain. Why might the fiber force fraction exceed its volume fraction?',
      options: [
        {text: 'Fibers must strain more than the matrix', feedback: 'The common-strain assumption precludes that explanation.'},
        {text: 'The two constituents carry equal stress', feedback: 'Equal stress would allocate force according to area fraction alone.'},
        {text: 'The fiber stress is higher at the same strain', feedback: 'The fiber modulus is higher. Multiplying that larger stress by its area gives a disproportionate force share.'},
      ],
      correct: 2,
    },
    pause: {
      prompt: 'Keep the same cross-section and constituent properties. Double the total pull within the linear range. What happens to the matrix share?',
      options: [
        {text: 'Its force doubles but its fraction of the load stays constant', feedback: 'The stiffness weights remain 42 and 1.2 GPa, so the same fraction of a doubled total goes through the matrix.'},
        {text: 'Its force remains fixed as fibers take the increase', feedback: 'Further common strain also raises matrix stress, so the matrix cannot keep its old load.'},
        {text: 'Its fraction of the load doubles', feedback: 'Both constituents gain force in proportion to the common strain increase.'},
      ],
      correct: 0,
    },
  },
  {
    week: '14', example: 2, after: 1,
    start: {
      prompt: 'Assume uniform axial ties at equal length, pull and allowed extension, with each sized to that limit. What property combination should be larger for a lighter tie?',
      options: [
        {text: 'Density divided by modulus', feedback: 'Minimum mass scales directly with this ratio, so a smaller value would be preferred.'},
        {text: 'Modulus divided by density', feedback: 'Higher modulus reduces the area required. Density converts the resulting volume into mass.'},
        {text: 'Modulus times density', feedback: 'A higher density adds mass at fixed geometry while a higher modulus lets the tie shrink. The two enter in opposite ways.'},
      ],
      correct: 1,
    },
    pause: {
      prompt: 'If B kept its modulus but its density could change, which value would give equal masses after resizing?',
      options: [
        {text: '2700 kg/m³', feedback: 'Equal density leaves the larger-section tie heavier.'},
        {text: '1440 kg/m³', feedback: 'That would put B below the equal-mass point, giving it a mass advantage.'},
        {text: '1687.5 kg/m³', feedback: 'With 1.6 times the area, B needs exactly 1/1.6 of A’s density to tie.'},
      ],
      correct: 2,
    },
  },
] satisfies Tutorial[]
