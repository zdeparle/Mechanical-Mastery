import figures from '../figures/fluids/01'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'01', title:'Density, viscosity and shear stress',
  question:'A moving slide drags a film of oil through a small gap. Why can two oils with the same mass per litre require very different drive forces?',
  goals:['Connect density and both measures of viscosity to their units.','Derive the shear stress transmitted by a linear Newtonian velocity profile.','Infer a fluid property from a drag test and identify a limit of the inference.'],
  needs:['Force per area and work per time.','Derivatives of a velocity field with respect to position.'],workshop:'10-01',
  sections:[
    s('Choose a scale on which a fluid looks continuous',
      t('Imagine a small volume surrounding a point in a liquid. It must contain enough molecules for a stable average and still be small compared with the machine feature being studied. A continuum model assigns local density, pressure, velocity and temperature on that scale.'),
      t('Density links mass to volume. Specific weight links weight to volume. A hydrometer compares density with a stated reference, usually water at a specified temperature.',String.raw`\rho=\frac{\Delta m}{\Delta V},\qquad \gamma=\rho g,\qquad SG=\frac{\rho}{\rho_{\rm ref}}`),
      t('The measured density of a uniform sample can be used throughout an incompressible model when its changes are negligible. A gas flowing with substantial heating or pressure change may require a local density at each section.')),
    s('Distinguish pressure from a sliding traction',
      t('A simple fluid at rest supports normal pressure. A sustained tangential stress causes continuing deformation. In steady parallel flow u(y), neighboring layers a small distance dy apart move at different speeds. Their rate of shear deformation is du/dy.'),
      t('For a Newtonian fluid, the x-directed shear stress on a plane with positive y normal is proportional to that rate. Dynamic viscosity μ sets the ratio. Kinematic viscosity ν measures the diffusion of momentum relative to density.',String.raw`\tau_{xy}=\mu\frac{du}{dy},\qquad \nu=\frac{\mu}{\rho}`),
      t('Dynamic viscosity is measured in Pa·s. Dividing by kg/m³ leaves m²/s. One centipoise is 0.001 Pa·s and one centistoke is 1 mm²/s. A fluid’s viscosity can change markedly with temperature. Quote the test temperature with a comparison.')),
    s('Turn the gradient into a force measurement',
      t('Consider a thin gap h with a fixed lower plate and upper plate moving at U. Assume no slip at the plates, constant viscosity, no streamwise pressure gradient and steady fully developed motion far from edges. Assume laminar flow with no body-force component along the plates. The two faces of a thin layer experience opposite shear tractions. With no streamwise acceleration, those forces cancel for every layer, so the shear stress is uniform.'),
      t('A constant gradient that satisfies both wall velocities gives u = Uy/h. Integrate the shear stress over wetted area A to find the drive force magnitude and the power supplied at constant speed.',String.raw`F=\mu A\frac{U}{h},\qquad \dot W=FU=\frac{\mu A U^2}{h}`),
      t('The fluid pulls backward on the moving plate. The drive supplies the opposite force. At fixed geometry, doubling speed doubles the model force and quadruples power. A changing gap, viscous heating or a shear-dependent viscosity can bend the measured force curve.')),
    {title:'How much torque passes through a layered oil film?',steps:[
      {text:'Two annular faces span radii 40 to 80 mm. They turn in the same direction at 10 and 30 rad/s. Two Newtonian layers fill the gap. On the slower side use 0.20 mm and 0.08 Pa·s. On the faster side use 0.40 mm and 0.32 Pa·s. Assume steady local shear with no slip, continuous shear stress and negligible pressure gradient, inertia and edge effects.'},
      {text:'The layers share shear stress. Add their velocity differences to recover the relative wall speed. At the outer edge the stress is about 427 Pa.',
        math:'20r=\\tau(r)\\left(\\frac{0.00020}{0.08}+\\frac{0.00040}{0.32}\\right)'},
      {text:'Each ring contributes its traction times its area times its moment arm. The outer rings carry more torque per unit width.',
        math:'T=\\int_{0.04}^{0.08}\\tau(r)(2\\pi r)\\,r\\,dr\\approx0.322\\ \\mathrm{N\\,m}'},
      {text:'The fast face supplies 9.65 W and the slow face receives 3.22 W. The film dissipates their difference, about 6.43 W.'}
    ]}
  ],
  worked:[
    ex('Read a density sample','A vessel has a mass of 210 g empty and 570 g with 400 mL of liquid. At the test temperature, find density and specific weight with g = 9.81 m/s².',[
      t('The liquid mass is 0.360 kg. Volume is 0.000400 m³, giving a density of 900 kg/m³.'),
      t('Specific weight is 900 × 9.81 = 8829 N/m³.')],
      'The sample has less mass than an equal volume of water of density 1000 kg/m³.'),
    ex('Compare two viscosity labels','An oil is labeled 46 cSt at 40 °C. At the same temperature its density is 860 kg/m³. Find its dynamic viscosity.',[
      t('Convert 46 mm²/s to 46 × 10⁻⁶ m²/s.'),
      t('Multiplying by density gives 0.03956 Pa·s, or 39.56 mPa·s.')],
      'Using density at a different temperature would introduce a second property error.'),
    ex('Infer viscosity from drag','A 0.020 m² plate moves at 0.50 m/s over a 0.25 mm uniform film. After subtracting bearing drag, the required force is 4.0 N. Assume steady linear shear in a Newtonian liquid with no slip at either plate. Infer viscosity and the mechanical power delivered to the liquid.',[
      t('Shear stress is 4/0.020 = 200 Pa. The shear rate is 0.50/0.00025 = 2000 s⁻¹.'),
      t('Their ratio gives μ = 0.10 Pa·s. The drive supplies 2.0 W to the fluid.')],
      'Repeat at another speed and the same temperature to test the constant-viscosity assumption.')
  ],
  practice:[
    num('A 2.00 L sample of uniform fluid has mass 1.70 kg. Find its density.','Density','kg/m³',850,.1,'Convert litres to cubic metres before dividing.',[
      t('The volume is 0.002 m³. Density is 1.70/0.002 = 850 kg/m³.')],
      'This corresponds to 0.85 kg per litre.',[[.85,'That number is in kilograms per litre. Enter the units with it or convert.']]),
    num('A Newtonian liquid has dynamic viscosity 0.012 Pa·s and density 1000 kg/m³. Find its kinematic viscosity in square millimetres per second.','Kinematic viscosity','mm²/s',12,.01,'Divide by density and convert square metres to square millimetres.',[
      t('The quotient is 1.2 × 10⁻⁵ m²/s. Multiplication by 10⁶ gives 12 mm²/s.')],
      'The numerical value in centistokes is also 12.'),
    num('A no-slip film of viscosity 0.060 Pa·s fills a uniform 0.50 mm gap. The upper plate translates at 0.40 m/s. The lower plate is fixed. Assume steady linear shear. Find the shear stress magnitude.','Wall stress','Pa',48,.01,'The velocity difference spans the full gap.',[
      t('The gradient is 0.40/0.00050 = 800 s⁻¹. Multiplying by 0.060 Pa·s gives 48 Pa.')],
      'A stress calculation needs no plate area.',[[.048,'Check the millimetre conversion on the gap.']]),
    decide('A slide moves at constant speed over a stationary plate. A Newtonian liquid fills the uniform gap. Assume steady, fully developed laminar flow, no slip and no pressure gradient or body force along the plates. What happens to the drive power if only the gap is halved?',[
      ['It halves.','A thinner film produces a steeper gradient.'],['It doubles.','At constant speed the doubled shear force doubles the power.'],['It quadruples.','The squared factor belongs to speed in this model.']],1,'Start with power as force times speed.',[
      t('Power is μAU²/h. Only h changes, giving a factor of two.')],
      'Holding the force fixed instead would pose a different problem.')
  ],
  assignment:assignment('Find the hidden bearing force','A slide has wetted area 0.030 m² and a 0.30 mm uniform oil gap. At 25 °C it requires 1.8, 3.0 and 4.2 N at 0.10, 0.20 and 0.30 m/s. Model the measured force as a constant bearing contribution plus Newtonian film drag. A separate run at 0.40 m/s gives 4.8 N.',
    ['Estimate the constant term and viscosity from the first three points.','Predict the fourth reading and report the signed observed-minus-predicted residual.','Propose a repeat test that could distinguish oil warming from a changing mechanical gap.'],
    [t('The slope is 1.2/0.10 = 12 N·s/m. Subtracting the speed-dependent term leaves 0.60 N at all three points. Viscosity is 12 × 0.00030/0.030 = 0.120 Pa·s.'),
     t('The fourth prediction is 0.60 + 12 × 0.40 = 5.40 N. The observed-minus-predicted residual is −0.60 N. If the bearing term and gap stayed fixed, the inferred viscosity would be (4.8 − 0.60) × 0.00030/(0.030 × 0.40) = 0.105 Pa·s. If viscosity instead stayed fixed, the implied gap would be about 0.343 mm. One observation cannot identify the cause.'),
     t('Compare rising and falling speed sequences with the film temperature controlled and gap measured under load. A change correlated with temperature at matched gaps supports a property change. An independent bearing-only run checks the assumed intercept.')]),
  readings:[reading("Purdue ME 309 · Density and Pressure","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/DensityAndPressure_Reading.pdf",'Check how a local density is assigned and how pressure acts on a surface.'),reading("Purdue ME 309 · Viscosity and Viscous Stresses","https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/ViscosityAndViscousStresses_Reading.pdf",'Derive the shear-rate law and identify which velocity gradient enters it.'),reading("MIT 2.25 · Couette and Poiseuille flows","https://ocw.mit.edu/courses/2-25-advanced-fluid-mechanics-fall-2013/1a114d602956fa0dd328155f9b45f93d_MIT2_25F13_Couet_and_Pois.pdf",'Recover the linear profile by suppressing the pressure gradient.')]
} satisfies Week
