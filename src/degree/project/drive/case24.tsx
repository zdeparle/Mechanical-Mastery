import {text as t,section,example,numerical,decide} from '../../instruction'
import {drawing,ink,gray,red,label,path} from '../../figures/Ink'
import {shigley,type Study} from './study'

export default {
  goal:"Use the Goodman line for a positive tensile mean and check the meaning of the load multiplier.",
  reading:shigley("6–13",333,335,"Identify the axis intercepts and the direction along which the operating point moves. Keep a separate check on first-cycle yielding."),
  lesson:section("Mean tension changes the fatigue margin",
    t("A heated rail and a cooler tie share rigid end plates. As the rail tries to grow more than the tie, it pushes the plates apart and stretches the tie. Repeated cable loads now cycle the tie about a tensile mean. A test of the alternating range alone would miss that bias."),
    t("Use local uniaxial elastic stress amplitude σₐ, positive tensile mean σₘ, corrected endurance limit Sₑ and ultimate tensile strength Sᵤₜ. A proportional increase of both stress components gives the Goodman load multiplier","n_f=\\left(\\frac{\\sigma_a}{S_e}+\\frac{\\sigma_m}{S_{ut}}\\right)^{-1}"),
    t("A fixed assembly preload does not generally scale with service load. For that case move the operating point along its actual path. Check the maximum stress against yield separately.")),
  worked:example("Raise only the fluctuating part",
    "A mount has corrected endurance limit 160 MPa, ultimate strength 480 MPa and fixed mean stress 120 MPa. Assume a uniaxial Goodman screen. At what alternating amplitude does the point reach the line?",
    [t("The mean term already occupies a quarter of the available normalized sum. Keep it fixed.","\\sigma_{a,\\rm lim}=160\\left(1-\\frac{120}{480}\\right)=120\\ {\\rm MPa}"),
     t("Plot mean stress horizontally and alternating amplitude vertically. The mean stays at 120 MPa, so the load path rises vertically to the Goodman line.")],
    "The largest tensile stress at this point is 240 MPa. The yield comparison still needs material data."),
  calculation:numerical(
    "A simulated mount cycles between 20 and 180 MPa in uniaxial tension. Use corrected endurance limit 200 MPa and ultimate strength 500 MPa. Under the Goodman criterion, what factor would multiply both the mean and alternating stresses to reach the fatigue boundary? Treat yielding separately.",
    "Proportional fatigue factor","",1.6666666666666667,0.001,"Calculate the midpoint and half-range before normalizing.",
    [t("The tensile mean is 100 MPa. The amplitude is (180 − 20)/2 = 80 MPa.","n_f=\\frac{1}{80/200+100/500}=1.6667"),
     t("This multiplier assumes both coordinates scale together.")],
    "At the boundary the normalized terms add to one.",
    [[2.5,"That answer sets the tensile mean to zero."]]),
  judgment:decide(
    "On a second mount, assembly preload fixes the tensile mean at 125 MPa. The alternating amplitude is 75 MPa and scales with payload alone. With endurance limit 200 MPa and ultimate strength 500 MPa, which payload factor reaches the Goodman line?",[
      ["2.0, since the mean remains at 125 MPa.","The allowable amplitude is 200(1 − 125/500) = 150 MPa. This is twice the present amplitude."],
      ["1.6, since both stresses increase with payload.","The calculation 1/(75/200 + 125/500) would scale both stresses. The preload stays fixed."],
      ["2.667, since preload is independent of payload.","Dividing 200 by 75 uses the full endurance limit. A fixed tensile mean still consumes part of the margin."],
    ],0,"Move vertically at fixed mean stress.",
    [t("The new loading rule changes the path through the diagram. At the fixed mean, the amplitude can rise to 150 MPa. The payload multiplier is 150/75 = 2. Review yielding and any change of contact state before relying on the result.")],
    "A factor only has meaning with a stated loading path."),
  response:[
    "One possible load path scales the mean and alternating stresses together. On a Goodman diagram that moves the stress point along a ray from the origin. A second holds a fixed tensile mean while the alternating stress rises. Its point moves vertically if amplitude is on the vertical axis.",
    "I would use the second path only after checking that preload and thermal strain stay fixed as payload varies. The warmer rail pushes the end plates apart. The cooler tie stretches, so its tensile stress rises. Measure temperatures and preload over the actual duty before choosing the path. Check peak stress against yield as a separate condition.",
  ],
  record:"Record the two load paths and the corresponding decision. Identify whether temperature, preload and repeated cable load actually scale together.",
  diagram:drawing("Stress history at the warm mount",
    "A tensile stress cycle moves between 20 and 180 MPa. A horizontal axis shows time. The smooth connecting curve indicates an idealized waveform.",213,<>
    {path('M66 21V171H393',1.4)}{path('M67 43H390 M67 151H390',1,gray,'none','5 4')}
    {path('M68 151 C108 151 108 43 148 43 S188 151 228 151 S268 43 308 43 S348 151 388 151',2.2,red)}
    {label(57,48,'180',ink,'end')}{label(57,156,'20',ink,'end')}{label(36,21,'MPa')}{label(361,194,'Time',gray)}
  </>)
} satisfies Study
