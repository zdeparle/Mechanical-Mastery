import figures from '../figures/aero/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Skin friction and transition',
  question:'A short rough strip changes the boundary layer on one face of a plate. How much of the total drag could that small strip influence?',
  goals:['Relate the wall velocity gradient to local skin friction.','Integrate a local correlation over the correct wetted area.','Estimate the effect of an uncertain transition location and identify what the estimate omits.'],
  needs:['No slip, dynamic viscosity and Reynolds number.','Improper integrals and local versus averaged quantities.'],workshop:'11-02',
  sections:[
    s('Find the velocity gradient at the wall',
      t('Consider a smooth stationary flat plate aligned with a uniform incompressible stream. Distance x runs downstream from the leading edge and y measures distance outward from the wall. A Newtonian fluid exerts downstream shear on the plate when the near-wall tangential velocity increases away from the surface.',String.raw`\tau_w=\mu\left.\frac{\partial u}{\partial y}\right|_{0},\quad c_f(x)=\frac{\tau_w}{q_\infty},\qquad Re_x=\frac{Ux}{\nu}`),
      t('No slip sets u to zero at the wall. It does not set its normal derivative to zero. A small viscosity can still give appreciable shear when velocity changes rapidly over a thin layer.'),
      t('In a laminar boundary layer, streamwise advection scales as U²/x and transverse viscous diffusion as νU/δ². Equating these scales gives δ/x of order Reₓ to the power −1/2. The numerical factor depends on how the edge is defined.')),
    s('Integrate one face before counting the next',
      t('The Blasius solution for laminar flow at constant outer speed gives the following local coefficient and an approximate thickness at 99% of outer speed. These are flat-plate results with zero imposed pressure gradient.',String.raw`c_f(x)=\frac{0.664}{\sqrt{Re_x}},\qquad \delta_{99}\simeq\frac{5x}{\sqrt{Re_x}}`),
      t('For one face of width b and length L, integrate q b cf dx. The x to the power −1/2 singularity is integrable at the origin. Set ξ = x/L. The coefficient is its trailing-edge value times ξ to the power −1/2. Its integral from ε to 1 multiplies the edge value by 2(1 − √ε). Letting ε approach zero gives twice the edge value for the mean.',String.raw`\bar C_f=\frac{1}{L}\int_0^L c_f\,dx=\frac{1.328}{\sqrt{Re_L}},\qquad D_f=q_\infty bL\bar C_f`),
      t('If both faces see the same flow the forces add. A coefficient based on total wetted area stays the same, while one based on single-face planform doubles. Neither computation includes pressure drag on a blunt edge.')),
    s('Treat transition as a measured input',
      t('The onset of turbulent motion depends on upstream disturbances, roughness, pressure history and receptivity. A universal switch at one Reynolds number can hide the uncertainty in a drag budget.'),
      t('For a screening calculation let each regime have a supplied local correlation. Integrate the laminar one up to the measured transition point and the turbulent one beyond it. If F denotes the integral of the local coefficient from the leading edge, it has units of length. To count only the downstream turbulent segment, subtract its integral through the transition station from its integral over the whole face. Then add the upstream laminar piece.',String.raw`D_f=q_\infty b\left[F_{\rm lam}(x_t)+F_{\rm turb}(L)-F_{\rm turb}(x_t)\right]`),
      t('Here both correlations use x measured from the same leading edge. This approximation omits the finite transition zone and the upstream memory of the downstream layer. A trip also has its own form drag. Vary xt and compare a separate shear or force measurement before assigning a cause.')),
    {title:'How much of a trip test can wall shear explain?',steps:[
      {text:'One face of a 1.0 m plate is 0.40 m wide at 250 Pa dynamic pressure. With x in meters, use a local coefficient 0.0016/√x ahead of transition and 0.0045 after it. A trip moves transition from 0.70 to 0.30 m. Take those positions and the two screening laws as exact.'},
      {text:'Subtract runs before integrating. Only the interval between the two transition locations changes its assigned friction law.',
        math:'\\Delta D=250(0.40)\\int_{0.30}^{0.70}\\left(0.0045-\\frac{0.0016}{\\sqrt{x}}\\right)\\,dx'},
      {text:'The predicted increase is about 0.08754 N. A measured increase of 0.120 ± 0.010 N leaves a positive residual even at the lower measurement bound.',
        math:'\\Delta D_{\\rm other,min}=0.110-0.08754\\approx0.02246\\ \\mathrm N'},
      {text:'That bound applies under the two stated laws. Trip form drag could contribute, but changes to the downstream profile would also change the modeled shear. A wall-shear traverse can test the latter.'}
    ]}
  ],
  worked:[
    ex('Recover shear from a velocity profile','An ideal near-wall fit uses u/U = 2η − η² with η = y/δ. For U = 15 m/s, δ = 3 mm and μ = 1.8 × 10⁻⁵ Pa·s, find the wall shear.',[
      t('Differentiate with respect to y. The wall gradient is 2U/δ = 10,000 s⁻¹.'),
      t('Shear is 1.8 × 10⁻⁵ × 10,000 = 0.180 Pa.')],
      'The derivative at the fitted outer edge is zero. A linear fit across the full thickness would give only half the wall gradient.'),
    ex('Distinguish a local and an average reading','On a fully laminar plate ReL = 160,000, q = 100 Pa and each of two identical faces has area 0.30 m². Estimate total friction drag.',[
      t('Local trailing-edge cf is 0.664/400 = 0.00166. The average is 0.00332.'),
      t('Two faces give 2 × 100 × 0.30 × 0.00332 = 0.1992 N.')],
      'Using the local trailing-edge value would miss the stronger shear near the leading edge.'),
    ex('Move a trip','A teaching model gives Fₗ(x) = 0.002√x and Fₜ(x) = 0.005 x^0.8 for numerical x in meters and F in meters. Let L = 1 m. Compare one face at transition locations 0.25 m and 1 m.',[
      t('At 0.25 m the combined integral is 0.001 + 0.005(1 − 0.25^0.8) ≈ 0.004351 m.'),
      t('With transition at the trailing edge the entire face uses the laminar relation, giving 0.002 m.')],
      'The early-trip prediction is about 2.18 times the late-trip result for the same speed and width.')
  ],
  practice:[
    num('At a station with Reₓ = 250,000 use the attached laminar flat-plate solution. Find the local shear coefficient.','Local coefficient','',.001328,.0000005,'Use the local prefactor 0.664.',[
      t('The square root of Reₓ is 500. The local value is 0.664/500 = 0.001328.')],
      'This describes a single station.',[[.002656,'That value is averaged from the leading edge.']]),
    num('A laminar flat plate ends at ReL = 250,000. Under constant external speed, find its average skin friction coefficient from the leading edge.','Mean coefficient','',.002656,.0000005,'Integrating the inverse square root doubles the end value.',[
      t('The average is 1.328/500 = 0.002656.')],
      'The upstream region has larger local shear.',[[.001328,'Include the whole plate in the average.']]),
    num('Dynamic pressure is 150 Pa. Each of two exposed faces has area 0.20 m². Mean skin friction coefficient based on wetted area is 0.004. Find total skin friction drag.','Friction force','N',.24,.0001,'Use the wetted area of both faces.',[
      t('Total area is 0.40 m². Drag is 150 × 0.40 × 0.004 = 0.24 N.')],
      'Equal friction on the two faces would give 0.12 N per face. The total wetted-area mean alone fixes only the sum.',[[.12,'That uses just half the total wetted area.']]),
    decide('A laminar calculation and a tripped test disagree. What would help separate transition from the direct load on the trip itself?',[
      ['Set the transition point at the trailing edge in all reductions.','That assumes away the mechanism being studied.'],['Compare only the local pressure at the plate center.','A single pressure cannot resolve distributed tangential shear.'],['Isolate the trip force at a measured transition location.','The observations constrain different parts of the drag budget.']],2,'Consider what the support balance measures in addition to wall shear.',[
      t('The balance sees the trip geometry as well as any change it causes downstream. Use an independent location indicator and compare integrated shear with total force.')],
      'A force increase alone cannot locate transition.')
  ],
  assignment:assignment('Bound the effect of an uncertain transition front','A synthetic one-face plate of width 0.50 m and length 1.0 m sees q = 200 Pa. Over its first 0.20 m the measured average cf is 0.004. In the remaining length, approximate local cf by 0.002 ahead of transition and 0.005 downstream. Transition lies between 0.30 and 0.70 m from the leading edge. The tare-corrected balance reads 0.420 ± 0.010 N with hard bounds.',
    ['Derive the force as a function of transition location and find the range from this model.','Determine whether any allowed transition point explains the balance.','Quantify the least unmodeled streamwise force and name one independent check.'],
    [t('Using meters, the integrated coefficient is 0.004 × 0.20 + 0.002(xt − 0.20) + 0.005(1 − xt) = 0.0054 − 0.003xt. Multiplication by 200 × 0.50 gives 0.54 − 0.30xt N.'),
     t('The admissible force range is 0.33 to 0.45 N. The measured interval of 0.410 to 0.430 N lies inside it. If all force is shear, solve xₜ = (0.54 − D)/0.30 for D in newtons. The higher force 0.430 N puts transition earlier, near 0.367 m. The lower force 0.410 N gives about 0.433 m.'),
     t('No additional force is required by these bounds. This does not establish that edge drag is zero. If an independent transition indicator placed xt at 0.60 m, the predicted 0.36 N would leave at least 0.050 N unexplained.')]),
  readings:[reading("Embry-Riddle · Boundary layer modeling","https://eaglepubs.erau.edu/compsimforaero/chapter/d-2/",'Compare the laminar plate solution with a model for turbulent shear.'),reading("NASA Glenn · Boundary layer","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/boundary-layer/",'Connect the no-slip condition to the velocity profile and separation.'),reading("NASA Glenn · Drag of a sphere","https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-of-a-sphere/",'Examine why transition can change pressure drag as well as friction.')]
} satisfies Week
