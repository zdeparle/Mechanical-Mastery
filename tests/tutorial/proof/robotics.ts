import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 2, pause: 1,
    why: "Along the initial segment the squared radius is x squared plus 0.01. Its minimum lies in the hole. In the raised case the minimum and maximum radii lie strictly inside both limits.",
    quantities: [[.5-.25,.25],[Math.hypot(0,.1),.1],[Math.hypot(.4,.3),.5]],
  },
  {
    week: "02", start: 1, pause: 0,
    why: "An orthogonal transformation preserves pair distances. The third camera point is (20,20). Rotating this point before adding the fitted translation gives the first option.",
    quantities: [[Math.hypot(400-400,400-300),100],[410-20,390],[280+20,300]],
  },
  {
    week: "03", start: 0, pause: 2,
    why: "Right-handed rotation sends the positive radial vector into the quadrant with negative x and positive y. Speed can be obtained from radius times angular rate independently of the chosen basis.",
    quantities: [[-3*.2,-.6],[3*.4,1.2],[3*Math.hypot(.4,.2),1.34164079]],
  },
  {
    week: "04", start: 2, pause: 1,
    why: "At fixed angle the orientation matrix has zero derivative with respect to extension. Differentiating the radial position with respect to stroke gives the rotated unit x vector.",
    quantities: [[.02*Math.cos(Math.PI/2),0],[.02*Math.sin(Math.PI/2),.02]],
  },
  {
    week: "05", start: 0, pause: 2,
    why: "Undoing the known tip offset gives the wrist position. The negative elbow branch can produce headings only from minus 61.26 to plus 28.74 degrees, excluding the target even after a full-turn equivalence.",
    quantities: [[.4-.1,.3],[73.74-90+45,28.74],[90-(73.74-90),106.26]],
  },
  {
    week: "06", start: 1, pause: 0,
    why: "The two samples span twice the angular step. For a vertical link its symmetric endpoints share a height but differ in x by minus twice its length times sine of the step.",
    quantities: [[.2*Math.PI/180,.0034906585],[Math.sin(Math.PI/2+.01)-Math.sin(Math.PI/2-.01),0],[-.6*Math.sin(.01),-.0059999]],
  },
  {
    week: "07", start: 0, pause: 1,
    why: "The optimum solves the normal equation with a right-hand side proportional to gain and a coefficient bounded below by positive damping squared. The clipped linear improvement equals gain times the active limit.",
    quantities: [[.02*.03,.0006],[.004-.02*.03,.0034],[.004-.02*.04,.0032]],
  },
  {
    week: "08", start: 2, pause: 0,
    why: "The virtual change in torque equals the cross product of each arm vector and the additional vertical force. Static velocities make the transmitted power zero independently of actuator losses.",
    quantities: [[.4*(-10),-4],[0*(-10),0],[-10*0,0]],
  },
  {
    week: "09", start: 1, pause: 2,
    why: "The quadratic monomials in the two rates are invariant under reversal of both signs. Recompute the inertia terms at accelerations minus two and plus four and subtract the displayed baseline.",
    quantities: [[.57*(-2)+.09*4-(-1.35),.57],[.09*(-2)+.09*4-.09,.09],[(-2)*1,2*(-1)]],
  },
  {
    week: "10", start: 0, pause: 2,
    why: "The slopes have opposite signs. At the negative trial the first torque lies inside its allowed interval and the second is too positive. The other trials do not have that property.",
    quantities: [[2*(-3)+4,-2],[-(-3)+1,4],[2*3+4,10]],
  },
  {
    week: "11", start: 1, pause: 0,
    why: "Total variation controls accumulated angular travel. Without monotonicity equal endpoints could conceal an excursion. Applying a distance bound to the smaller initial gap still leaves a positive lower bound.",
    quantities: [[.7*.012*1000+.3*.02*1000,14.4],[20-14.4,5.6]],
  },
  {
    week: "12", start: 2, pause: 1,
    why: "At zero velocity error the initial damping contribution vanishes independent of gain. Divide residual torque after gravity by inertia and compare with target acceleration.",
    quantities: [[2*.8*10*0,0],[(2-1.5)/.2,2.5],[2.5/5,.5]],
  },
  {
    week: "13", start: 0, pause: 2,
    why: "Right travel minus left travel sets positive yaw in the stated frame. The change in the rear point’s lateral offset follows from the second row of the body rotation.",
    quantities: [[(2.01-2)/.5,.02],[-600*Math.sin(.02),-11.9992,.00001]],
  },
  {
    week: "14", start: 1, pause: 0,
    why: "Both Jacobian columns transform under the same orientation-preserving linear map. At half chord the tool radius would be the original radius times the cosine of half the angular sweep, less than the fixed-elbow reach.",
    quantities: [[.3*.4*Math.sin(Math.PI/2),.12],[.5*Math.cos(Math.PI/8),.46193977],[Math.hypot(.3,.4),.5]],
  },
] satisfies Evidence[]
