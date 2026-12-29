import type {Evidence} from '../../../src/degree/tutorial/schema'

export default [
  {
    week: "01", start: 1, pause: 2,
    why: "Velocity stays positive throughout both open ramps, so the guide always opposes forward travel. Integrating its force over the triangular braking distance removes only part of the arriving kinetic energy.",
    quantities: [[.4/(.4+.1),.8],[.5*.8*.1,.04],[.5*10*.8**2-15*.04,2.6],[2.6/.04,65]],
  },
  {
    week: "02", start: 0, pause: 1,
    why: "Writing the two zero terms as z and z+d gives error −d in the first-minus-second contrast. The original case has d=0 and independent residual variance from each probe.",
    quantities: [[(1+.12)-(2+.12),-1],[1-(2+.02)+.02,-1],[Math.hypot(.03,.03),.04242640687]],
  },
  {
    week: "03", start: 2, pause: 0,
    why: "The wire cut sees force times the radius to the helix centerline. Bounding K times the computed torsional stress by 180 MPa gives an allowable K of about 1.131, distinct from the estimated Wahl correction.",
    quantities: [[125*32/2,2000],[16*2000/(Math.PI*4**3),159.1549431],[180*Math.PI*4**3/(16*2000),1.13097336],[(31/28+.615/8)*500/Math.PI,188.45,.08]],
  },
  {
    week: "04", start: 1, pause: 2,
    why: "A seat shift adds the same initial displacement at both endpoints. The clearance function 56−x₀−8−36 decreases in x₀. Its minimum over the force-approved interval occurs at 7 mm.",
    quantities: [[10*1,10],[50/10,5],[150/10-8,7],[56-7-8-36,5],[56-7,49],[56-5,51]],
  },
  {
    week: "05", start: 0, pause: 1,
    why: "The two bolt areas are in series, so force is common. At fixed initial force the lost fraction is settlement divided by the initial elastic advance, which increases with bolt compliance.",
    quantities: [[18e3/80,225],[18e3/50,360],[(30/80+10/50)/200+1/800,.004125],[.02/.004125,4.84848485],[.02/(18*.004125),.26936027]],
  },
  {
    week: "06", start: 2, pause: 0,
    why: "Positive shear requires clamping before opening. Closed-joint compression declines as (1−C)P, giving a higher slip threshold for the revised fraction while the compression at slip remains 12 kN.",
    quantities: [[2.4/.20,12],[(20-12)/.80,10],[(20-12)/.70,11.42857143],[20/.8,25]],
  },
  {
    week: "07", start: 1, pause: 2,
    why: "For a purely vertical force the term −yFₓ vanishes. Tangential loading follows M(−y,x)/Σr², so a negative moment at (+30,+40) gives rightward and downward components.",
    quantities: [[75*(-4000),-300000],[4*(30**2+40**2),10000],[-300000*(-40)/10000,1200],[-300000*30/10000,-900],[Math.hypot(1200,1900),2247.220505]],
  },
  {
    week: "08", start: 0, pause: 1,
    why: "Equal heating scales clearance by 1+αΔT. Unequal heating here produces about four micrometers of diametral overlap. Its division between sleeve and shaft depends on their radial force–deformation laws.",
    quantities: [[(40.020-40)*(1+12e-6*10)*1000,20.0024],[40.02*12e-6*10,.0048024],[(40.02*(1+12e-6*10)-40*(1+12e-6*60))*1e3,-3.9976]],
  },
  {
    week: "09", start: 2, pause: 0,
    why: "Ring load under fixed pressure is 2πpr dr. Its radial first moment divided by total load exceeds the midpoint for this nonzero annulus, while the uniform-wear load per unit radius is constant.",
    quantities: [[60/30,2],[2*(60**3-30**3)/(3*(60**2-30**2)),46.66666667],[2*.3*1200*.045,32.4],[2*.3*1200*7/150,33.6]],
  },
  {
    week: "10", start: 1, pause: 2,
    why: "Kinetic energy in the rotor scales as g² at fixed linear speed, unlike the load and drum. Minimizing ag+b/g for positive g gives g=√(b/a) with equal terms at that point. Speed limits can restrict the practical ratio.",
    quantities: [[(6/3)**2,4],[Math.sqrt(.78/.016),6.982120022],[.016*3+.78/3,.308],[.016*6+.78/6,.226],[.308*3/.025,36.96],[.226*6/.025,54.24]],
  },
  {
    week: "11", start: 0, pause: 2,
    why: "An equal increase preserves the 600 N pull difference while the sum rises by 200 N. Under the original load the shifted lever arm fixes the far reaction to one third of the total. The near reaction gains the amount lost by the far reaction.",
    quantities: [[(1000-400)*.06,36],[(1000+400)*.3/4,105],[1200*.1/.3,400],[1200-400,800],[(800-600)/600,1/3]],
  },
  {
    week: "12", start: 2, pause: 1,
    why: "Unit sensitivities and permitted combinations make the worst half-width the absolute sum. The separate proposed shift translates both extreme gaps by −0.03 mm, spending all available upper-side room.",
    quantities: [[.06+.04+.03,.13],[.30-.03-.13,.14],[.30-.03+.13,.40],[.40-.10-2*.13,.04]],
  },
  {
    week: "13", start: 1, pause: 0,
    why: "Holding count and other delays constant identifies the effect of access time. The baseline and revised outage lengths are 5 and 2.5 hours per event, so an additional 2.5 hours cancels the improvement.",
    quantities: [[(1.5+3+.5)*3,15],[3*(1.5+.5+.5),7.5],[(15-7.5)/3,2.5],[(500-7.5)/500,.985]],
  },
  {
    week: "14", start: 2, pause: 1,
    why: "The fixed axial model gives the same available compression in each branch. Applying the lower interfacial coefficient leaves a 26 N shear deficit while both members retain positive contact.",
    quantities: [[2.8-(1-.25)*.8,2.2],[.2*2.2,.44],[.17*2.2,.374],[(.4-.374)*1000,26]],
  },
] satisfies Evidence[]
