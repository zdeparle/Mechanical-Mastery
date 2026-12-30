import figures from '../figures/heat/13'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'13', title:'Diffusion and convective mass transfer',
  question:'A wet instrument window dries faster in a draft. When would doubling the fan speed barely change the drying rate?',
  goals:['Distinguish diffusive flux from transport by the mixture velocity.','Relate a concentration gradient to a molar rate and a latent heat load.','Separate external film resistance from diffusion through a coating.'],
  needs:['Species balances and gradients.','Boundary layers and dimensionless convection coefficients.'],workshop:'10-02',
  onPaper: {
    after: 'Locate the resistance that actually matters',
    title: 'Can the coating explain the drying rate?',
    ask: 'Can any passive coating fit this drying record? The total concentration difference is 0.60 mol/m³, the gas coefficient is 0.020 m/s and the reported outward flux is 0.015 mol/(m²·s). Assume steady dilute transfer through a uniform coating and gas film in series, equal areas, unit partition coefficient, no internal source and positive finite diffusivity.',
    steps: [
      {
        text: 'The two layers carry one flux. Dividing the full concentration drop by the flux gives the combined resistance.',
        math: 'R_{\\rm total}=\\frac{0.60}{0.015}=40\\ \\mathrm{s/m}',
      },
      {
        text: 'The gas film alone requires more resistance than the inferred total.',
        math: 'R_{\\rm coat}=R_{\\rm total}-\\frac1{k_m}=40-50=-10\\ \\mathrm{s/m}',
      },
      {
        text: 'For positive thickness the coating resistance δ/D must be positive. Stop the fit and check the concentration basis, exposed area and gas coefficient.',
      },
    ],
    verify:
      'Remove the coating in the model. Even that upper limit gives 0.020 × 0.60 = 0.012 mol/(m²·s), below the reported flux. A resistance measurement alone cannot identify which assumption failed.',
  },
  sections:[
    s('Follow one species through a mixture',
      t('Choose x positive from the wet surface into the gas. Let cA be the molar concentration of species A. Across a plane fixed in the room, the total molar flux includes transport by the molar-average mixture velocity u and diffusion relative to that velocity.'),
      t('For a binary mixture at uniform total molar concentration, a constant diffusivity DAB and no other driving forces, the one-dimensional form of Fick’s first law gives',String.raw`N_A=c_Au+J_A,\qquad J_A=-D_{AB}\frac{dc_A}{dx}`),
      t('Concentration decreases outward during drying, so the diffusive flux is positive. In steady equimolar counterdiffusion, one mole of B comes back for every mole of A leaving. The net molar flux vanishes and a plane film with no reaction has a linear concentration profile.')),
    s('Replace a boundary layer by a coefficient',
      t('For dilute transfer with negligible normal bulk drift, define km using the difference between surface and bulk molar concentrations. The coefficient has units of velocity. Multiply flux by the exposed area to find molar rate.',String.raw`N_A\simeq k_m(c_{A,s}-c_{A,\infty}),\qquad Sh_L=\frac{k_mL}{D_{AB}},\quad Sc=\frac{\nu}{D_{AB}}`),
      t('Sherwood compares mass transfer with diffusion on the chosen length. Schmidt compares momentum diffusivity to mass diffusivity. A heat-transfer analogy requires corresponding geometry, boundary conditions and flow regime. In a laminar flat-plate analogy with fixed fluid properties, Sh can scale like the square root of velocity.'),
      t('To estimate the heat needed for evaporation, convert moles to mass with molar mass M and use the latent heat per unit mass. If the surface cools as it dries, its equilibrium vapor concentration changes too.',String.raw`\dot Q_{\rm latent}=\dot n_A M_A h_{fg}`)),
    s('Locate the resistance that actually matters',
      t('Suppose A crosses a porous layer of thickness δ, then a moving gas film. With steady dilute transfer, unit partition coefficient, constant area, no generation and the same concentration scale, both layers carry the same flux. Add the concentration drops.',String.raw`N_A=\frac{c_{A,0}-c_{A,\infty}}{\delta/D_{\rm eff}+1/k_m}`),
      t('As the fan increases km, the gas resistance shrinks. If δ/Deff dominates, the fan has little influence. If concentration jumps at a material interface, use the equilibrium partition relation before adding resistances.'),
      t('A stagnant carrier gas is a different boundary condition from equimolar counterdiffusion. For a steady isothermal binary gas film of thickness L with NB = 0, molar-average motion carries A too. Let y be the mole fraction of A and c the constant total molar concentration. With B stagnant, the total molar flux cu equals NA. Bulk motion therefore contributes cAu = yNA. Subtract it from the total A flux before integrating (1 − y)NA = −cDAB dy/dx.',String.raw`N_A=\frac{cD_{AB}}{L}\ln\!\left(\frac{1-y_{\infty}}{1-y_s}\right)`)),
    {title:'How do you add resistances across a concentration jump?',steps:[
      {text:'A dilute vapor moves steadily through a 0.10 mm coating and then a gas film. In the coating use diffusivity 1.0 × 10⁻⁶ m²/s and source concentration 0.80 mol/m³. The gas bulk is at 0.10 mol/m³ with coefficient 0.010 m/s. At the interface the coating concentration is twice the gas concentration c. Assume one-dimensional transfer with no reaction.'},
      {text:'The coating and gas resistances are each 100 s/m on their own concentration scales. They carry the same outward molar flux N. Express the two drops using the gas-side interface concentration.',
        math:'100N=0.80-2c,\\qquad100N=c-0.10'},
      {text:'Eliminate c. The partition ratio multiplies the gas resistance when expressing both drops in coating units.',
        math:'N=\\frac{0.80-2(0.10)}{100+2(100)}=0.0020\\ \\mathrm{mol/(m^2\\,s)}'},
      {text:'The interface concentrations are 0.30 mol/m³ in the gas and 0.60 mol/m³ in the coating. Doubling the gas coefficient raises flux only to 0.0030 mol/(m²·s) because the coating still resists transfer.'}
    ]}
  ],
  worked:[
    ex('Track units through a membrane','In an equimolar plane diffusion model the concentration falls from 6 to 2 mol/m³ over 0.50 mm. Use D = 1.5 × 10⁻⁹ m²/s and area 0.20 m². Find the molar rate.',[
      t('The gradient is (2 − 6)/0.00050 = −8000 mol/m⁴. Multiplication by −D gives 12 × 10⁻⁶ mol/(m²·s).'),
      t('The area converts this flux to 2.4 × 10⁻⁶ mol/s or 2.4 μmol/s.')],
      'Swapping the two boundary concentrations reverses the flux.'),
    ex('Estimate an evaporation load','A dilute surface model gives km = 0.020 m/s, a vapor concentration excess of 0.50 mol/m³ and area 0.30 m². Use M = 0.018 kg/mol and hfg = 2.40 MJ/kg. Find the latent heat rate needed to maintain this surface state.',[
      t('The molar rate is 0.020 × 0.50 × 0.30 = 0.0030 mol/s. Multiplication by M gives 0.000054 kg/s.'),
      t('Maintaining the same surface state needs 0.000054 × 2.40 × 10⁶ = 129.6 W just for evaporation.')],
      'A smaller energy supply undermines a fixed surface-temperature assumption.'),
    ex('Test the dilute approximation','In a stagnant-carrier film y falls from 0.40 at the surface to 0.10 outside. Compare the exact constant-property flux with the equimolar estimate for the same end states.',[
      t('The logarithmic factor is ln(0.90/0.60) ≈ 0.4055. The linear factor is 0.40 − 0.10 = 0.30.'),
      t('The flux with zero carrier flux is 0.4055/0.30 ≈ 1.352 times the linear estimate.')],
      'The factors approach each other when both mole fractions are small.')
  ],
  practice:[
    num('A dilute gas concentration drops by 3 mol/m³ across a 5 mm plane film. Use D = 2 × 10⁻⁵ m²/s and equimolar counterdiffusion. Find the outward flux in mmol/(m²·s).','Molar flux','mmol/(m²·s)',12,.002,'Find the gradient in mol/m⁴ before converting the flux to millimoles.',[
      t('Take the concentration drop in the outward direction. For a steady film with no reaction, the gradient is −3/0.005 mol/m⁴. Multiplying by −D gives 0.012 mol/(m²·s) = 12 mmol/(m²·s) outward.')],
      'A halved thickness at fixed end concentrations would double the flux.',[[.012,'The number in mol/(m²·s) still needs conversion if you answer in millimoles.']]),
    num('An average Sherwood number of 200 applies to a surface of length 0.10 m. Diffusivity is 2.5 × 10⁻⁵ m²/s. Find the mean mass transfer coefficient.','Coefficient','m/s',.05,.0001,'Solve Sh = kmL/D for km.',[
      t('The coefficient is 200 × 2.5 × 10⁻⁵/0.10 = 0.050 m/s.')],
      'Dividing m²/s by m leaves m/s.'),
    num('A carrier gas has kinematic viscosity 1.8 × 10⁻⁵ m²/s and species diffusivity 1.2 × 10⁻⁵ m²/s. Find the Schmidt number.','Schmidt number','',1.5,.001,'Place momentum diffusivity in the numerator.',[
      t('The ratio ν/D is 1.8/1.2 = 1.50.')],
      'Momentum diffuses faster in this example.'),
    decide('In a series mass-transfer model the gas film supplies 5% of total resistance and the coating supplies 95%, both on the same basis. Only the gas coefficient doubles. At fixed overall concentration difference, how does flux change?',[
      ['It rises roughly 2.6%.','Total resistance changes to 0.975 of its previous value.'],['It doubles.','The coating still accounts for almost all of the drop.'],['It falls by 5%.','Lowering a series resistance increases the flux at a fixed driving difference.']],0,'Halve just the gas resistance.',[
      t('The new flux ratio is 1/(0.95 + 0.05/2) ≈ 1.02564.')],
      'Even infinite gas conductance would increase flux by only about 5.3%.')
  ],
  assignment:assignment('Separate two drying resistances','In two synthetic steady runs the same coated panel has a fixed concentration driving difference of 0.80 mol/m³. At gas coefficients 0.010 and 0.020 m/s, measured molar fluxes are 0.0040 and 0.00533 mol/(m²·s). Assume dilute transfer, constant concentration at the source, unit partition coefficient and a constant coating resistance. The coating is 0.20 mm thick.',
    ['Fit the coating resistance using only the first run and infer the effective diffusivity.','Predict the second flux and compare with the supplied observation using a 1% relative band based on the predicted flux.','Estimate the upper bound on flux from increasing fan speed alone. Name a measurement that could invalidate the model.'],
    [t('The first total resistance is 0.80/0.0040 = 200 s/m. Gas contributes 100 s/m, leaving 100 s/m in the coating. Deff = 0.00020/100 = 2 × 10⁻⁶ m²/s.'),
     t('The second gas resistance is 50 s/m. The prediction is 0.80/150 ≈ 0.005333 mol/(m²·s). The observed-minus-predicted difference divided by the unrounded prediction is −0.0625%, within the stated band.'),
     t('At infinite gas conductance the model tends to 0.0080 mol/(m²·s). Check surface temperature and source concentration independently during drying. Their drift could change the driving force even at fixed gas speed.')]),
  readings:[reading("Michigan Tech · Fick’s law","https://pages.mtu.edu/~fmorriso/cm3120/lectures/2020CM3120HandNotes_lect13%28FicksLaw%29.pdf",'Distinguish flux through a stationary plane from flux relative to the mixture.'),reading("Mass transfer and boundary layers · NAU course archive","https://sce.nau.edu/capstone/projects/ME/2025/SP25toF25_SRPEvap/Documents/Mass%20Transfer%20II-%20lecture%20note%206.pdf",'Identify what a mass transfer coefficient represents in a flowing stream.'),reading("Lienhard and Lienhard · A Heat Transfer Textbook, third edition","https://people.sabanciuniv.edu/syesilyurt/courses/me309/ahttv124.pdf",'Compare heat and mass transfer and examine the limits of the analogy.')]
} satisfies Week
