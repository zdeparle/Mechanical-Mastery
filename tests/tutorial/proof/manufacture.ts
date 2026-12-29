import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: '01', start: 0, pause: 2,
    why: 'The pilot’s limiting reach is its radius plus center eccentricity. Subtracting that reach from the minimum finish radius gives the thinnest stock. Requiring the minimum cleanup bounds the center error.',
    quantities: [[(50-48.8)/2,.60],[(50-48.8)/2-.35,.25],[(50-48.8)/2-.30,.30]],
  },
  {
    week: '02', start: 2, pause: 1,
    why: 'At equal local constants the modulus controls freezing order. The boss outlasts the plate, so reservoir duration by itself cannot demonstrate late feeding across the earlier frozen path.',
    quantities: [[240/480,.5],[144/160,.9],[8*.9**2,6.48],[8*.9**2-8*.5**2,4.48]],
  },
  {
    week: '03', start: 1, pause: 0,
    why: 'Conserved volume increases area inversely with height while flow stress increases with true strain. Integrating the power law over strain and multiplying by volume yields less work than the end-force rectangle.',
    quantities: [[600*30/20,900],[300*Math.log(1.5)**.2*900/1000,225.4,.1],[300*18000*Math.log(1.5)**1.2/1.2/1e6,1.523,.002],[225*10/1000,2.25]],
  },
  {
    week: '04', start: 2, pause: 1,
    why: 'Developed arc equals the blank length less straight runs, fixing neutral radius through the angle in radians. At fixed thickness the increase in inside radius reduces K by the radius increment divided by thickness.',
    quantities: [[(80-74)/(.5*Math.PI),3.81971863,1e-8],[(12/Math.PI-3)/2,.40985932,1e-8],[(3-3.2)/2,-.10]],
  },
  {
    week: '05', start: 0, pause: 2,
    why: 'Steady continuity ties chip velocity to the ratio of original and chip areas. The shear plane traverses the thickness obliquely, making its area larger by the reciprocal sine of the shear angle.',
    quantities: [[2*.2/.4,1],[.4/Math.sin(28.33*Math.PI/180),.843,.001],[448.7/.4,1121.75],[448.7*Math.sin(28.33*Math.PI/180)/.4,532.3,.2]],
  },
  {
    week: '06', start: 1, pause: 2,
    why: 'The feed clock includes approach distance. The actual area removed is π times radial depth times the average of the initial and final diameters.',
    quantities: [[96/(.2*150000/(60*Math.PI))*60,36.19115,.00001],[Math.PI*(30**2-28**2)*90/1000,32.79823,.00001],[60/58-1,.03448276,1e-8]],
  },
  {
    week: '07', start: 0, pause: 0,
    why: 'An arithmetic progression anchored at the first piece uses index minus one increments. Eight revised increments reach the permitted upper diameter exactly within the nine-piece wear limit.',
    quantities: [[19980+3*(7-1),19998],[19980+3*(8-1),20001],[19980+2.5*(9-1),20000]],
  },
  {
    week: '08', start: 2, pause: 1,
    why: 'Holding normalized thermal conditions fixed gives the square of the thickness ratio. Concurrent cooling ends when the slower region reaches release temperature, after which the separate work is counted once.',
    quantities: [[(3/2)**2,2.25],[8*(3/2)**2+7,25],[Math.max(8,6)+7,15]],
  },
  {
    week: '09', start: 0, pause: 2,
    why: 'Subtracting the two schedules removes the common part exposure. Equating the remaining support-time difference with the saved layer count times overhead determines the break-even duration.',
    quantities: [[90/.02,4500],[(24-6)/.02,900],[(60-24)/.06,600],[900/600,1.5]],
  },
  {
    week: '10', start: 1, pause: 0,
    why: 'The nominal shear measure uses the bonded area and the external moment uses the perpendicular distance between the equal opposing forces. Doubling each geometric input changes the demands in opposite directions.',
    quantities: [[4000/(25*40),4],[4000*.003,12],[4000/(25*80),2],[4000*.006,24]],
  },
  {
    week: '11', start: 2, pause: 1,
    why: 'The reference displacement is an affine function of position between and beyond the locators. Equal end displacements give a constant, and the one-sided displacement extrapolates with a negative sign past the pivot.',
    quantities: [[(.012-.012)/120,0],[12*(-60)/120,-6],[12*300/120,30]],
  },
  {
    week: '12', start: 0, pause: 2,
    why: 'A common shift preserves all pairwise differences and the range. Separate location and spread comparisons are necessary here because the new mean exceeds its chart limit despite the ordinary range.',
    quantities: [[(20+2)-(14+2),6],[(14+16+18+20)/4,17],[10+.729*8,15.832],[2.282*8,18.256]],
  },
  {
    week: '13', start: 1, pause: 2,
    why: 'Every selected retest uses one additional visit irrespective of its result. With a fixed visit budget, no retests gives 120 times the direct pass fraction, marginally above the recovered-good rate divided by the original workload.',
    quantities: [[120*.93/1.1,101.45454545,1e-8],[120*.85,102],[120*.85-120*.93/1.1,6/11]],
  },
  {
    week: '14', start: 2, pause: 0,
    why: 'The exact one-sided check inverts the probability of a zero count under independent sampling. Even with 200 observations the boundary model gives a zero-count probability above five percent.',
    quantities: [[.99**60,.54715664,1e-8],[.99**200,.133979675,1e-9],[1-.05**(1/200),.014867,.000001]],
  },
] satisfies Evidence[]
