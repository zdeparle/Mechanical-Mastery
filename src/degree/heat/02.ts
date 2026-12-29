import figures from '../figures/heat/02'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'02', title:'Conduction through layers, cylinders and contacts',
  question:'A pipe gains insulation, but the outer area also grows. Can the change increase heat loss?',
  goals:['Derive plane and cylindrical conduction resistances.','Build a series and parallel resistance model with a contact jump.','Identify the assumptions behind a critical insulation radius.'],
  needs:['Steady energy balance and Fourier’s law.','Logarithms and integration with a radius-dependent area.'],workshop:'11-01',
  sections:[
    s('Connect temperatures to heat rates',
      t('For a plane wall with constant conductivity, no internal source and insulated edges, steady heat rate is the same through every cross section. Integrate Fourier’s law over thickness L and define thermal resistance as the temperature drop per unit heat rate.',String.raw`R_{\rm wall}=\frac{L}{kA},\qquad R_{\rm conv}=\frac{1}{hA},\qquad \dot Q=\frac{T_{\rm hot}-T_{\rm cold}}{\sum R_i}`),
      t('Series elements carry the same rate. Parallel paths share endpoint temperatures. For parallel paths, add the conductances 1/R and then invert the sum. A metal fastener can conduct a significant fraction of the total through a small area.'),
      t('Adjacent solids can show a temperature jump because microscopic contact is imperfect. If an area-specific contact resistance R″c in m²·K/W is given, divide it by the area used in that specification, usually the nominal mating area, to get K/W. The measured value may already account for incomplete microscopic contact. Check whether the quoted value already includes that area.')),
    {title:'How large must a thermal bypass be?',steps:[
      {text:'A module dissipates 30 W. Keep it at or below 90 °C with air at 30 °C. Its isothermal frame loses heat through 0.60 K/W to air. A pad connects the module to the frame through 3.5 K/W. Add a parallel strap 75 mm long with k = 180 W/(m·K) and two contacts of 0.30 K/W each. Assume steady one-dimensional paths.'},
      {text:'All 30 W pass through the shared frame. The frame reaches 48 °C, leaving a 42 K difference across either parallel path at the limit.',
        math:'\\dot Q_{\\rm pad}=42/3.5=12\\ \\mathrm W,\\qquad \\dot Q_{\\rm strap}=18\\ \\mathrm W'},
      {text:'Deduct both contact resistances from the strap allowance before sizing the conducting section. Treat contact resistance as fixed for this estimate.',
        math:'A_{\\min}=\\frac{0.075}{180(42/18-0.60)}\\approx240.4\\ \\mathrm{mm^2}'},
      {text:'If only whole square millimeters are available, choose at least 241 mm². More strap area cannot remove the shared frame temperature rise.'}
    ]},
    s('Integrate instead of choosing an arbitrary radius',
      t('A long cylindrical shell of length L has area 2πrL normal to radial heat flow. The heat rate is constant through the shell at steady state without generation, but the local flux falls as radius grows.',String.raw`\dot Q=-2\pi rL k\frac{dT}{dr},\qquad R_{\rm cyl}=\frac{\ln(r_o/r_i)}{2\pi kL}`),
      t('The logarithm results from integrating dr/r between the two radii while holding rate, k and L fixed. For convection use the actual areas at the inside and outside surfaces. If temperature drop is divided by watts per metre, the resulting resistance has units m·K/W. Divide this value by the modeled length in metres before adding a total resistance in K/W.'),
      t('A spherical shell has area 4πr². The same method gives a resistance (1/ri − 1/ro)/(4πk). A very thin shell of either shape should approach the plane-wall result based on its nearly constant area.')),
    s('Look for a competing area effect',
      t('Hold the temperature at a cylindrical insulation layer’s inner radius fixed. Assume constant insulation conductivity, constant outside h and negligible radiation. Increasing the outer radius adds conduction resistance while decreasing convection resistance.'),
      t('Differentiate the series resistance with respect to outer radius. At r = k/h it reaches a minimum, so heat loss reaches a maximum for fixed boundary temperatures.',String.raw`\frac{dR}{dr}=\frac{1}{2\pi L}\left(\frac{1}{kr}-\frac{1}{hr^2}\right),\qquad r_{\rm crit}=\frac{k}{h}`),
      t('When the original radius already exceeds k/h, an added layer decreases heat loss under this model. If the starting radius is smaller, compare the full before-and-after resistances. Passing the maximum does not by itself guarantee improvement over the original bare surface.'))
  ],
  worked:[
    ex('Locate a contact temperature drop','Two blocks carry 40 W through a shared 0.010 m² interface with R″c = 0.00050 m²·K/W. The hot side reads 70 °C. Find the adjacent cold-side temperature.',[
      t('The total contact resistance is 0.00050/0.010 = 0.050 K/W.'),
      t('The jump is 40 × 0.050 = 2 K. The opposite surface is at 68 °C.')],
      'The temperature jump decreases if actual contact conductance improves.'),
    ex('Size a parallel heat leak','Two independent paths connect the same 60 °C and 20 °C surfaces. One has 4 K/W resistance and the other 12 K/W. Find the equivalent resistance and total rate.',[
      t('The branch rates are 40/4 = 10 W and 40/12 = 3.333 W.'),
      t('Their sum is 13.333 W, so equivalent resistance is 40/13.333 ≈ 3 K/W.')],
      'The combined resistance is below either branch resistance.'),
    ex('Account for radial area','Insulation of k = 0.040 W/(m·K) runs from radius 10 to 20 mm over a 1 m length. Its surface temperatures differ by 30 K. Find the radial conduction rate.',[
      t('Resistance is ln(2)/(2π × 0.040 × 1) = 2.758 K/W.'),
      t('Heat rate is 30/2.758 = 10.88 W. The outer surface has twice the inner area, so its flux is half the inner value.')],
      'Both surfaces carry the same rate despite their different fluxes.')
  ],
  practice:[
    num('A uniform 5 mm plane sheet has area 0.20 m² and conductivity 0.50 W/(m·K). Find its steady conduction resistance.','Resistance','K/W',.05,.0001,'Use thickness in metres divided by conductivity times area.',[
      t('The resistance is 0.005/(0.50 × 0.20) = 0.050 K/W.')],
      'A rate of 20 W produces a 1 K drop.',[[50,'Convert the sheet thickness from millimetres to metres.']]),
    num('A series path has resistances 0.20, 0.10 and 0.50 K/W. The two ends differ by 40 K. Find heat rate magnitude.','Heat rate','W',50,.01,'All three elements carry the same heat rate.',[
      t('The total resistance is 0.80 K/W. The heat rate is 40/0.80 = 50 W.')],
      'Temperature drops of 10, 5 and 25 K sum to the imposed 40 K.'),
    num('A long cylindrical wire is coated with insulation of conductivity 0.060 W/(m·K). With constant external h = 20 W/(m²·K) and negligible radiation, find the critical outer radius.','Critical radius','mm',3,.002,'Set the derivative of cylindrical conduction plus outer convection resistance to zero.',[
      t('The critical radius is 0.060/20 = 0.003 m, or 3.0 mm.')],
      'This is an outer radius. Coating thickness depends on the bare radius.'),
    decide('A cylindrical shell carries steady, purely radial heat flow with no internal generation. Over equal lengths, how does the mean heat flux magnitude at radius 3r compare with that at r?',[
      ['It is one third as large.','The same heat rate crosses three times the area.'],['It is the same.','Only the integrated rate stays constant.'],['It is one ninth as large.','The squared area ratio applies to a spherical surface.']],0,'Use the surface area perpendicular to heat flow.',[
      t('For the cylinder q″ = Q̇/(2πrL). Tripling the radius divides this flux by three.')],
      'The temperature slope falls in the same proportion when k is constant.')
  ],
  assignment:assignment('Investigate a coating that raises heat loss','A long wire has radius 1.0 mm and fixed surface temperature 350 K. Examine a 1 m section in 300 K air with h = 15 W/(m²·K). Coating conductivity is 0.060 W/(m·K). Compare bare wire with coated outer radii of 4 and 10 mm. Assume steady radial conduction, constant h, perfect contact and no radiation or end losses.',
    ['Find the critical radius. Compute each total resistance from wire surface to air.','Rank the three heat rates and explain the role of surface area.','State how the interpretation changes if fixed electrical power replaces fixed surface temperature.'],
    [t('The critical radius is 0.060/15 = 4 mm. Bare resistance is 1/(2π × 0.001 × 15) ≈ 10.61 K/W. At 4 mm it is ln(4)/(2π × 0.060) + 1/(2π × 0.004 × 15) ≈ 6.33 K/W. At 10 mm the conduction term is 6.11 K/W and the outside film contributes 1.06 K/W, for about 7.17 K/W.'),
     t('Heat rates are approximately 4.71, 7.90 and 6.97 W. The 4 mm case is the maximum. Even at 10 mm the added area still leaves the resistance below its bare value.'),
     t('With fixed power leaving by this single path the steady heat rate is imposed. The surface rise is then power times resistance. The minimum resistance produces the lowest wire temperature under those assumptions.')]),
  readings:[reading("MIT Unified Engineering · 16.4 Thermal Resistance Circuits","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node118.html",'Construct a resistance diagram using surface temperatures as nodes.'),reading("MIT Unified Engineering · 16.5 Quasi-One-Dimensional Heat Flow","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node119.html",'Integrate through cylindrical and spherical layers with varying area.'),reading("MIT Unified Engineering · 17.2 Combined Conduction and Convection","https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/node123.html",'Join solid conduction and external convection in one model.')]
} satisfies Week
