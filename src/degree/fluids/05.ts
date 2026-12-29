import figures from '../figures/fluids/05'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'05', title:'Control volumes and conservation of mass',
  question:'A tank fills while both outlet meters show steady flow. What must the supply meter read, and when can a volume balance mislead you?',
  goals:['Place a control surface and assign the signed mass flux through it.','Use a density-weighted area integral when speed varies across a section.','Relate the integral balance to local continuity and moving boundaries.'],
  needs:['Flux through an oriented surface and integration in polar coordinates.','Time derivatives and the meaning of a material particle.'],workshop:'10-02',
  sections:[
    s('Decide which mass you are observing',
      t('A material system consists of the same particles throughout a calculation. Its mass is conserved. A control volume encloses a chosen region, such as a tank, pump or slice of pipe. Mass can accumulate there as fluid crosses its boundary.'),
      t('Choose the unit normal n outward. In a fixed control volume the signed outward flux plus the rate of storage must vanish. A velocity tangent to a side contributes no mass through it.',String.raw`\frac{d}{dt}\int_{CV}\rho\,dV+\int_{CS}\rho\,\mathbf{u}\cdot\mathbf{n}\,dA=0`),
      t('For a moving or deforming boundary, use fluid velocity relative to the local surface in the flux, (u − us)·n, and differentiate the mass in the changing volume. A moving sealed piston changes volume without passing any mass through its face.')),
    s('Replace a profile by the right mean',
      t('Volume flow Q integrates the velocity component normal to a section. Define U = Q/A as a signed average of normal velocity along the chosen direction. With no reverse flow through the section, its magnitude is the mean normal speed. If some fluid flows backward, those regions subtract from net discharge. If density is uniform across the section, mass flow is ρQ. With density variation, integrate the product ρuₙ.'),
      t('For axisymmetric flow through a circular pipe, each thin annulus has area 2πr dr. The centerline receives little area weight. For example, the region r ≤ R/2 covers only one quarter of the disk. For the profile below, using s = r/R gives U = 2uc∫₀¹(1 − s²)s ds = 2uc(1/2 − 1/4). A parabolic profile illustrates how a single central reading can misrepresent the total.',String.raw`Q=2\pi\int_0^R u(r)r\,dr,\qquad u=u_c(1-r^2/R^2)\ \Longrightarrow\ U=\frac{u_c}{2}`),
      t('Mean speed reproduces the mass flow for uniform density. An integral involving speed squared or cubed generally needs a different correction. Save the original profile for momentum and energy calculations.')),
    {title:'Can a moving plane pass zero net volume but carry net mass?',steps:[
      {text:'A circular sampling plane of radius R = 0.10 m moves downstream at 2 m/s. Its positive normal points downstream. At this instant the gas has normal speed 4(1 − z) m/s and density 1 + z kg/m³, where z = (r/R)².'},
      {text:'The plane overtakes gas near the rim. Use relative normal velocity on each ring. Squared radius gives equal area to equal increments of z.',
        math:'u_{\\rm rel}=2-4z,\\qquad 2\\pi r\\,dr=\\pi R^2\\,dz'},
      {text:'Volume crossing in each direction balances. The denser outer gas carries more mass per unit volume, so the mass integral retains a negative residual.',
        math:'\\begin{aligned}Q_{\\rm rel}&=\\pi R^2\\int_0^1(2-4z)\\,dz=0\\\\\\dot m&=\\pi R^2\\int_0^1(1+z)(2-4z)\\,dz\\\\&=-\\pi R^2/3\\approx-0.01047\\ \\mathrm{kg/s}\\end{aligned}'},
      {text:'A single density times the net volume flow would miss the entire mass transfer. The negative sign means net crossing opposite the chosen normal.'}
    ]},
    s('Move from a device balance to a pointwise law',
      t('For a fixed volume, convert the surface flux into an integral of its divergence. If the mass balance holds for every sufficiently small volume in a smooth field, its integrand vanishes.',String.raw`\partial_t\rho+\nabla\cdot(\rho\mathbf{u})=0,\qquad \frac{D\rho}{Dt}+\rho\nabla\cdot\mathbf{u}=0`),
      t('In incompressible motion a parcel keeps its density. For positive density that condition gives zero divergence. Density can still differ between parcels. A uniform, constant-density liquid permits direct cancellation of density in the mass balance.'),
      t('Steady flow only removes explicit time dependence. A steady gas nozzle can have different inlet and outlet volume rates because the density changes. Check mass first, then decide whether a volume shortcut is justified.'))
  ],
  worked:[
    ex('Measure an unseen inlet','The liquid surface rises at 3 mm/s in a stationary vertical tank with constant horizontal cross section 2 m². The discharge is 5 L/s. Assume incompressible liquid, no other ports and no leakage. Find the supply rate.',[
      t('Storage increases by 2 × 0.003 = 0.006 m³/s, or 6 L/s.'),
      t('The inlet must supply the 5 L/s exit and 6 L/s storage, giving 11 L/s.')],
      'A larger inlet than outlet is consistent with the rising surface.'),
    ex('Recover flow from a traverse','In a pipe of radius 20 mm a parabolic profile has centerline speed 1.8 m/s and zero speed at the wall. Find volume flow.',[
      t('Integrating u over the disk gives a mean of 0.90 m/s. The area is π(0.020)² m².'),
      t('The volume rate is 0.001131 m³/s, or 1.131 L/s.')],
      'Multiplying the centerline speed by the full area would double the result.'),
    ex('Let a gas change density','A steady one-inlet, one-exit device takes 0.30 m³/s of gas at 1.20 kg/m³. The exit density is 3.0 kg/m³. Find exit volume flow.',[
      t('The inlet carries 1.20 × 0.30 = 0.36 kg/s. The same mass crosses the exit each second.'),
      t('Exit volume rate is 0.36/3.0 = 0.12 m³/s.')],
      'The denser stream requires a smaller volume for each kilogram.')
  ],
  practice:[
    num('A steady incompressible stream contracts from 40 mm diameter to 20 mm diameter. The inlet mean speed is 1 m/s. Find the outlet mean speed.','Mean speed','m/s',4,.002,'The area ratio is the square of the diameter ratio.',[
      t('Equal volume flow gives U₂ = 1 × (40/20)² = 4 m/s.')],
      'The exit carries the same volume through one quarter of the area.',[[2,'The diameter ratio must be squared to obtain area ratio.']]),
    num('A fixed control volume receives 2.5 kg/s and loses 0.8 kg/s and 0.5 kg/s at two outlets. Find the signed rate of mass accumulation.','Storage rate','kg/s',1.2,.001,'An outward stream reduces the enclosed mass.',[
      t('The mass rate inside is 2.5 − 0.8 − 0.5 = +1.2 kg/s.')],
      'The total mass increases even if every port rate stays constant.'),
    num('A pipe carries a steady axisymmetric parabolic profile u = 6(1 − r²/R²) m/s over a circular section. Find the area-mean speed.','Mean speed','m/s',3,.001,'Weight each annulus by its area.',[
      t('The normalized integral is 12 times the integral of (s − s³) from 0 to 1, with s = r/R. This gives 12(1/2 − 1/4) = 3 m/s.')],
      'A simple line average over radius weights the center too heavily.',[[4,'Use the area element 2πr dr rather than weighting radii equally.']]),
    decide('A sealed piston advances into a gas. For a control boundary moving with its face, what is the normal mass flux there?',[
      ['Zero from matching normal velocities.','There is no penetration relative to the surface.'],['Density times the absolute piston speed.','That uses a stationary surface in the flux.'],['Negative from the volume decrease.','Compression can change density without adding mass.']],0,'Subtract boundary speed before projecting onto the normal.',[
      t('The signed normal component of u − us vanishes. The gas density can rise while its total mass is fixed.')],
      'The moving-volume derivative must also account for the shrinking domain.')
  ],
  assignment:assignment('Audit a bypass meter','A test loop feeds water at 18.0 L/min into a junction. One branch has a 10.0 mm inside diameter and measured steady profile u = 4.0(1 − r²/R²) m/s. The second branch empties into a tank whose level rises 6.0 mm in 30 s over a horizontal area of 0.70 m². Assume uniform water density and negligible storage in the junction. There are no other intended ports.',
    ['Derive the first branch flow from its profile. Compute the second from the tank record.','Calculate inlet minus measured outlets and give it as a percentage of inlet.','The allowed absolute imbalance is 2% of inlet. Decide what the data establish and what they cannot isolate.'],
    [t('The mean in the first branch is 2.0 m/s. Its flow is 2π(0.005)² × 60,000 ≈ 9.425 L/min. The tank records 0.70 × 0.006/30 = 0.00014 m³/s = 8.40 L/min.'),
     t('Inlet minus measured outlets is 18.0 − 9.425 − 8.40 ≈ +0.175 L/min, about 0.97% of inlet.'),
     t('The allowed absolute imbalance is 0.02 × 18.0 = 0.36 L/min. The nominal difference is within this band, leaving about 0.185 L/min before the nearest limit. The difference can come from a biased meter, an imperfect profile, uncertain tank area or an unmeasured path. Compare measurement uncertainty and repeat with an independent reference before concluding that the junction is leak-free.')]),
  readings:[reading("Purdue ME 309 · Conservation of Mass","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/ConservationOfMass_Reading.pdf",'Track the sign of inward flow and the motion of a control surface.'),reading("Purdue ME 309 · The Continuity Equation","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/ContinuityEquation_Reading.pdf",'Derive the local continuity equation and identify where incompressibility enters.')]
} satisfies Week
