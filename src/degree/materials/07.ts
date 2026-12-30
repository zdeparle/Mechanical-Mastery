import figures from '../figures/materials/07'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'07', title:'Steel transformations and hardenability',
  question:'Two steel samples reach the same hardness at the cooled end of a test bar. Which one is more likely to retain hardness at the center of a thick shaft?',
  goals:['Distinguish a phase from a microstructural constituent in a steel record.','Read an isothermal transformation map and a continuous cooling record on their own terms.','Interpolate a supplied hardenability curve and identify what it cannot certify.'],
  needs:['Phase fractions from a tie line.','Diffusion and the meaning of a logarithmic time axis.'],
  sections:[
    s('Follow the carbon',
      t('In a simplified iron–cementite description of plain carbon steel, austenite is a face-centered cubic solid solution. Ferrite has a body-centered cubic structure and much lower carbon solubility near the eutectoid temperature. Cementite is the compound Fe₃C.'),
      t('At the eutectoid reaction austenite transforms into ferrite and cementite. In the eutectic reaction studied earlier the parent was a liquid. Here the parent and products are all solids. Under suitable slow cooling, ferrite and cementite form neighboring plates in a constituent called pearlite. Growing ferrite rejects carbon. A neighboring cementite plate takes it up, so carbon needs to diffuse only a short distance as the pair grows. A steel below the eutectoid carbon composition can first form proeutectoid ferrite.'),
      t('With sufficient suppression of competing transformations, austenite can form martensite by a coordinated change of lattice without the long-range diffusion needed for pearlite. The carbon initially retained in the product and the defect structure contribute to high hardness. Tempering can change the carbide distribution, stresses, hardness and fracture resistance.')),
    s('Put time back into the diagram',
      t('An equilibrium diagram says which phases are favored after redistribution. A time–temperature–transformation diagram describes observations following a specified rapid change to an isothermal hold. Start and finish curves usually represent defined transformed fractions. Check the legend.'),
      t('Read an isothermal record horizontally at the hold temperature. A time midway between two marks on a logarithmic axis is their geometric mean. A position halfway between start and finish curves does not by itself imply half the volume has transformed.',String.raw`t_{\rm midpoint}=\exp\left(\frac{\ln t_1+\ln t_2}{2}\right)=\sqrt{t_1t_2}`),
      t('For a continuously changing temperature use a continuous cooling transformation record for the relevant alloy and starting austenite condition. A temperature history that crosses an isothermal start curve needs a kinetic model before assigning the transformed fraction.')),
    s('Read hardness as a function of position',
      t('A Jominy end-quench record gives measured hardness along a standardized specimen. Positions near the cooled end generally experience faster cooling through the transformation range. Larger distances sample slower histories. For the same hardness criterion a longer qualifying distance indicates greater hardenability under comparable conditions.'),
      t('Hardness is a local test result. Hardenability describes how readily a steel develops a hardened structure over a range of cooling histories. An alloy can have a modest peak hardness yet maintain it much farther from the cooled end.'),
      t('A part radius is not a Jominy distance. Relating a shaft location to a test-bar reading needs a validated thermal correspondence. Residual stress, distortion, service toughness and the finished condition require separate evidence.'))
  ],
  worked:[
    ex('Read a eutectoid balance','In a teaching diagram just above the eutectoid, ferrite has 0.02 wt% carbon and austenite has 0.76 wt%. The alloy has 0.39 wt% carbon. Assume all remaining austenite becomes pearlite. Find the final mass fractions of pearlite and proeutectoid ferrite.',[
      t('The austenite fraction is (0.39 − 0.02)/(0.76 − 0.02) = 0.500. Half the mass is already ferrite.'),
      t('The final microstructure has 50% pearlite and 50% proeutectoid ferrite by mass. Some ferrite also lies inside the pearlite.')],
      'The total ferrite phase fraction exceeds the proeutectoid fraction.'),
    ex('Locate an unknown time','An isothermal teaching chart puts a 1% transformed line at 4 s and a 99% line at 100 s. Find the time at the visual midpoint on a log-time axis.',[
      t('The time ratios on either side must be equal, so t/4 = 100/t. The positive root is 20 s.'),
      t('If the transformation fraction increases monotonically during that hold, the chart bounds this point between 1% and 99% transformed. A separate fraction curve or kinetic fit is required for a more precise value.')],
      'An arithmetic average of 52 s would lie closer to the finish line on this axis.'),
    ex('Interpolate a threshold','A measured curve reads 48 HRC at 12 mm and 40 HRC at 20 mm. Assume local linear interpolation. Where does the curve cross 45 HRC?',[
      t('The change is −8 HRC over 8 mm. A decrease of three scale points takes another 3 mm.'),
      t('The crossing is 15 mm from the cooled end. No extrapolation is needed.')],
      'This interpolation on one hardness scale is a reading estimate. A ratio of readings need not represent a ratio of strength.')
  ],
  practice:[
    num('At the eutectoid boundary a model alloy contains 0.205 wt% carbon. The ferrite and austenite endpoints are 0.020 and 0.760 wt%. Assume all remaining austenite becomes pearlite. Find the pearlite mass percentage.','Pearlite fraction','%',25,.03,'Use the tie line immediately above the reaction.',[
      t('The former austenite fraction is (0.205 − 0.020)/(0.760 − 0.020) = 0.25, giving 25%.')],
      'The other 75% is proeutectoid ferrite.'),
    decide('A and B reach 58 HRC at the cooled end under comparable tests. The first fall to 42 HRC occurs at 10 mm for A and 26 mm for B. Which statement follows?',[
      ['The steels have equal hardenability.','The end values supply only one point on each curve.'],['B holds above 42 HRC farther from the end.','The threshold is reached farther from the cooled end for B.'],['B has greater fracture toughness.','That requires a different property test.']],1,'Compare equal hardness levels rather than peak readings.',[
      t('The common criterion is maintained to 26 mm for B versus 10 mm for A under these test conditions.')],
      'An actual shaft still needs a mapping of cooling history.'),
    num('On a logarithmic time axis find the time halfway between 0.50 s and 32.0 s.','Time','s',4,.005,'Look for an equal ratio on both sides.',[
      t('The geometric mean is √(0.50 × 32.0) = 4.00 s.')],
      'Both ratios equal eight.'),
    num('Hardness falls from 54 HRC at 8 mm to 36 HRC at 20 mm. Use a straight segment to estimate the distance to 42 HRC.','Distance','mm',16,.01,'Locate a drop of twelve points within the measured eighteen-point interval.',[
      t('The fraction is 12/18. Add that fraction of 12 mm to 8 mm, giving 16 mm.')],
      'The result is inside the measured interval.')
  ],
  assignment:assignment('Compare two candidate shaft records','The Jominy distances are 5, 15 and 25 mm. Hardness readings on one scale are 59, 47, 35 HRC for A and 56, 52, 43 HRC for B. A supplied cooling comparison maps the critical location of the proposed shaft to 18 ± 3 mm on the test specimens. Require at least 45 HRC at this stage. Use piecewise linear interpolation and ignore measurement error for the first pass.',
    ['Estimate hardness at the nominal mapped distance for each steel.','Check the worst endpoint of the mapped interval and find the distance to 45 HRC.','State a conditional recommendation and two unresolved finished-part requirements.'],
    [t('At 18 mm A gives 47 − 3 × 1.2 = 43.4 HRC. B gives 52 − 3 × 0.9 = 49.3 HRC.'),
     t('Both decrease with distance. At 21 mm A gives 39.8 and B gives 46.6 HRC. Within the 15–25 mm segment, solve for the extra distance that uses up the hardness above 45 HRC. For A this gives 15 + (47 − 45)/1.2 = 16.67 mm and for B, 15 + (52 − 45)/0.9 = 22.78 mm.'),
     t('B clears this provisional screen over the mapped interval. Verify the mapping and measurement uncertainty before relying on a 1.6-point worst-case margin. Check finished hardness and toughness after the complete process, along with distortion if alignment is critical.')]),
  readings:[reading("University of Cambridge · Isothermal transformation diagram for steel","https://www.phase-trans.msm.cam.ac.uk/2026/TTT.html",'Identify the time axis, transformation regions and martensite-start boundary.'),reading("DoITPoMS · The Jominy End Quench Test","https://www.doitpoms.ac.uk/tlplib/jominy/index.php",'Interpret a hardness traverse and compare steels at equal distance.'),reading("DoITPoMS · Production and recycling of steel","https://www.doitpoms.ac.uk/tlplib/steel/index.php",'Trace the production history that precedes the measured material condition.')]
} satisfies Week
