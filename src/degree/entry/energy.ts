import figuresE1 from '../figures/returns/energy/E1'
import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    drawings:figuresE1,
    skill: 'Close a steady-flow energy balance',
    repair: {
      title: 'Convert energy per unit mass into stream power',
      why: 'The control volume in Thermodynamics distinguishes enthalpy carried by a stream from power crossing a shaft. An energy system budget needs both in the same units.',
      url: '/courses/thermo/06',
      steps: [
        text('A steady stream of 0.40 kg/s loses 90 kJ/kg of enthalpy in a device. Ignore changes of speed and elevation. The stream releases 36 kW.'),
        text('If the casing loses 4 kW as heat, 32 kW remains for shaft output.'),
        text('The two outgoing rates add to the stream decrease. A casing heat gain would enter with the opposite sign.')
      ]
    },
    checks: [
      numerical('A steady compressor accepts 85 kW of shaft power and loses 10 kW of heat to the room. A single stream flows at 1.5 kg/s. Ignore changes of speed and height. Find the outlet enthalpy minus inlet enthalpy per unit mass.',
        'Specific enthalpy rise', 'kJ/kg', 50, 0.001, 'Find the rate of energy retained by the stream before dividing by mass flow.',
        [text('The stream gains 85 − 10 = 75 kW. Each second 1.5 kg carries this increase.'),text('The specific rise is 75/1.5 = 50 kJ/kg.')],
        'Multiplying 50 kJ/kg by 1.5 kg/s and adding 10 kW restores the shaft input.',
        [[75, '75 kW is the rate retained by the entire stream.'], [95/1.5, 'Casing heat loss transfers part of the shaft input away from the stream.']]),
      decide('Two streams of the same fluid mix steadily at 1 and 3 kg/s with specific enthalpies 100 and 180 kJ/kg respectively. The chamber is adiabatic with no shaft work and negligible kinetic and potential energy changes. Find the single outlet specific enthalpy.',
        [['140 kJ/kg', 'The simple mean assigns equal weight to unequal mass flows.'],
         ['160 kJ/kg', 'The higher-enthalpy stream carries three quarters of the mass.'],
         ['640 kJ/kg', '640 kW is the combined inlet enthalpy rate. The outlet carries four kilograms each second.']],
        1, 'Add the two enthalpy rates and divide by the total outlet mass flow.',
        [text('The inlet rates sum to 1 × 100 + 3 × 180 = 640 kW.'),text('The total flow is 4 kg/s. Dividing yields 160 kJ/kg.')],
        'The outlet lies between both inlet values and closer to 180 kJ/kg.')
    ]
  },
  {
    skill: 'Match cycle performance to useful output',
    repair: {
      title: 'Distinguish delivered heat from removed heat',
      why: 'The same cycle can serve a refrigerator or a heat pump. Thermodynamics uses separate coefficients of performance for the two useful outputs.',
      url: '/courses/thermo/09',
      steps: [
        text('A cyclic device takes 2 kW of work and removes 6 kW of heat from a cold space. The hot side must receive 8 kW when these are the only transfers.'),
        text('Cooling performance is 6/2 = 3. Heating performance is 8/2 = 4.'),
        text('Their difference is one because the input work appears as part of the heat delivered on the hot side.')
      ]
    },
    checks: [
      decide('A cyclic unit takes 4 kW of electrical power and delivers 18 kW of heat to a room. Its only other transfer is heat absorbed from outdoors. Which expression gives the heating coefficient of performance?',
        [['(18 − 4)/4', 'The numerator is the heat drawn from outdoors. That ratio describes the cold side.'],
         ['4/18', 'This is input per unit of useful heat. The coefficient uses the reciprocal ratio.'],
         ['18/4', 'Heating service uses delivered room heat divided by power consumed.']],
        2, 'Name the useful transfer from the perspective of the room.',
        [text('The room receives 18 kW. The unit requires 4 kW to move heat.'),text('The heating coefficient is 18/4 = 4.5.')],
        'Outdoor heat absorption is 14 kW, so the associated cold-side coefficient is 3.5.'),
      numerical('A heat engine receives 250 kW from its hot source and rejects 175 kW to its sink. Its only remaining transfer is net work output. Find its thermal efficiency as a percentage.',
        'Thermal efficiency', '%', 30, 0.001, 'Use work delivered divided by heat supplied over the same interval.',
        [text('Net output is 250 − 175 = 75 kW.'),text('The efficiency is 75/250 = 0.30, or 30%.')],
        'The rejected fraction is 70%. It adds to the useful fraction to give 100%. Reservoir temperatures would be needed to check the reversible limit.',
        [[70, '70% is the rejected fraction.'], [75, '75 kW is the work rate before division by thermal input.']])
    ]
  },
  {
    skill: 'Check an exchanger against both stream limits',
    repair: {
      title: 'Compare heat capacity rates',
      why: 'Heat Transfer bounds passive exchange using the smaller heat capacity rate. A plant heat-recovery estimate must fit inside that bound.',
      url: '/courses/heat/12',
      steps: [
        text('Two single-phase streams enter at 100 and 20 °C with constant heat capacity rates of 2 and 5 kW/K. Ignore external loss and work.'),
        text('An 80 K change would release 160 kW from the hot stream or absorb 400 kW into the cold stream. The smaller limit governs.'),
        text('This sets an upper bound. A finite exchanger still needs temperature differences between the fluids to transfer heat.')
      ]
    },
    checks: [
      {...numerical("A passive, insulated two-stream exchanger has inlet temperatures of 95 and 35 °C. Its constant heat capacity rates are 1.2 kW/K hot and 0.8 kW/K cold. Neither stream changes phase. Find the ideal upper bound on the heat transfer rate.",
        "Upper bound", "kW", 48, 0,
        "Allow the smaller-capacity stream to approach the opposite inlet temperature.", [
          text("The largest available temperature span is 60 K."),
          text("The smaller rate, 0.8 kW/K, gives the bound 0.8 × 60 = 48 kW."),
        ],
        "At that limit the cold outlet would reach 95 °C. The hot stream would fall by 40 K to 55 °C.",
        [[72, "72 kW uses the larger rate and would require the cold stream to exceed the hot inlet temperature."], [60, "60 K is the available temperature difference."]]),context:"specified limit",
        limitFeedback:{
          below:"This is below the ideal bound. Check how far the stream with the smaller heat-capacity rate can move toward the opposite inlet temperature.",
          above:"The cold stream would have to leave hotter than the hot inlet. Compute both capacity-rate bounds and use the smaller one.",
        }},
      decide('An insulated exchanger transfers 24 kW between two single-phase streams with no external work. The cold stream has constant heat capacity rate 3 kW/K and enters at 28 °C. Which cold outlet temperature follows?',
        [['36 °C', 'The stream gains 8 K because each kelvin of rise requires 3 kW.'],
         ['20 °C', 'The receiving stream warms as heat enters it.'],
         ['52 °C', 'A 24 K rise would require a capacity rate of 1 kW/K.']],
        0, 'Divide the heat gained per second by the heat capacity rate.',
        [text('The temperature rise is 24/3 = 8 K.'),text('Adding this interval to 28 °C gives 36 °C.')],
        'A rise of 8 K times 3 kW/K recovers the 24 kW duty.')
    ]
  }
] satisfies Entry[]
