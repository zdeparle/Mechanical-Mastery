import drawings from '../../figures/cases/thermo/07'
import type {StudyCase} from '../types'
import {text as t, numerical as num, decide} from '../../instruction'

export default {
  drawings,
  title:'What reaches the vapour meter?',
  weeks:['02','04','06','07'],
  setup:'A window shows mostly vapour in a fast jet. What else determines the vapour mass rate after separation?',
  main:{
    brief:'A fictional fluid enters an insulated restriction as compressed liquid at 0.720 kg/s with specific enthalpy 442 kJ/kg and speed 25 m/s. The exit jet moves at 155 m/s and enters a large insulated separator at the jet pressure. At that pressure the saturated liquid and vapour enthalpies are 315 and 1180 kJ/kg, and their specific volumes are 0.00118 and 0.182 m³/kg. Treat the jet as a homogeneous equilibrium mixture with both phases at the same speed. The separator slows the stream and sends saturated liquid and saturated vapour to separate outlets with negligible kinetic energy. Assume steady flow, no shaft work, no elevation change and no pressure change after the restriction. Use positive outlet mass rates.',
    tasks:[
      num('What percentage of the jet mass is vapour just before it slows down?','Jet quality','%',13.329479768786129,.015,
        'Track specific enthalpy plus kinetic energy through the restriction. Convert joules per kilogram to kilojoules per kilogram before combining terms.',
        [t('Acceleration takes 11.70 kJ/kg from static enthalpy. The remaining 430.30 kJ/kg lies between the saturation values. The corresponding vapour mass fraction is 13.3295%.',String.raw`h_j=442+\frac{25^2-155^2}{2000},\qquad x_j=\frac{430.30-315}{1180-315}=0.133295`)],
        'If both speeds were equal, the static enthalpy would stay at its inlet value. The faster exit reduces the vapour fraction.',
        [[14.6820809249,'Constant static enthalpy assumes a negligible change in kinetic energy. The jet speed matters here.']]),
      num('In the uniform jet model, what percentage of a small mixture volume is occupied by vapour?','Vapour volume','%',95.95483996110336,.025,
        'Take one kilogram of mixture. Multiply each phase mass by its own specific volume before forming the volume ratio.',
        [t('Per kilogram of mixture, vapour occupies about 0.02426 m³ and liquid 0.00102 m³. Using the unrounded volumes gives 95.955% vapour by volume.',String.raw`\phi=\frac{x_j v_g}{x_j v_g+(1-x_j)v_f}=0.95955`)],
        'The fractions would agree for equal specific volumes. Here the specific volumes differ by a factor of 154.',
        [[13.3294797688,'This is a mass percentage. The much larger vapour specific volume changes what occupies the viewing region.']]),
      num('Predict the steady vapour mass rate at the original separator outlet.','Vapour rate','g/s',105.97109826589594,.04,
        'Draw one boundary around both pieces of equipment. The high-speed internal stream then disappears from the external balance.',
        [t('The slow outlets carry the full inlet energy. Subtract the enthalpy that would leave if all 0.720 kg/s were saturated liquid. Each kilogram per second converted to vapour then requires 865 kW. Multiply the rate in kg/s by 1000 to obtain 105.971 g/s.',String.raw`\dot m_g=\frac{0.720(442+25^2/2000-315)}{865}=0.105971\ \mathrm{kg/s}`)],
        'The liquid rate of about 0.61403 kg/s restores the total inlet mass rate.',
        [[95.9722543353,'This is vapour crossing the jet section. The subsequent loss of directed kinetic energy changes the equilibrium split.']]),
      decide('How can the separator deliver more vapour than crosses the jet section with no external heater?',[
        ['The jet loses directed kinetic energy, leaving more enthalpy in the slow outlet streams.','Total flow energy is conserved. At the fixed downstream pressure the enthalpy increase changes the equilibrium quality.'],
        ['An insulated separator preserves the two phase masses separately.','Total mass is conserved. A phase can gain or lose mass by evaporation or condensation.'],
        ['The separator adds a second flow-work term to the inlet enthalpy.','The pressure-volume work is already included in enthalpy. Adding it twice would invent an input.']
      ],0,'Compare the two control volumes at the same pressure. Which term present at the internal boundary vanishes at both slow outlets?',
        [t('The jet brings 0.720 × 155²/2000 = 8.649 kW as kinetic energy. Dividing by the latent enthalpy predicts about 10.0 g/s of additional vapour.')],
        'Keeping the same outlet speed as the jet would remove this source of extra enthalpy.')
    ],
    defend:'How would you audit a report that multiplies the observed vapour volume percentage by the total inlet mass rate?',
    review:[
      t('Specify the sampling section and the quantity being counted. Equal phase speed allows a volume occupancy to represent a volumetric flow fraction.'),
      t('Recover mass by dividing each volume by the corresponding specific volume. The liquid contributes most of the mass despite occupying very little of the jet.'),
      t('Propagate the resulting mixture energy through the separator. A downstream meter can reflect this phase change.')
    ]
  },
  transfer:{
    brief:'A disturbed separator now admits 0 to 4.00 kW of heat, positive inward. Its upper meter reads 0.119 kg/s of total flow. All vapour leaves at the top, possibly accompanied by saturated liquid droplets. Only saturated liquid leaves below. Keep the original inlet conditions, pressure and slow outlets. Treat the meter and heat bounds as exact.',
    tasks:[
      num('What is the smallest liquid mass rate consistent with the upper meter and heat bound?','Minimum droplets','g/s',8.404624277456654,.025,
        'First maximize vapour production over the allowed heat inputs. Additional saturated liquid sent upward still has the same enthalpy as the bottom stream.',
        [t('The largest possible vapour rate is the original rate plus 4/865 kg/s, or 110.595 g/s. Subtract it from the indicated 119 g/s to obtain at least 8.405 g/s of liquid.')],
        'Even the most favourable heating assumption leaves a positive gap between upper flow and total vapour production.',
        [[13.0289017341,'This assumes zero heat. More heat allows more vapour and therefore fewer droplets.']]),
      decide('Would a thermometer at saturation temperature in the upper line disprove the droplet estimate?',[
        ['Yes, because every droplet would make the line subcooled.','A saturated liquid droplet can coexist with saturated vapour at the same temperature.'],
        ['No, because saturation temperature leaves quality unknown.','An independent phase separation or enthalpy measurement is needed to distinguish the phase masses.'],
        ['Yes, because the upper meter measures vapour alone.','The instrument reads the total mass routed through the upper line.']
      ],1,'Consider two equilibrium mixtures at the same pressure with slightly different proportions.',
        [t('Both mixtures share the saturation temperature. Even an exact temperature cannot resolve this difference.')],
        'The two pure saturation endpoints also have the same temperature at a given pressure.')
    ],
    defend:'What heat input would a claim of dry upper flow require? Explain what would have to change for that claim to become plausible.',
    review:[
      t('Supplying 0.119 kg/s of dry vapour requires 0.119 × 865 kW above the saturated-liquid baseline. The incoming stream supplies only 91.665 kW above it.'),
      t('The 11.27 kW difference exceeds the stated heat allowance. Revisit the inlet energy, meter basis or heat bound before discarding the droplet explanation.')
    ]
  },
  rubric:[
    'Did I convert kinetic energy to the same units as enthalpy at each boundary?',
    'Did I distinguish vapour occupancy in the jet from the mass of vapour at the separator outlet?',
    'Did I choose the heat bound that minimizes entrainment and test the dry-flow alternative with an energy balance?'
  ]
} satisfies StudyCase
