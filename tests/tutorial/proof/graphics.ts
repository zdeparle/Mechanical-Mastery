import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 1, pause: 2,
    why: 'The nearest wall normal through the axis meets the barrel one radius out. Solving 7 − D/2 = 2 gives the revised diameter.',
    quantities: [[7-12/2,1],[2*(7-2),10]],
  },
  {
    week: '02', start: 2, pause: 0,
    why: 'Orthogonal projection removes the component along the view direction. Looking along the unit vector (0.6,0.8,0) removes the full length.',
    quantities: [[Math.hypot(30,40),50],[30*0.6+40*0.8,50]],
  },
  {
    week: '03', start: 0, pause: 2,
    why: 'For radius r and positive offset d, the chord 2√(r²−d²) shrinks with d. Two different radii here give identical widths.',
    quantities: [[2*Math.sqrt(25-9),8],[2*Math.sqrt(16-0),8]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'The maximum sum occurs at simultaneous upper limits. A positive nominal offset reduces the upper margin by the same amount.',
    quantities: [[2*.04,.08],[.15-.02-.08,.05]],
  },
  {
    week: '05', start: 0, pause: 1,
    why: 'The slope equals the step divided by the baseline. A line through the fixed pad changes displacement sign across that pad.',
    quantities: [[.03/120,.00025],[-180*.03/60,-.09]],
  },
  {
    week: '06', start: 1, pause: 0,
    why: 'Taking opposite endpoints minimizes the signed difference. The two size intervals overlap, so equal diameters are permitted.',
    quantities: [[25-25.023,-.023],[25.021-25.010,.011],[Math.min(25.021,25.023)-Math.max(25,25.01),.011]],
  },
  {
    week: '07', start: 2, pause: 0,
    why: 'Three noncollinear points determine the comparison plane. At the center its height is halfway between the opposite corners.',
    quantities: [[.03-(0+.05)/2,.005]],
  },
  {
    week: '08', start: 1, pause: 2,
    why: 'The largest radius in the suggested square is √2 times its half-width. The norm of an average cannot exceed the larger endpoint norm.',
    quantities: [[Math.hypot(.08,.08),.11313708499],[Math.hypot(.04,.03),.05]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'Distance and prescribed height stay invariant under x → −x. A sign requirement picks one of the distinct roots.',
    quantities: [[Math.sqrt(5**2-3**2),4],[Math.hypot(-4,3),5]],
  },
  {
    week: '10', start: 2, pause: 1,
    why: 'For identical geometry the density ratio alone gives the mass ratio. Inverting the mass relation recovers the mistaken volume.',
    quantities: [[7800/2700,2.888888889],[585/7800,.075]],
  },
  {
    week: '11', start: 1, pause: 0,
    why: 'Initial alignment maximizes the length outside the bore. Increasing the available space to the nominal length leaves zero surplus.',
    quantities: [[32-29,3],[29+3-32,0]],
  },
  {
    week: '12', start: 0, pause: 1,
    why: 'The full clearance interval translates with the slot limits. With a symmetric tolerance at the revised nominal, the desired minimum consumes the entire lower-side budget.',
    quantities: [[2*(.05+.04),.18],[18.10-18.04-.06,0]],
  },
  {
    week: '13', start: 2, pause: 1,
    why: 'Subtracting readings under one common additive offset cancels that offset. A fresh reference observation determines the sign of the new correction.',
    quantities: [[20.026-20.004,.022],[20-19.998,.002]],
  },
  {
    week: '14', start: 1, pause: 0,
    why: 'Half the diametral size difference is the centered gap. With the pin fixed, a positive bore displacement adds to the right gap and subtracts from the left.',
    quantities: [[(10.08-10)/2,.04],[10.08/2-.06/2-10/2,.01]],
  },
] satisfies Evidence[]
