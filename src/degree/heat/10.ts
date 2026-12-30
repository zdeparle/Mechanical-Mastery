import figures from '../figures/heat/10'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'10', title:'Emission, irradiation and radiation exchange',
  question:'A polished cover and a matte cover run at the same temperature. Why might a thermal camera report very different readings?',
  goals:['Separate thermal emission, reflection and net radiation.','Use view-factor reciprocity and enclosure summation correctly.','Estimate exchange between diffuse gray surfaces and identify when a simpler model applies.'],
  needs:['Absolute temperature and energy rates per unit area.','Series resistance models and a surface energy balance.'],workshop:'11-03',
  onPaper: {
    after:"Use geometry before solving temperatures",
    title:"Does the enclosure behave like a large black room?",
    ask:"A hot sphere of area 0.100 m² sits inside a concentric spherical wall of area 0.400 m². Both are isothermal opaque diffuse gray surfaces. Their blackbody emissive powers are 1200 and 400 W/m² and emissivities 0.80 and 0.25, respectively. Only radiation crosses the vacuum gap. Does the sphere shed at least 50 W? Compare with treating the wall as a very large black enclosure at the same wall temperature.",
    steps:[
      {text:"Every ray leaving the sphere reaches the wall. Reciprocity gives the fraction of wall radiation reaching the sphere. The rest returns to the wall.",
        math:"F_{12}=1,\\qquad F_{21}=0.100/0.400=0.25,\\qquad F_{22}=0.75"},
      {text:"Let J₁ and J₂ be the two radiosities in W/m². The sphere receives J₂. The wall receives a weighted combination of the two radiosities, including its own.",
        math:"J_1=960+0.20J_2,\\qquad J_2=100+0.75(0.25J_1+0.75J_2)"},
      {text:"Substitute the first equation into the second to obtain J₂ = 700 W/m² and J₁ = 1100 W/m². The sphere misses the requirement.",
        math:"Q_1=0.100(1100-700)=40.0\\ \\mathrm W"},
      {text:"A black enclosure would send only 400 W/m² back. The simpler estimate gives 0.100 × 0.80 × (1200 − 400) = 64.0 W and would predict a pass."},
    ],
    verify:"The enclosure wall in this model receives 0.25 × 1100 + 0.75 × 700 = 800 W/m² and sends out 700 W/m². Its net gain over 0.400 m² is 40.0 W, equal to the sphere’s loss.",
  },
  sections:[
    s('Distinguish the energy arriving from the energy leaving',
      t('Irradiation G is the incoming radiant power per unit area. Radiosity J is all power leaving the surface per unit area. For an opaque surface this includes thermal emission and reflection. An ideal black surface absorbs all incoming radiation and emits at the blackbody rate.'),
      t('Approximate a real surface as diffuse and gray with emissivity ε and equal absorptivity under the modeled radiation field. Its reflectivity is then 1 − ε. Use absolute temperature in the Stefan–Boltzmann law.',String.raw`E_b=\sigma T^4,\qquad J=\varepsilon E_b+(1-\varepsilon)G,\qquad q''_{\rm net,out}=J-G`),
      t('A low-emissivity surface can reflect nearby hot objects. A thermal imager senses radiation in a spectral band and infers temperature from a calibration model. The total hemispherical gray-body equation explains the sensitivity to reflections, but a quantitative camera correction needs band-specific data.')),
    s('Use geometry before solving temperatures',
      t('A diffuse view factor Fij is the fraction leaving surface i that reaches j directly. In a closed enclosure every outgoing ray strikes a surface. Reciprocity links the two directions through their areas.',String.raw`\sum_j F_{ij}=1,\qquad A_iF_{ij}=A_jF_{ji}`),
      t('A planar or convex outward face does not see itself. A concave enclosure wall can. Include all walls and apertures in the summation. A large surface can receive every ray from a small object while sending only a small fraction of its own radiation back.'),
      t('In a nonparticipating space, each diffuse patch j with uniform radiosity sends Aj Fji Jj to surface i. Divide by Ai and apply reciprocity to get Fij Jj. Sum these contributions over all emitting surfaces to obtain the irradiation at i. The unknown radiosities of reflective surfaces are coupled because each can reflect the radiation it receives.')),
    {title:'Can a darker coating change the equilibrium of a shield?',steps:[
      {text:'One 0.10 m² flat face of a thin isothermal shield sees a black heater at 600 K and black walls at 300 K. Its back and edges are insulated. The 0.040 m² heater sends half its diffuse emission to the shield. Assume a transparent gap, no convection or internal heating and an opaque gray shield with positive emissivity.'},
      {text:'Reverse the known view factor using areas. The flat face has no self-view. The remainder of its view belongs to the walls.',
        math:'F_{s,h}=\\frac{0.040(0.50)}{0.10}=0.20,\\qquad F_{s,w}=0.80'},
      {text:'At equilibrium absorption balances emission. The same emissivity multiplies both terms under the gray model, so it cancels.',
        math:'T_s=[0.20(600)^4+0.80(300)^4]^{1/4}\\approx424.3\\ \\mathrm K'},
      {text:'Changing emissivity alone would change the approach rate for a shield with finite heat capacity. A different heater view would change the equilibrium itself.'}
    ]},
    s('Select the simplest model supported by the geometry',
      t('For a small gray body surrounded by a very large isothermal enclosure at Tsur, irradiation approaches σTsur⁴. Net exchange reduces to εσA(Ts⁴ − Tsur⁴). Convection can act concurrently and uses its own fluid temperature.'),
      t('For two very large parallel, opaque, diffuse gray plates with view factor one, multiple reflections change the denominator. Plate 1 receives G₁ = J₂ and plate 2 receives G₂ = J₁. Both surface equations therefore contain the same net flux q = J₁ − J₂. The three drops from blackbody power at plate 1 to J₁, then J₂, then blackbody power at plate 2 are q(1 − ε₁)/ε₁, q and q(1 − ε₂)/ε₂. Adding the drops gives the net flux below.',String.raw`q''_{1\to2}=\frac{\sigma(T_1^4-T_2^4)}{1/\varepsilon_1+1/\varepsilon_2-1}`),
      t('The two-plate result returns blackbody exchange for ε₁ = ε₂ = 1. Equal temperatures give zero net transfer. For coupling radiation to a resistance model, factor the fourth-power difference into (T₁ − T₂)(T₁ + T₂)(T₁² + T₂²). The resulting effective coefficient depends on the temperatures.'))
  ],
  worked:[
    ex('Separate emission and reflection','A gray opaque plate at 400 K has ε = 0.60 and receives G = 500 W/m². Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Find radiosity and net outward flux.',[
      t('Blackbody emissive power is 1451.52 W/m². The plate emits 870.912 W/m² and reflects 0.40 × 500 = 200 W/m².'),
      t('Radiosity is 1070.912 W/m². Subtracting irradiation leaves 570.912 W/m² net outward.')],
      'Emission less absorbed irradiation gives the same result, 870.912 − 300.'),
    ex('Close an enclosure','A convex 0.10 m² object sits inside a 2.0 m² enclosure wall. The two surfaces form a closed enclosure. Find both wall view factors.',[
      t('All radiation leaving the object reaches the wall. Reciprocity gives Fwall,object = 0.10/2.0 = 0.05.'),
      t('The remaining 0.95 is the wall’s self-view factor.')],
      'The wall is concave when viewed from the enclosed space.'),
    ex('Exchange between gray plates','Two large parallel plates are at 500 and 300 K. Emissivities are 0.80 and 0.60. Assume opaque diffuse gray surfaces and unit mutual view factor. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴) to find the net radiative flux.',[
      t('The blackbody difference is 3084.48 W/m². The gray resistance factor is 1/0.80 + 1/0.60 − 1 = 1.9167.'),
      t('The net rate per unit area is about 1609.29 W/m² from hot to cold.')],
      'Multiplying the numerator by the product of emissivities would ignore repeated reflections.')
  ],
  practice:[
    num('A black surface is at 400 K. With σ = 5.67 × 10⁻⁸ W/(m²·K⁴), find emitted power per area.','Emission','W/m²',1451.52,.1,'Use the fourth power of absolute temperature.',[
      t('Blackbody emission is 5.67 × 10⁻⁸ × 400⁴ = 1451.52 W/m².')],
      'The surrounding temperature would be needed for net exchange.'),
    num('Surface 1 has area 0.50 m² and sends 80% of its diffuse radiation to surface 2 of area 2.0 m². Find the reverse view factor F₂₁.','Reverse factor','',.2,.0001,'Equate the area-weighted view factors.',[
      t('F₂₁ = 0.50 × 0.80/2.0 = 0.20.')],
      'The reverse fraction is smaller because the second area is larger.',[[.8,'The same fraction in both directions would require equal areas for this nonzero exchange.']]),
    num('A 0.10 m² convex surface at 400 K and ε = 0.80 faces a very large 300 K enclosure. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Find net outward radiation.','Net rate','W',79.38,.02,'Subtract the fourth powers before multiplying by area and emissivity.',[
      t('Treat the surface as diffuse gray with a full view of the large isothermal enclosure. The blackbody emission difference is σ(400⁴ − 300⁴) = 992.25 W/m². Multiplying by 0.80 × 0.10 gives 79.38 W.')],
      'The large enclosure sends energy back to the surface.',[[116.1216,'That is the emitted power before allowing for absorbed irradiation.']]),
    decide('A polished metal target appears warmer when a hot lamp moves into the reflected line of sight, while a bonded reference probe stays steady. Which effect should be checked first?',[
      ['A change in the value of the Stefan–Boltzmann constant.','That constant does not depend on the surface.'],['The reflected background in the camera band.','A low-emissivity opaque surface can return a large reflected component.'],['A sudden increase in the target area.','The area change is unsupported by the reported geometry.']],1,'List all the contributions to radiation leaving an opaque surface.',[
      t('The camera sees reflected as well as emitted energy. Control the background and compare with a surface of known band emissivity at a verified temperature.')],
      'A spectral instrument needs an appropriate spectral model.')
  ],
  assignment:assignment('Choose a finish for a warm panel','A 0.20 m² panel operates at 355 K in 305 K air with large isothermal surroundings also at 305 K. Convection coefficient is 6 W/(m²·K). Two gray finishes have emissivities 0.20 and 0.80. Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴). Other paths are negligible. The device must reject 110 W at a panel temperature no higher than 355 K.',
    ['Compute the convection term and both net radiative contributions at the limit.','Decide which finish meets the nominal requirement.','Repeat the reasoning qualitatively for surroundings warmer than the panel, with the air still at 305 K.'],
    [t('Convection removes 6 × 0.20 × 50 = 60 W. The common blackbody difference is about 409.86 W/m². Multiplying by 0.20 m² and each emissivity gives 16.39 and 65.58 W.'),
     t('At the limit the totals are about 76.39 and 125.58 W. Only the higher-emissivity option meets the nominal 110 W requirement. Confirm local panel temperatures and uncertainty before a release decision.'),
     t('Warmer radiative surroundings reverse the sign of net radiation. With the same air-side term the high-emissivity surface would absorb more net radiation. Neither could reject 110 W at this limit under that changed condition.')]),
  readings:[reading("MIT Unified Engineering · 19.1 Ideal Radiators","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node134.html",'Identify the blackbody reference and the temperature scale.'),reading("MIT Unified Engineering · 19.2 Kirchhoff’s law and real surfaces","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node135.html",'Compare emission, absorption and reflection at a surface.'),reading("MIT Unified Engineering · 19.3 Radiation Heat Transfer Between Planar Surfaces","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node136.html",'Derive the resistance factor for parallel gray plates.'),reading("MIT Unified Engineering · 19.4 Radiation Heat Transfer Between Arbitrary Surfaces","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node137.html",'Apply reciprocity and enclosure summation to a geometry with unequal areas.')]
} satisfies Week
