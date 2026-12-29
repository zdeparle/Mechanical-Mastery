import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 1, pause: 2,
    why: "Turn count times assumed advance determines reported position independently of encoder resolution for whole turns. The sign of the error follows signed travel, so a round trip alone conceals it.",
    quantities: [[120000/20000*(100-100.2),-1.2],[(6-6)*(100-100.2),0]],
  },
  {
    week: "02", start: 0, pause: 1,
    why: "A separate reset can change the common reference. The inferred height difference subtracts the A residual and adds the B residual, so their opposite endpoints maximize it.",
    quantities: [[13-(-1)+1,15],[13-1+(-1),11]],
  },
  {
    week: "03", start: 2, pause: 0,
    why: "Two matched times determine an affine map but cannot exclude curvature. The midpoint of the two B stamps differs by one millisecond from A plus the initial offset.",
    quantities: [[(10.202+.2)/2-(5+.2),.001],[10.202-.2-10,.002]],
  },
  {
    week: "04", start: 1, pause: 2,
    why: "An interior quadratic residual proportional to x(600 − x) can vanish at both endpoints and be large inside. Once all points enter the fit none is an independent transfer test.",
    quantities: [[86-4,82],[86*150*(600-150)/300**2,64.5]],
  },
  {
    week: "05", start: 2, pause: 1,
    why: "A fixed phase with a 2π step reproduces each crest. A zero-phase sine at the doubled sample rate is evaluated at successive integer multiples of π.",
    quantities: [[Math.cos(2*Math.PI*25/25),1],[Math.sin(2*Math.PI*25/50),0]],
  },
  {
    week: "06", start: 0, pause: 2,
    why: "A file digest can be consistent for a prior payload as well as for a current one. Repeating an event leaves the set of distinct accepted jobs unchanged.",
  },
  {
    week: "07", start: 2, pause: 1,
    why: "One definite exceedance disproves a universal limit. To bound every point from one peak requires an explicit bound on all other points relative to it, in addition to measurement error.",
    quantities: [[1.6+.1+.25,1.95],[2-1.95,.05]],
  },
  {
    week: "08", start: 1, pause: 0,
    why: "A translation cancels under a within-run difference. At the midpoint a line takes the arithmetic mean of endpoint readings and an unmodeled bow could change that value independently.",
    quantities: [[42-(-18),60],[(-18+42)/2,12],[19-(-41),60]],
  },
  {
    week: "09", start: 0, pause: 2,
    why: "Integration over the exact exposure interval determines travel at positive speed. For a linear ramp, the rectangle at the starting speed plus the triangular excess gives the new result.",
    quantities: [[48*.45+.5*(56-48)*.45,23.4],[56*.45,25.2],[50*.45,22.5]],
  },
  {
    week: "10", start: 2, pause: 1,
    why: "Each cell enters with coefficient plus or minus one. The minimizing corner opposes the coefficient signs, giving the sum of absolute bounds as the downward change. The new corner permits exact equality.",
    quantities: [[13-4*4,-3],[13-(4+4+4+1),0]],
  },
  {
    week: "11", start: 1, pause: 0,
    why: "Two distinct points determine the line. For disjoint closed intervals the least absolute discrepancy is the lower edge of the higher interval minus the upper edge of the lower interval.",
    quantities: [[(26-2)-(19+2),3],[26-19,7],[28-17,11]],
  },
  {
    week: "12", start: 0, pause: 2,
    why: "A time difference aggregates algebraically. Under the new task proportions the slower role accounts for half the tasks, reducing the service-weighted saving.",
    quantities: [[(12+10-7)/3,5],[.25*12+.25*10-.5*7,2]],
  },
  {
    week: "13", start: 2, pause: 1,
    why: "Inclusion–exclusion removes overlap once. The shifted pair shares only an endpoint, so the union length equals the sum of the two durations.",
    quantities: [[55-50,5],[(300-(75-30))/300,.85],[300-45,255]],
  },
  {
    week: "14", start: 1, pause: 0,
    why: "Evidence of two predicates at distinct configurations does not imply their conjunction at either one. Holding the thermal configuration fixed leaves the reader outcome to test under that exact configuration.",
  },
] satisfies Evidence[]
