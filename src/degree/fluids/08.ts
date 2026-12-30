import figures from '../figures/fluids/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Navier–Stokes and fully developed flow',
  question:'The designer halves the radius of a small oil channel. Why might the pressure required at the same volume flow rise sixteenfold?',
  goals:['Reduce a momentum equation using physical assumptions.','Apply wall and symmetry conditions to obtain a velocity profile.','Connect wall stress, volumetric flow and pressure drop in a developed laminar pipe.'],
  needs:['Second-order ordinary differential equations with boundary conditions.','Material acceleration and Newtonian viscous stress.'],workshop:'10-03',
  onPaper: {
    after:"Change the shape to a circular pipe",
    title:"Where inside the tube is the power dissipated?",
    ask:"In a straight circular tube of radius R, a Newtonian liquid has steady fully developed laminar speed u = U[1 − (r/R)²], with center speed U. The local viscous dissipation per unit volume is μ(du/dr)². Inside the central half-radius, what fraction of the flow and what fraction of the viscous power occur? Treat viscosity as constant and compare equal axial lengths.",
    steps:[
      {text:"A thin annulus has area 2πr dr. Use s = r/R. Integrating speed over all annuli to fractional radius a gives a flow fraction after normalizing by the full disk.",
        math:"\\frac{Q(a)}{Q(1)}=\\frac{\\int_0^a(1-s^2)s\\,ds}{\\int_0^1(1-s^2)s\\,ds}=2a^2-a^4"},
      {text:"The velocity gradient is proportional to r. Squaring it and multiplying by the annulus volume gives an integrand proportional to r³.",
        math:"\\frac{P(a)}{P(1)}=\\frac{\\int_0^a s^3\\,ds}{\\int_0^1s^3\\,ds}=a^4"},
      {text:"Set a = 1/2. The core transports 7/16 of the flow but accounts for just 1/16 of the dissipation. High speed at the center coexists with zero shear there."},
    ],
    verify:"The outer annulus accounts for the remaining 15/16 of the viscous power. Both cumulative fractions must start at zero and end at one, even though they rise at very different rates.",
  },
  sections:[
    s('Identify the terms before canceling any',
      t('For an incompressible Newtonian liquid of constant density and viscosity, a pressure gradient, viscous forces and gravity together determine the local acceleration. The momentum equation is coupled to zero velocity divergence.',String.raw`\rho\left(\partial_t\mathbf u+(\mathbf u\cdot\nabla)\mathbf u\right)=-\nabla p+\mu\nabla^2\mathbf u+\rho\mathbf g,\qquad \nabla\cdot\mathbf u=0`),
      t('Each term in the momentum equation has units of force per volume. A negative streamwise pressure gradient supplies a positive force per volume along the chosen axis. A moving wall or gravity can still drive the actual flow the other way. Curvature of the velocity profile supplies the compensating viscous term in a fully developed straight passage.'),
      t('Steady removes the local time derivative. Fully developed unidirectional motion removes streamwise changes in velocity and all transverse velocities. Those additional facts make the convective term vanish. A developing inlet still has convective acceleration.')),
    s('Solve between two plates',
      t('Let x run horizontally along the flow and y from a fixed lower plate to a top plate moving at U. The gap is h. For steady fully developed flow with uniform driving gradient G = −dp/dx, the streamwise equation becomes μu″ = −G.'),
      t('Integrate twice to get u(y) = −Gy²/(2μ) + ay + b. No slip at y = 0 gives b = 0. At y = h, setting u = U gives a = U/h + Gh/(2μ). The result adds a linear wall-driven profile to a pressure-driven parabola.',String.raw`u(y)=U\frac{y}{h}+\frac{G}{2\mu}y(h-y),\qquad \bar u=\frac{U}{2}+\frac{Gh^2}{12\mu}`),
      t('An adverse gradient can produce reverse flow near one wall even while the moving plate carries liquid forward. A zero cross-sectional mean does not imply zero shear or zero local speed.')),
    {title:'Can a descending film move upward at its surface?',steps:[
      {text:'A steady Newtonian film drains down a vertical wall. Let x point down and y away from the wall. Air pulls upward with a shear stress of 3 Pa at the free surface y = h. Use h = 0.60 mm, density 900 kg/m³, viscosity 0.090 Pa·s and g = 10 m/s². Assume fully developed laminar motion with no streamwise pressure gradient.'},
      {text:'Integrate the momentum equation inward from the surface, where the shear is known. The air traction enters with a minus sign.',
        math:'\\mu u\'\'=-\\rho g,\\qquad \\mu u\'(y)=-3+\\rho g(h-y)'},
      {text:'Integrate again from the wall, where no slip fixes the velocity. The second zero occurs at y ≈ 0.533 mm. The region between that point and the free surface runs upward.',
        math:'\\mu u(y)=(\\rho gh-3)y-\\rho gy^2/2'},
      {text:'Surface speed is −2 mm/s. The mean remains +2 mm/s, so watching surface tracers alone would reverse the inferred drainage direction.',
        math:'\\bar u=\\frac{\\rho g h^2}{3\\mu}-\\frac{3h}{2\\mu}'}
    ]},
    s('Change the shape to a circular pipe',
      t('In a horizontal circular pipe the radial viscous term includes a radius factor. For steady axisymmetric fully developed laminar flow, integrate once and require finite velocity at the axis. A term proportional to ln r would violate that requirement.',String.raw`\frac{1}{r}\frac{d}{dr}\left(r\frac{du}{dr}\right)=-\frac{G}{\mu},\qquad u(r)=\frac{G}{4\mu}(R^2-r^2)`),
      t('No slip at R fixes the remaining constant. Integrating the parabola over the disk gives the Hagen–Poiseuille law. The wall shear follows either from μ du/dr or by balancing the pressure force on a pipe-length control volume.',String.raw`Q=\frac{\pi R^4\Delta p}{8\mu L},\qquad |\tau_w|=\frac{R\Delta p}{2L}`),
      t('The fourth-power dependence holds with fixed viscosity, developed laminar flow and no slip. A change in radius also changes Reynolds number and the relative length needed for development. Check those conditions again after resizing.'))
  ],
  worked:[
    ex('Drive flow through a slot','Fixed plates are 2 mm apart. The pressure falls 1800 Pa per metre in a Newtonian oil of viscosity 0.020 Pa·s. Find mean and center speeds for developed laminar flow.',[
      t('The mean is 1800 × 0.002²/(12 × 0.020) = 0.030 m/s.'),
      t('At the midpoint the parabola gives 1800 × 0.002²/(8 × 0.020) = 0.045 m/s.')],
      'The plane profile has peak-to-mean ratio 1.5. A circular tube gives 2.'),
    ex('Find the wall traction','A horizontal circular tube of diameter 10 mm loses 6 kPa over 3 m in steady flow. Find the fully developed wall stress magnitude.',[
      t('Pressure force over length L equals wall shear acting over perimeter times length. Divide the circular end area by its perimeter to obtain D/4.'),
      t('Wall stress is 6000 × 0.010/(4 × 3) = 5.0 Pa.')],
      'The fluid exerts downstream traction on the stationary wall.'),
    ex('Check the capillary model','A horizontal tube of radius 1 mm and length 0.50 m carries oil with μ = 0.040 Pa·s and ρ = 850 kg/m³ under a 20 kPa drop. Use the developed laminar model. Find the volume flow rate and check the flow regime.',[
      t('The flow is π × 0.001⁴ × 20,000/(8 × 0.040 × 0.50) = 3.927 × 10⁻⁷ m³/s, or 0.393 mL/s.'),
      t('Mean speed is 0.125 m/s. The diameter Reynolds number ρUD/μ ≈ 5.31 is consistent with laminar flow.')],
      'The tube spans 250 diameters. The calculation excludes any additional entrance or fitting losses.')
  ],
  practice:[
    num('A horizontal upper plate moves at 1.2 m/s over a fixed parallel lower plate. Assume steady fully developed laminar Newtonian flow, no slip and no streamwise pressure gradient or body force. Find the mean speed.','Mean speed','m/s',.6,.001,'Average the two ends of a linear profile.',[
      t('With no pressure gradient or streamwise body force, shear stress is constant across the gap. For constant viscosity the velocity profile is linear. No slip fixes the endpoints at 0 and 1.2 m/s, so the mean is 0.60 m/s.')],
      'The speed at half the gap is also 0.60 m/s.'),
    num('A horizontal circular tube of diameter 8 mm loses 4 kPa over 4 m of fully developed flow. Find the wall shear stress magnitude.','Wall stress','Pa',2,.001,'Divide the pressure force by the wetted wall area.',[
      t('In the steady, fully developed model the pressure force ΔpπD²/4 balances wall shear over area πDL. The mean wall stress magnitude is ΔpD/(4L) = 4000 × 0.008/16 = 2 Pa.')],
      'Pressure acts on a disk and shear acts around the perimeter.',[[4,'The form using 2L in the denominator requires the radius.']]),
    decide('Which fact removes the convective acceleration from the steady straight pipe model used here?',[
      ['Density is constant throughout the pipe.','Incompressible flow can accelerate in a contraction.'],['Purely axial flow stays constant along each streamline.','The only nonzero component multiplies a vanishing directional derivative.'],['Viscosity is small compared with that of oil.','The velocity field determines convective acceleration.']],1,'Write the directional derivative of axial speed along the velocity.',[
      t('For velocity u(r) along x, the operator is u(r)∂/∂x. It gives zero on this developed profile.')],
      'The radial speed gradient remains available to transmit shear.'),
    num('A uniform circular capillary requires a 3.75 kPa pressure drop at a specified flow. Its radius is halved. Keep length, flow and viscosity fixed, and assume the developed laminar model remains valid. Find the new drop.','Pressure drop','kPa',60,.01,'Isolate pressure drop in the fourth-power flow law.',[
      t('Pressure drop scales as 1/R⁴. The multiplier is 16, so the new drop is 60 kPa.')],
      'At fixed flow the smaller area also quadruples mean speed.',[[15,'That scaling follows the area change alone. The shear gradient changes as well.']])
  ],
  assignment:assignment('Find a blocked-flow condition','A horizontal slider moves at 0.60 m/s over a fixed surface with a 1.0 mm gap filled by a Newtonian liquid of viscosity 0.050 Pa·s. The gap is wide compared with its height. An adverse constant pressure gradient creates zero net flow. Take x along the plate velocity and y upward from the fixed surface. Assume steady developed motion and no slip.',
    ['Find the signed dp/dx for zero mean flow.','Express u/U in terms of s = y/h. Locate the interior zero and identify the reverse-flow region.','Find the most negative velocity. Explain why the top drive can still consume power.'],
    [t('Setting U/2 + Gh²/(12μ) = 0 gives G = −6μU/h². Thus dp/dx is +180,000 Pa/m, a rise in the direction of motion.'),
     t('Substitution gives u/U = s − 3s(1 − s) = 3s² − 2s. The interior zero is s = 2/3. The fluid travels backward between the stationary wall and this zero.'),
     t('The minimum occurs at s = 1/3, where u/U = −1/3 and u = −0.20 m/s. The top gradient is 4U/h, giving resisting traction of magnitude 4μU/h = 120 Pa. The drive supplies 120 × 0.60 = 72 W/m². The pressure field supplies no net power because the volume flow is zero.')]),
  readings:[reading("MIT 8.09 · Fluid mechanics","https://live.ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/3bfed6897483f5c55bf615ed583af603_MIT8_09F14_Chapter_6.pdf",'Match each term of the continuum momentum equation to a force or acceleration.'),reading("MIT 2.25 · Couette and Poiseuille flows","https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/1a114d602956fa0dd328155f9b45f93d_MIT2_25F13_Couet_and_Pois.pdf",'Check the boundary conditions for pressure-driven and wall-driven profiles.'),reading("Purdue ME 309 · Pipe Flows · Introduction","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Introduction_Reading.pdf",'Identify the part of a pipe for which a fully developed profile is defensible.')]
} satisfies Week
