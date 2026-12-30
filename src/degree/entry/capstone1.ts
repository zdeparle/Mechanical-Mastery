import {decide, numerical, text} from '../instruction'
import type {Entry} from './types'

export default [
  {
    skill: 'Turn a cycle requirement into a time allowance',
    repair: {
      title: 'Account for fixed tasks before dividing by travel',
      why: 'Mechanical Design builds drive requirements from a duty cycle. An initial project brief needs the available motion time before it can promise a speed.',
      url: '/courses/machine/01',
      steps: [
        text('A bench must inspect 12 items per minute in a steady sequence. That leaves 5 s per item. Loading and inspection take 1.5 s in total and cannot overlap the motion.'),
        text('The remaining 3.5 s must cover the complete out-and-back travel of 0.70 m. The mean speed during motion must reach at least 0.20 m/s.'),
        text('A real acceleration ramp can require a higher peak speed. This calculation only sets a lower bound.')
      ]
    },
    checks: [
      {...numerical("A fixture processes one part per cycle and must sustain 20 parts/min. Loading and inspection take 0.8 s and 0.7 s respectively. Neither overlaps any other activity. The remaining time covers a 0.30 m outbound stroke and equal return. Find the minimum mean speed during travel.",
        "Mean travel speed", "m/s", 0.4, 0,
        "Subtract both fixed times from one cycle and use the full distance traveled.", [
          text("A 3 s cycle leaves 3 − 0.8 − 0.7 = 1.5 s for 0.60 m of motion."),
          text("The required mean speed is at least 0.60/1.5 = 0.40 m/s."),
        ],
        "Using the whole travel window at 0.40 m/s just covers the return to the start. The signed displacement over the cycle is zero.",
        [[0.2, "0.20 m/s can result from counting just the outbound stroke or including the stationary time."], [0, "The cycle’s net displacement is zero. Speed uses the full distance."]]),context:"specified limit",
        limitFeedback:{
          below:"At that mean speed the round trip takes more than the travel window. Subtract both fixed tasks before dividing.",
          above:"The trip would finish early. Use the full remaining time to find the least mean speed during motion.",
        }},
      decide('A fixture must complete a 200 mm move in 1 s, starting and ending at rest. Velocity is continuous and the path is straight. Which statement about peak speed is justified?',
        [['A peak of exactly 200 mm/s suffices.', 'The start and stop consume positive time below that peak.'],
         ['The peak must exceed 200 mm/s.', 'The mean is 200 mm/s and the speed is below it near both endpoints.'],
         ['The peak must be exactly 400 mm/s.', 'A triangular speed profile would give 400 mm/s. Other profiles can enclose the same area.']],
        1, 'Compare the displacement with the area of a rectangle at the proposed peak speed.',
        [text('Even a rectangle at 200 mm/s for 1 s only just supplies the required displacement.'),
         text('A continuous ramp from and to zero removes area. The speed must exceed 200 mm/s somewhere to compensate.')],
        'Linear ramps of 0.2 s each with a 0.6 s plateau would cover the move with a peak of 250 mm/s.')
    ]
  },
  {
    skill: "Connect a thermal test to the hottest point",
    repair: {
      title: "Decide which heat capacity participates",
      why: "Heat Transfer distinguishes a local temperature from the mean for a whole part. A design team needs that distinction when it chooses where and when to measure a temperature limit.",
      url: "/courses/heat/05",
      steps: [
        text("A short pulse deposits 0.12 J into a thin coating. Its heat capacity is 0.060 J/K. Suppose the coating quickly becomes uniform but little heat leaves it during the pulse."),
        text("The rise in the coating is then 0.12/0.060 = 2 K. Using the 3 J/K capacity of the entire assembly would predict just 0.040 K."),
        text("The second estimate describes eventual redistribution if the assembly loses no heat. A later reading on the backing could miss the initial peak.")
      ]
    },
    checks: [
      decide("A pulsed lamp heats one small spot of a target. The brief limits the peak surface temperature anywhere on the target during the pulse. A small Biot number for convection to room air is the only evidence offered for using one temperature. Which test could establish compliance?", [
          ["Use one center probe because weak convection ensures a uniform pulse response.", "The Biot number compares internal conduction with air cooling. A localized pulse can still produce steep temperature gradients."],
          ["Read the entire target after it equilibrates to capture the pulse maximum.", "Heat can spread or escape before that reading. A later uniform temperature can be much lower than the transient peak."],
          ["Resolve the illuminated area during the pulse and bound any missed peak.", "The source varies in space and time. Sensor lag, hot spots between samples and measurement uncertainty matter to this claim."],
        ], 2, "Ask which heat-transfer process competes with spreading inside the target during the pulse.", [
          text("A low convection Biot number supports near-uniform cooling for suitable initial conditions. It does not compare the source duration with the time required to spread a local heat input."),
          text("Check where the maximum can occur and how rapidly it can develop. Choose spatial coverage and response time accordingly, and justify the remaining error bound."),
        ],
        "Shortening the pulse while holding its energy fixed can sharpen a local peak without changing the convection Biot number."),
      numerical("A small aluminum reference tile stays uniform in temperature. Its heat capacity is 1.8 J/K and its only heat loss is through a conductance of 0.070 W/K to air at 22 °C. At the instant the tile reaches 32 °C it is warming at 0.50 K/s. How much power is the tile absorbing from the lamp at that instant?",
        "Absorbed power", "W", 1.6, 0.0005,
        "Find the rate of energy storage and the heat flow to the air separately.", [
          text("Storage increases at 1.8 × 0.50 = 0.90 J/s. Heat leaves for the cooler air at 0.070 × (32 − 22) = 0.70 W."),
          text("The lamp supplies both rates. Its absorbed power is 0.90 + 0.70 = 1.60 W."),
        ],
        "At the same temperature a lamp input of 0.70 W would just balance the loss. Warming requires more.",
        [[0.9, "This accounts for stored energy alone. Heat is also leaving the tile at the measured temperature."], [0.2, "The air removes heat. Add that loss to the storage rate when recovering the input."]])
    ]
  },
  {
    skill: 'Distinguish a measured signal from the physical output',
    repair: {
      title: 'Check the instrument model at zero indicated error',
      why: 'Feedback Control separates command, measured output and true output. A concept can satisfy its controller’s target and still miss the physical requirement.',
      url: '/courses/controls/01',
      steps: [
        text('A displacement sensor reads 0.30 mm above the true position everywhere. A controller drives the indicated position to a 15.00 mm target.'),
        text('The actual position is then 14.70 mm even though the indicated error is zero.'),
        text('A reference measurement of the physical travel would identify the constant offset. Repeating the same biased measurement would leave it hidden.')
      ]
    },
    checks: [
      numerical('A controller makes a thermometer indicate exactly 55 °C. Separate calibration shows that the thermometer reads 1.5 degrees below the actual temperature throughout this range. Find the true temperature.',
        'Actual temperature', '°C', 56.5, 0.001, 'Write the displayed temperature in terms of the true temperature before solving.',
        [text('The display equals actual temperature minus 1.5 degrees.'),text('An indication of 55 °C therefore corresponds to 56.5 °C.')],
        'Applying the measured negative bias to 56.5 °C gives the 55 °C indication.',
        [[53.5, 'A true value below the indication would fit a thermometer that reads high.'], [55, '55 °C is the indication before applying the calibration.']]),
      decide('A sensor reports actual position plus an offset, with no rounding. Its displayed position is identical in two trials, but an independent reference shows a 0.10 mm rise in actual position. What changed?',
        [['The offset fell by 0.10 mm.', 'The same reading is possible if the offset cancels the entire true displacement.'],
         ['The offset rose by 0.10 mm.', 'The actual rise and the offset rise would add to a 0.20 mm rise on the display.'],
         ['The offset stayed fixed.', 'A fixed one-to-one relation maps equal readings to equal positions.']],
        0, 'Treat the indicated coordinate as the sum of actual position and a possible offset.',
        [text('The change in the indicated value is zero. A nonzero output change can be canceled by an equal and opposite offset change.'),
         text('Under this measurement model the offset must fall by 0.10 mm. The data alone do not explain what made it change.')],
        'If both readings were rounded, some true motion could go unreported even with a fixed offset.')
    ]
  }
] satisfies Entry[]
