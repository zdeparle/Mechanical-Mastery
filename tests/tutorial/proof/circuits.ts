import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 2, pause: 0,
    why: 'A negative signed current reverses flow through the marked terminal. Equal energy magnitudes at common voltage require equal magnitudes of charge, fixing the ratio of durations.',
    quantities: [[24*2.5,60],[-1.5*24,-36],[2*2.5/1.5,10/3]],
  },
  {
    week: '02', start: 0, pause: 2,
    why: 'The extra shunt upsets current balance at the original node voltage and moves the node down. A weaker finite shunt produces an intermediate voltage.',
    quantities: [[10/(1+2*(1/3+1/6)),5],[10/(1+2*(1/3+1/60)),100/17],[10/(1+2/3),6]],
  },
  {
    week: '03', start: 1, pause: 1,
    why: 'Both ground currents must cancel, and the positive source voltage excludes the zero pair. Equal current magnitudes imply voltage magnitudes proportional to resistance.',
    quantities: [[3/(2+1),1],[3*2/(2+1),2],[2/2+(-1)/1,0]],
  },
  {
    week: '04', start: 2, pause: 0,
    why: 'A single load gives a terminal ratio. The slope of terminal voltage against delivered current is the negative of the series resistance. Interpolation puts the new reading outside its stated uncertainty.',
    quantities: [[4.8/.001,4800],[(4.8-4.2)/.003,200],[4.8+(4.2-4.8)/3-4.52,.08]],
  },
  {
    week: '05', start: 0, pause: 2,
    why: 'A prescribed current pulse fixes the charge increment. The initial voltage contributes an additional rectangular area under the voltage versus charge curve.',
    quantities: [[.003*.005/10e-6,1.5],[.5*10e-6*1.5**2,11.25e-6,1e-12],[1*.003*.005,15e-6,1e-12],[(1+2.5)/2*.003*.005,26.25e-6,1e-12]],
  },
  {
    week: '06', start: 1, pause: 0,
    why: 'The absolute exponential error is proportional to the initial step. Setting twice that error back to its old value gives exp(−Δt/τ) = 1/2.',
    quantities: [[.002/4,.0005],[.4*Math.log(8/.002)-.4*Math.log(4/.002),.277258872,1e-9],[.4*Math.log(2000),3.04036,5e-6]],
  },
  {
    week: '07', start: 2, pause: 2,
    why: 'The envelope ratio is valid for any whole number of damped periods. Interpreting the spacing as two periods doubles frequency without changing the measured logarithmic slope or the implied resistance.',
    quantities: [[Math.log(4/2)/.002,346.57359,.00001],[2*.03*Math.log(2)/.002,20.79442,.00001],[2/.002,1000]],
  },
  {
    week: '08', start: 0, pause: 1,
    why: 'Current follows the reciprocal of the complex impedance. With real reference voltage the average product extracts the real current component, agreeing with resistance times squared RMS current.',
    quantities: [[20*6/(6**2+8**2),1.2],[-20*8/(6**2+8**2),-1.6],[20*1.2,24],[2**2*6,24]],
  },
  {
    week: '09', start: 1, pause: 2,
    why: 'The capacitor is open at DC and approaches a short at high frequency. Removing the finite input restores unit gain and doubles the suppressed-source resistance.',
    quantities: [[10000/(10000+10000),.5],[1/(2*Math.PI*5000*100e-9),318.309886,.000001],[1/(2*Math.PI*10000*100e-9),159.154943,.000001]],
  },
  {
    week: '10', start: 2, pause: 0,
    why: 'A nonzero opposing voltage remains even at vanishing current. The initial rate has the greatest magnitude, so the tangent reaches zero before the integrated solution.',
    quantities: [[-2/.03,-200/3],[.03*1.5/(4*1.5+2),.005625],[.03/4*Math.log(4),.010397208,1e-9]],
  },
  {
    week: '11', start: 1, pause: 0,
    why: 'With constant summing voltage, the feedback branch supplies an equal and opposite current change. The negative gain maps an increase in the output floor to a smaller maximum input.',
    quantities: [[-40/10,-4],[2+(2-.6)/4,2.35],[(.6-.2)/4,.10]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'An ideal voltage drive and open reader decouple the legs. Exact output is proportional to x/(4 + 2x), whose positive denominator correction reduces it below x/4 for tensile strain.',
    quantities: [[350*(1+2*500e-6),350.35],[5*(.5-350/(350+350.35))*1000,1.249375312,1e-9],[5000*.001/4,1.25]],
  },
  {
    week: '13', start: 2, pause: 1,
    why: 'Sampling erases whole cycles per interval. The two tones have equal fold distances from the first clock but different distances from the second one.',
    quantities: [[Math.abs(1000-960),40],[Math.abs(1000-1040),40],[1200-1040,160],[1200-960,240]],
  },
  {
    week: '14', start: 1, pause: 2,
    why: 'The minimax reference is the interval midpoint because the signed extremes have equal magnitude. Stacking the high gain and signal limits exceeds the available one-sided swing.',
    quantities: [[(3.15+.15)/2,1.65],[(3.15-.15)/2,1.5],[142*1.01,143.42],[(142*1.01*.0105-1.5)*1000,5.91]],
  },
] satisfies Evidence[]
