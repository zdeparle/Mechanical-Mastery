import type { Values } from '../../rigs/types'

export type CaseStudy = {
  key: string
  /** Complete set of free choices, combined with the brief’s prescribed inputs. */
  setup: Values
  title: string
  prompt: string
  /** A particularly useful mark to inspect after the prediction. */
  inspect: number
  lesson: string
}

export const studies: Record<string, [CaseStudy, CaseStudy]> = {
  '01-04': [
    {
      key: 'sensor',
      setup: {
        release: 3.1,
        sensor: 0,
      },
      title: 'A catch at the wrong coordinate',
      prompt:
        'The parcel lands in the tray. The position panel keeps counting up on the return. Leave the timing alone and choose a channel the operator can trust.',
      inspect: 1,
      lesson:
        'At contact the belt has run 3.00 m out and 0.30 m back. The path counter reads 3.30 m while the center sits at 2.70 m. Only the signed channel reports that coordinate.',
    },
    {
      key: 'release',
      setup: {
        release: 3.25,
        sensor: 1,
      },
      title: 'A higher chute',
      prompt:
        'The chute now stands 2.00 m above the belt. The old timer drops the package behind the returning tray. How much freedom does the gate operator have?',
      inspect: 3.05,
      lesson:
        'The tray center stays in the catch zone from 3.30 to 3.70 s. Subtract about 0.639 s of flight from both endpoints before looking for available release times.',
    },
  ],
  '02-04': [
    {
      key: 'v2',
      setup: {
        v1: 0.64,
        v2: 0.62,
        v3: 0.65,
      },
      title: 'A missing speed marker',
      prompt:
        'Two markers survived a power cut. Reconstruct the middle command without touching either end ramp.',
      inspect: 0.7,
      lesson:
        'Each interval lasts one second. The two outer markers contribute 1.29 m in total. To reach the near edge at 1.99 m, the middle marker must reach 0.70 m/s. That is also the speed cap.',
    },
    {
      key: 'v1',
      setup: {
        v1: 0.75,
        v2: 0.67,
        v3: 0.67,
      },
      title: 'The tempting first ramp',
      prompt:
        'The director shortens the take. The final two markers are already locked. Can a faster departure recover the missing distance?',
      inspect: 0.76,
      lesson:
        'Travel is 0.90 s times the sum of the three marker speeds. Reaching even 1.99 m would require the first marker to exceed 0.87 m/s. The speed cap is 0.85 m/s and the first ramp gives a tighter limit.',
    },
  ],
  '03-04': [
    {
      key: 'duration',
      setup: {
        profile: 1,
        duration: 0.46,
      },
      title: 'A buffer that runs out of track',
      prompt:
        'The controller produces a triangular pulse. A technician suggests lengthening the stop until the peak drops below the instrument limit.',
      inspect: 0.52,
      lesson:
        'Removing 24 N·s with a triangular pulse needs at least 48/78 s, about 0.615 s. At an average speed of 1 m/s that uses more than 0.52 m. Here the geometry of the pulse rules out even the gaps between marks.',
    },
    {
      key: 'profile',
      setup: {
        duration: 0.53,
        profile: 1,
      },
      title: 'A different brake command',
      prompt:
        'The heavier cart has a 0.53 s stop programmed into its controller. Change the force history without changing that time.',
      inspect: 2,
      lesson:
        'A rectangular pulse steps straight to load. The falling ramp does too. A triangle starts and ends at zero, but peaks above 113 N. The half sine peaks at about 88.91 N and uses 0.53 m.',
    },
  ],
  '04-04': [
    {
      key: 'prediction',
      setup: {
        position: 3.6,
        prediction: 1,
      },
      title: 'Which foot moves first?',
      prompt:
        'The lamp must stay at 3.60 m. The stand holds under the working push. A colleague predicts sliding if the audience pushes harder. Review only that prediction.',
      inspect: 3,
      lesson:
        'Grip allows 0.40 × 800 N. The restoring moment is 640 N·m and the push acts 2 m above the floor. Both thresholds are 320 N, so the model cannot put one event first.',
    },
    {
      key: 'position',
      setup: {
        position: 3.55,
        prediction: 2,
      },
      title: 'The last row of seats',
      prompt:
        'The new floor has better grip. The push also acts higher up. Keep the forecast of left-foot lift and move the lamp until the stand meets the brief.',
      inspect: 3.4,
      lesson:
        'At 3.40 m the left foot carries just 2.5 N at the working push. Moving another 50 mm toward the audience cuts the lift threshold from 304 to 292 N. Greater grip cannot restore that missing moment.',
    },
  ],
  '05-04': [
    {
      key: 'outer',
      setup: {
        outer: 21,
        bore: 20,
      },
      title: 'A shaft that winds up',
      prompt:
        'A small bore carries oil through the shaft. Keep the bore at one fifth of the outside diameter and choose a stock size.',
      inspect: 23.5,
      lesson:
        'The 21 mm shaft passes the shear check and still twists more than 3°. A 23.5 mm shaft brings lag under 2°. Farther up the stock list, mass rules out sizes that look even stiffer.',
    },
    {
      key: 'bore',
      setup: {
        outer: 32,
        bore: 60,
      },
      title: 'Keep the outer journal',
      prompt:
        'The replacement shaft must keep its 32 mm outside diameter. The machinist can only change the bore fraction.',
      inspect: 80,
      lesson:
        'Making the bore larger removes mass and raises twist. At an 80% bore, the remaining 3.2 mm wall gives a mass near 2.48 kg and a twist near 1.81°. Check the next smaller bore against the mass budget.',
    },
  ],
  '06-04': [
    {
      key: 'height',
      setup: {
        height: 12,
      },
      title: 'A deeper mast',
      prompt:
        'The shop is drawing a rectangle of fixed area. One suggestion is to make it as tall as possible. Check both directions of buckling.',
      inspect: 24,
      lesson:
        'When height passes 20 mm the other side becomes the smaller dimension. At 24 mm height the width is about 16.67 mm. The weak-axis threshold is just 4.57 kN and falls further as the section gets taller.',
    },
    {
      key: 'height',
      setup: {
        height: 24,
      },
      title: 'Take away the guide',
      prompt:
        'The top guide is gone. A tall rectangle worked on the old stand. Which proportions still work with a free end?',
      inspect: 20.5,
      lesson:
        'Doubling the effective length divides the ideal threshold by four for a fixed section. The square now gives only 1.645 kN against a 1.50 kN requirement. Small changes to the weaker dimension matter.',
    },
  ],
  '07-04': [
    {
      key: 'delay',
      setup: {
        delay: 5.2,
        profile: 2,
      },
      title: 'Time the second push',
      prompt:
        'The two parts of a corner command already account for decay. The timer changes in hundredths of a millisecond. Check the corner and the steady print separately.',
      inspect: 4.92,
      lesson:
        'The first useful cancellation lies near half a damped period, about 4.97 ms. A little either way can work. At 4.92 ms the free residual is already about 5.92 µm against the 6 µm limit.',
    },
    {
      key: 'delay',
      setup: {
        profile: 1,
        delay: 4.97,
      },
      title: 'Two equal commands',
      prompt:
        'A replacement head is heavier. The controller sends two equal steps and lets you adjust their separation. Can timing alone recover the corner?',
      inspect: 5.55,
      lesson:
        'Half a damped period puts the two contributions nearly opposite, but the first has decayed. At 5.55 ms the free residual is about 12.19 µm even though the periodic amplitude is below 1 µm. Try compensating for decay.',
    },
  ],
  '08-04': [
    {
      key: 'torque',
      setup: {
        fraction: 0.5,
        torque: 20,
      },
      title: 'More torque, same bolt',
      prompt:
        'The joint sends half the external pull into the bolt while the faces touch. The crew can adjust torque on the line. Check both ends of the preload spread.',
      inspect: 17.5,
      lesson:
        'At 15.5 N·m the weak end leaves less than 0.50 kN of clamp. At 16 N·m it holds, but the fatigue index is already about 0.722. More preload raises mean stress while the closed-joint stress range stays fixed.',
    },
    {
      key: 'scatter',
      setup: {
        torque: 28,
        fraction: 0.25,
        scatter: 20,
      },
      title: 'A tighter installation process',
      prompt:
        'The higher load is fixed and the tightening tool is set to 28 N·m. Which allowed spreads in nut factor keep the mount clamped?',
      inspect: 10,
      lesson:
        'Narrower scatter helps at both ends. With ±10% spread the minimum clamp is about 0.727 kN and the highest stress is about 337 MPa. At ±15% the weakest installation misses the clamp requirement.',
    },
  ],
  '09-04': [
    {
      key: 'recovery',
      setup: {
        ratio: 2,
        hot: 560,
        recovery: 70,
      },
      title: 'A larger heat store',
      prompt:
        'The engine runs between 300 K and 560 K. A supplier offers a better regenerator. Check whether recovery alone can deliver the requested work.',
      inspect: 95,
      lesson:
        'The gas follows the same loop at every recovery setting. At 95% recovery, efficiency exceeds 42% but the area of that loop is still only 74.92 J. The brief calls for at least 80 J.',
    },
    {
      key: 'hot',
      setup: {
        ratio: 2.15,
        hot: 610,
        recovery: 95,
      },
      title: 'A warmer sink',
      prompt:
        'The piston travel is already set and the heat store is at its best allowed recovery. Find out how much heater adjustment the cylinder will tolerate.',
      inspect: 635,
      lesson:
        'At 635 K, work reaches about 90.69 J and peak pressure reaches 219.99 kPa absolute. One mark cooler misses the work requirement. One mark hotter crosses the pressure ceiling.',
    },
  ],
  '10-04': [
    {
      key: 'bypass',
      setup: {
        bypass: 5,
        speed: 94,
      },
      title: 'Between two valve marks',
      prompt:
        'The pump controller is locked at 94% speed. The bypass opens in five-point steps on the slider. Can one of those marks feed both coolers and the bypass?',
      inspect: 20,
      lesson:
        'At 20% the bypass gets just 0.992 L/min. At 25% both cooler flows fall short. The valve can also take a typed setting. Try 22% and compare each branch with its own minimum.',
    },
    {
      key: 'speed',
      setup: {
        bypass: 35,
        speed: 100,
      },
      title: 'The last speed increment',
      prompt:
        'One cooler has a new restriction. Leave the bypass at 35% and choose a pump speed that the motor can sustain.',
      inspect: 109,
      lesson:
        'At 109% speed the restricted cooler gets about 4.024 L/min and pump input reaches 27.29 W. One point slower misses the flow target. One point faster takes more than 28 W.',
    },
  ],
  '11-04': [
    {
      key: 'h',
      setup: {
        h: 18,
      },
      title: 'Several plausible cooling curves',
      prompt:
        'The cooldown test ran for one minute. Only the film coefficient is unknown. How many settings fit the entire trace within the stated error?',
      inspect: 23.5,
      lesson:
        'At 23.5 W/(m²·K) the RMS error over the 61 samples is about 0.376 K. The next setting fits exactly. A third lies within tolerance even though it cools the model a little too quickly.',
    },
    {
      key: 'emissivity',
      setup: {
        emissivity: 0.1,
        h: 15,
        fins: 450,
        trace: 0,
      },
      title: 'A darker finish',
      prompt:
        'The case has 450 cm² of fins and the airflow gives h = 15 W/(m²·K). A coating is the only change on offer. Check its best possible result.',
      inspect: 1,
      lesson:
        'Even an ideal black finish reaches about 54.25 °C at 180 s, above the 54 °C limit. The modeled case is still warming. Try more effective fin area or stronger convection.',
    },
  ],
  '12-04': [
    {
      key: 'cad',
      setup: {
        cad: 39.93,
        alpha: 82,
        model: 1,
      },
      title: 'The last cut on the tongue',
      prompt:
        'The fixture supports a coefficient of 82 µm/(m·K). Hold that material choice and vary the CAD width in hundredths of a millimeter.',
      inspect: 39.9,
      lesson:
        'At a width of 39.90 mm the tightest hot gap is about 0.101 mm. A wider tongue consumes that clearance. At the other end a tongue that is too narrow gives the loosest pair too much play.',
    },
    {
      key: 'alpha',
      setup: {
        alpha: 75,
        model: 0,
        cad: 39.89,
      },
      title: 'The silent input',
      prompt:
        'The simulation uses the frame coefficient for both parts. A colleague wants to tune the coefficient in the printed-material field. Test that idea against the fixture.',
      inspect: 83,
      lesson:
        'With one shared coefficient the calculation ignores the printed-material field. At 60 °C the gap prediction misses by about 0.091 mm. Select separate coefficients before fitting the printed part.',
    },
  ],
}
