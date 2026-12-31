import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case10'

export default withDrive({
  id:'10', title:'Set thermal, power and exposure limits',
  question:'A brighter lamp makes the revision marks legible. What evidence would show the same setting keeps the sheet within its thermal limit?',
  goals:['Translate exposure timing into duty fraction and power.','Separate optical power, absorbed power and electrical losses.','Estimate peak temperature rise over repeated cycles and state the model limits.'],
  needs:['First-order thermal storage.','Energy conservation and exponential decay.'],workshop:'11-04',
  sections:[
    s('Choose a body and a time interval',
      t('The scanner draws electrical power at the supply. Some energy reaches the sheet as light, some warms the head and some leaves through other paths. For the sheet temperature limit, take a specific material patch as the control mass. Keep track of where the illumination footprint goes.'),
      t('A lamp synchronized to f exposures per second with pulse length τ has duty fraction fτ when pulses do not overlap. If the electrical load switches between two levels, average over the same interval.',String.raw`D=f\tau,\qquad \bar P_{\mathrm{elec}}=DP_{\mathrm{on}}+(1-D)P_{\mathrm{off}}`),
      t('That fraction describes the source. A moving strip may cross a patch only once in a whole pass. Estimating patch energy requires the local irradiance history and absorptance. A large average energy split over the whole sheet can conceal a hot region.')),
    s('Check local heat storage',
      t('As a screening model use lumped patch heat capacity C and conductance G to air held at the initial temperature. Let θ denote local temperature above that initial value. For constant absorbed power P and G > 0, the steady excess is P/G. Subtract it from θ. The remainder decays with time constant C/G. Add P/G back to recover the rise from the initial sheet temperature.',String.raw`C\dot\theta=P-G\theta,\qquad \theta(t)=\theta_0 e^{-Gt/C}+\frac{P}{G}(1-e^{-Gt/C})`),
      t('For a patch initially at ambient with no added heat sources, ignoring outward loss gives a rise bound Eabsorbed/C. Use a lower bound on C for a conservative screen. Check conduction from nearby hotter parts before using this argument.'),
      t('If the patch heats faster than the thermometer responds, a low recorded peak is weak evidence. Bound spatial averaging and temporal lag. The project limit of 2 K applies to the peak local rise in the stated surrogate case.')),
    s('Include repeated exposure',
      t('Represent each short exposure train at a given spot by a temperature jump j. Between passes let the remaining fraction of that excess be r. Track the peak just after each encounter.',String.raw`\theta^+_{n+1}=r\theta^+_n+j,\qquad \theta^+_{\infty}=\frac{j}{1-r},\quad 0\le r<1`),
      t('From a cold start the first three peaks are j, j(1 + r) and j(1 + r + r²). Summing this geometric progression gives a peak of j(1 − rⁿ)/(1 − r) on pass n. A single pass can satisfy the requirement while repeated retries exceed it. Estimate r from the shortest allowed interval. A different material or a stopped carriage under the light creates a different heat input.'),
      t('Carry three constraints into the exposure choice. The reader study supplies a lower useful signal, motion limits integration time and heating bounds the dose deposited at a location. Changing optical efficiency can move all three.')),
    {title:'A retry after two different cooling intervals',steps:[
      {text:'For one patch, use three idealized, instantaneous 1 K heat inputs above an initially uniform sheet temperature. Between the first two encounters half the excess remains. Between the next two, four fifths remains. The patch cools monotonically between encounters.'},
      {text:'Label each input by its age at the third peak. The first has survived both waiting periods, the second only the shorter one. The third arrives in full.',
        math:'\\theta_3=(0.5)(0.8)+0.8+1=2.2\\ \\mathrm K'},
      {text:'Reverse the two waits and the third peak becomes 1.9 K. The second peak in that ordering is 1.8 K. The same total waiting time can give a different highest temperature. This example assumes one cooling law with the longer wait giving the smaller retained fraction. Check every peak for a proposed schedule.'}
    ]}
  ],
  worked:[
    ex('Account for idle demand','A source draws 45 W during 0.40 ms pulses at 500 Hz and 5 W between them. Find its average input during a 12 s acquisition and total electrical energy.',[
      t('Duty is 500 × 0.0004 = 0.20. The input average is 0.2 × 45 + 0.8 × 5 = 13 W.'),
      t('Electrical input is 156 J during acquisition.')],
      'Only the locally absorbed fraction enters the patch balance directly.'),
    ex('Compute a finite heating interval','A surrogate patch initially at air temperature has C = 20 J/K and G = 2 W/K. Absorbed power is 6 W for 5 s. Estimate its rise.',[
      t('Time constant is 10 s. The constant-input asymptote is 3 K.'),
      t('At 5 s the rise is 3(1 − exp(−0.5)) ≈ 1.180 K. The lossless screen gives 30/20 = 1.5 K.')],
      'The lossy prediction lies below the lossless bound.'),
    ex('Catch an accumulating retry','Start the patch in equilibrium with the room. Each pass raises its temperature by 1.3 K and 45% of the excess above room temperature remains at the next pass. Predict the first three peak rises.',[
      t('The peaks are 1.300, 1.885 and 2.14825 K from an initial zero excess.'),
      t('The third exceeds the 2 K limit. The limiting peak would be 1.3/0.55 ≈ 2.364 K.')],
      'The first successful pass alone cannot establish a retry policy.')
  ],
  practice:[
    num('A lamp pulses for 0.40 ms at each of 500 exposures per second, with no overlap. What percentage of acquisition time is it on?','Duty fraction','%',20,.001,'Multiply pulse duration in seconds by pulse frequency.',[
      t('The on-time per second is 0.20 s, or 20%.')],'The remaining 80% need not be electrically idle.'),
    num('An initially equilibrated lump absorbs 6 W for 12 s. Heat capacity is 60 J/K and losses are neglected. Find the temperature rise.','Lossless rise','ΔK',1.2,.001,'Divide the absorbed energy by heat capacity.',[
      t('72 J divided by 60 J/K gives 1.2 K.')],'Use a temperature difference rather than an absolute temperature.'),
    num('At a constant 55 mm/s, how long does it take the head to travel 25 µm? Give a decimal approximation of this theoretical exposure limit.','Time to the travel limit','ms',.454545454545,.0001,'Divide allowed object-plane travel by speed.',[
      t('At 55 µm per millisecond the exact limit is 25/55 = 5/11 ms, or about 0.45455 ms.'),
      t('For a timer with 0.0001 ms increments, 0.4545 ms gives 24.9975 µm. The next setting, 0.4546 ms, gives 25.003 µm and exceeds the limit.')],'The decimal estimates the boundary. When choosing a timer setting, compare its travel with 25 µm before accepting it.'),
    decide('A large sensor averages the entire tray and reports a 0.4 K rise. A narrow strip passes under a bright lamp. What is missing for the local peak claim?',[
      ['Mean electrical input to the lamp during the pass.','An average electrical input does not say where or when the sheet absorbs energy.'],['A bound on peak temperature rise at each location.','The requirement applies locally throughout the cycle.'],['More digits in the reported mean tray temperature.','Extra precision cannot recover missing spatial information.']],1,'Consider two temperature fields with the same mean.',[
      t('With equal area weighting, a 4 K rise over 10% of the tray and no change elsewhere gives the same 0.4 K mean as uniform warming. Only the strip case exceeds 2 K.')],'Instrument placement is part of the verification model.')
  ],
  assignment:assignment('Decide whether a retry is allowed','An isolated thermal model at 0.40 ms exposure predicts a jump of 1.1 K per encounter. Between encounters at the same patch, separated by t, it retains exp(−t/30 s) of the excess. Challenge the model with a 15 s interval independent of the station schedule. The reader needs at least 0.38 ms exposure at fixed light level. Peak speed is 54 mm/s.',
    ['Check the long-run peak for repeated 15 s spacing and find a minimum spacing under this model.','Give the admissible exposure interval from the reader and motion constraints.','Choose a study condition and describe what evidence the heating model still needs.'],[
      t('Residual fraction at 15 s is 0.60653. The second peak is about 1.767 K and the third is 2.172 K. The sequence approaches 1.1/(1 − 0.60653) ≈ 2.796 K. Requiring at most 2 K gives r ≤ 0.45, or t ≥ −30 ln(0.45) ≈ 23.96 s.'),
      t('Reader and motion constraints require 0.38 ms ≤ τ ≤ 25/54 ms. A 0.4630 ms setting would exceed the travel limit by 0.002 µm. Only the 0.40 ms setting has a jump estimate here. Confirm the assumed jump at that setting.'),
      t('A 30 s interval gives a modeled limiting peak near 1.74 K. Test local heating and cooling across the field, ambient range and repeated jobs before relying on that margin. A stalled lamp needs its own fault analysis.')]),
  readings:[reading("National Archives · Digitization Quality Management Guide","https://www.archives.gov/files/records-mgmt/policy/digitization-quality-mgmt-guide.pdf",'Identify which image checks should accompany an exposure change.'),reading("NASA · Technical requirements definition","https://www.nasa.gov/reference/4-2-technical-requirements-definition/",'Identify the conditions that must accompany a peak-value requirement.')]
} satisfies Week,study)
