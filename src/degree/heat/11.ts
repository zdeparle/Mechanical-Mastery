import figures from '../figures/heat/11'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'11', title:'Boiling and condensation',
  question:'A heater’s surface temperature rises sharply even though the applied power changes only a little. How can a change in the liquid at the surface explain it?',
  goals:['Calculate a phase-change duty with sensible and latent contributions.','Interpret boiling regimes and distinguish controlling heat flux from controlling wall temperature.','Relate a growing condensate film to the local heat-transfer coefficient.'],
  needs:['Saturation temperature, enthalpy and vapor quality.','Heat flux, wall temperature and thermal resistance.'],workshop:'09-02',
  sections:[
    s('Follow enthalpy through the phase change',
      t('At a fixed pressure a pure fluid can evaporate or condense at essentially constant saturation temperature. Its enthalpy changes because the fractions of liquid and vapor change. Let hfg be the difference between saturated vapor and saturated liquid enthalpies.'),
      t('For equilibrium mixtures entering and leaving at the same pressure, negligible motion and elevation changes and no shaft work, the net heat rate into the fluid follows the change in vapor mass fraction x.',String.raw`h=h_f+xh_{fg},\qquad \dot Q_{\rm in}=\dot m(x_o-x_i)h_{fg}`),
      t('If the feed starts below saturation, add sensible heating to reach saturated liquid. For superheated vapor entering a condenser, account for desuperheating before the latent section. State the saturation pressure when selecting properties.')),
    {title:'What if the inferred vapor fraction is negative?',steps:[
      {text:'A steady condenser takes 0.040 kg/s of a saturated mixture at 50 °C with vapor mass fraction 0.75. At that pressure use latent heat 200 kJ/kg and liquid heat capacity 2.0 kJ/(kg·K). Water at 0.25 kg/s warms from 20 to 27 °C with heat capacity 4.0 kJ/(kg·K). Ignore losses, shaft work and mechanical changes.'},
      {text:'Water gains 7 kW. A latent-only calculation would give an impossible outlet quality. This tests the assumed phase region.',
        math:'x_o=0.75-\\frac{7}{0.040(200)}=-0.125'},
      {text:'Complete condensation takes 6 kW. The remaining 1 kW cools the liquid below its saturation temperature at the same pressure.',
        math:'T_o=50-\\frac{7-6}{0.040(2.0)}=37.5\\,^\\circ\\mathrm C'},
      {text:'A 37.5 °C liquid outlet is warmer than either water temperature. Clipping the inferred fraction to zero and declaring saturated liquid would leave 1 kW unexplained.'}
    ]},
    s('Read a boiling curve as a change of mechanism',
      t('In saturated pool boiling, the driving superheat is Tw − Tsat. At low superheat natural convection can dominate. In nucleate boiling, bubbles form at active sites, detach and draw liquid toward the wall. Heat flux can grow steeply with a modest change in wall temperature.'),
      t('At the critical heat flux the high-transfer nucleate branch reaches a maximum. More persistent vapor coverage reduces liquid contact. The transition region can have falling heat flux as superheat increases, followed by film boiling with a largely continuous vapor layer.'),
      t('For a wall of positive heat capacity under fixed input, consider a small upward temperature perturbation. A rising branch increases heat removal and tends to reverse the perturbation. A falling branch decreases heat removal, allowing more energy to accumulate and the surface to move rapidly toward a hotter branch. A temperature-controlled test can reveal different portions of the curve. Never extrapolate a single constant h through that change of regime.')),
    s('Estimate the resistance of a condensate film',
      t('On a cold vertical surface, saturated vapor can condense as a liquid film. If heat crosses that film mainly by conduction, local h scales with liquid conductivity divided by film thickness. A growing film impedes heat transfer.',String.raw`q''(x)\simeq\frac{k_l}{\delta(x)}(T_{\rm sat}-T_w),\qquad h_x\simeq\frac{k_l}{\delta(x)}`),
      t('The classical gravity-driven laminar film model balances liquid weight, viscous resistance and condensation. With negligible vapor shear, the gravity-driven liquid speed scales as film thickness squared. Flow per unit width therefore scales as thickness cubed. Its growth per unit length follows the condensation rate, proportional to 1/δ for fixed wall temperature and small sensible cooling. Thus δ⁴ grows in proportion to distance down the plate, explaining the fourth-root dependence of the mean coefficient.',String.raw`\bar h_L=0.943\left[\frac{\rho_l(\rho_l-\rho_v)g h_{fg}k_l^3}{\mu_l L(T_{\rm sat}-T_w)}\right]^{1/4}`),
      t('The result assumes a continuous film and relatively pure saturated vapor. A noncondensable gas can add a diffusion barrier. Wavy or turbulent films, forced vapor flow and dropwise condensation need their own treatment.'))
  ],
  worked:[
    ex('Split a boiler duty','A liquid enters 15 K below saturation at 0.020 kg/s. Use cp = 4.0 kJ/(kg·K) and hfg = 2200 kJ/kg. Find the rate to produce saturated vapor at the same pressure.',[
      t('Preheating takes 0.020 × 4.0 × 15 = 1.2 kW. Full vaporization takes 0.020 × 2200 = 44 kW.'),
      t('The total is 45.2 kW with no heat loss to the environment.')],
      'The latent term dominates even though the temperature stays fixed during vaporization.'),
    ex('Read a condenser outlet','A saturated mixture enters a condenser with quality 0.90 and leaves at 0.20. Mass flow is 0.050 kg/s and hfg = 180 kJ/kg. Find the rate removed.',[
      t('The decrease of specific enthalpy is (0.90 − 0.20) × 180 = 126 kJ/kg.'),
      t('Removal rate is 6.30 kW. Heat into the stream carries the opposite sign.')],
      'Vapor still leaves the condenser, so a fully liquid outlet assumption would overstate the duty.'),
    ex('Compare two film heights','Two vertical plates have the same width, temperature difference and condensate properties. The second is 16 times as tall. Assume continuous laminar films. Compare the mean heat-transfer coefficients and total condensation rates, and identify a limit on extending the scaling.',[
      t('The mean h ratio is 16 to the power −1/4, or 0.50.'),
      t('The area grows sixteenfold, so the total condensation rate grows by a factor of eight if the model holds.')],
      'Check the film regime at the bottom of the longer plate before relying on the scaling.')
  ],
  practice:[
    num('A saturated liquid is fully vaporized by 20 kW with no losses. Use hfg = 2000 kJ/kg. Find the mass rate in grams per second.','Mass rate','g/s',10,.002,'Divide the duty in kJ/s by the latent heat in kJ/kg.',[
      t('The quotient is 0.010 kg/s = 10 g/s.')],
      'The feed is already at saturation.'),
    num('A condenser carries 0.040 kg/s from quality 0.90 to 0.15 at constant pressure. With hfg = 200 kJ/kg, find the positive rate of heat removal.','Removal rate','kW',6,.002,'Use the drop in vapor mass fraction.',[
      t('The drop is 0.75. Heat removed is 0.040 × 0.75 × 200 = 6.0 kW.')],
      'The magnitude is below the full vapor-to-liquid duty.',[[8,'Only part of the mass changes phase over this interval.']]),
    num('Condensate of conductivity 0.60 W/(m·K) forms a 0.30 mm film across which temperature falls by 10 K. Estimate the heat flux magnitude by conduction alone.','Heat flux','kW/m²',20,.01,'Divide the temperature difference by the film thickness in metres.',[
      t('The estimate is 0.60 × 10/0.00030 = 20,000 W/m² = 20 kW/m².')],
      'A film twice as thick would halve this estimate.'),
    decide('A recorded saturated pool-boiling curve has a maximum heat flux followed by a region of declining heat flux at increasing superheat. What mechanism can account for the decline?',[
      ['More surface becomes covered by insulating vapor.','Reduced liquid contact can offset the larger driving difference.'],['Latent heat turns negative at the maximum.','The enthalpy of vaporization remains positive below the critical point.'],['All heat transfer is proportional to wall superheat with a fixed positive coefficient.','A fixed positive coefficient would give a positive slope.']],0,'Consider how the fluid touching the wall changes.',[
      t('The boiling regime changes as vapor patches cover more area. The effective coefficient can fall fast enough that total transfer declines.')],
      'A heat-flux-controlled record need not trace the entire transition branch.')
  ],
  assignment:assignment('Reconcile the two sides of a condenser','A steady synthetic condenser record gives 0.080 kg/s of saturated vapor entering. The analyst assumes saturated liquid leaves at the same pressure. Treat this outlet state as a hypothesis. Use hfg = 190 kJ/kg. Cooling water flows at 0.45 kg/s with cp = 4.18 kJ/(kg·K) and warms from 18.0 to 25.5 °C. Assume negligible shaft work and changes in kinetic and potential energy. A review requires the absolute difference of the two heat rates to be no more than 4% of the vapor-side rate.',
    ['Compute both duties and the percentage mismatch.','If the water record is exact and environmental loss is zero, infer an outlet vapor quality that would reconcile the observations.','Recommend independent evidence to distinguish incomplete condensation from another explanation.'],
    [t('Full condensation gives 0.080 × 190 = 15.20 kW. Water gains 0.45 × 4.18 × 7.5 = 14.1075 kW. The 1.0925 kW difference is about 7.19%, beyond the criterion.'),
     t('At fixed pressure with saturated vapor entering, 14.1075 = 15.20(1 − xout). Thus xout ≈ 0.0719 if the only discrepancy is residual vapor.'),
     t('Check the inlet state, flow calibration, outlet phase evidence, heat loss and steady operation. A saturation temperature alone cannot determine the quality of an equilibrium mixture.')]),
  readings:[reading("Illinois ME 420 · The boiling curve and critical heat flux","https://etrl.mechanical.illinois.edu/pdf/ME420/Lecture%2024%20-%20Boiling%20-%20Critical%20Heat%20Flux%2C%20Film%20Boiling%2C%20Nukiyama%20Boiling%20Curve%2C%20Homogeneous%20Boiling.pdf",'Locate critical heat flux, the transition branch and film boiling on the same axes.'),reading("Purdue ME 418 · Evaporators and condensers","https://www.purdue.edu/freeform/me418/wp-content/uploads/sites/30/2024/09/Chapter_SM_7_Evaporators_and_Condensers.pdf",'Separate desuperheating, phase change and sensible cooling in exchanger calculations.'),reading("Lienhard and Lienhard · A Heat Transfer Textbook, third edition","https://people.sabanciuniv.edu/syesilyurt/courses/me309/ahttv124.pdf",'Inspect the assumptions behind a gravity-driven film condensation model.')]
} satisfies Week
