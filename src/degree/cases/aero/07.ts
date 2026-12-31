import drawings from '../../figures/cases/aero/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'An insert for a narrower tunnel',
  weeks:['03','05','06','07'],
  setup:'Sketch a wing seen from above. If every section has the same pressure difference at half chord, should every strip of the same spanwise width carry the same force?',
  main:{
    brief:'In a fictional low-speed test, an untwisted wing spans 1.60 m from tip to tip. The root chord is 0.240 m. Its elliptical planform and a simplified lower-minus-upper pressure difference are given below. Measure y from midspan and x aft from the local leading edge. Air density is 1.20 kg/m³ and speed is 20.0 m/s. Ignore wall interference. Treat the integrated pressure as lift to first order. Use the section law cₗ = 2π times effective incidence above zero lift in radians, uniform section properties and the classical elliptic loading model. Assume attached flow. Estimate induced drag only.',
    math:String.raw`c(y)=0.240\sqrt{1-(2y/b)^2}\ \mathrm m,\qquad \Delta p=300(1-x/c(y))\ \mathrm{Pa}`,
    tasks:[
      num('Find the lift on both halves of the complete wing.','Total lift','N',45.23893421,.0006,'Integrate across one local chord first. Compare the integral of the chord with the area of an ellipse.',[
        t('The triangular pressure profile averages 150 Pa. The lift density is 150c(y) N/m when c is in meters.'),
        t('The semiaxes of the planform are 0.800 and 0.120 m. Their product times π is 0.301593 m². At 150 Pa this gives 45.2389 N.')],
        'Root loading is 36 N/m and spanwise average loading is about 28.27 N/m.',[[57.6,'This assigns the full root chord to every section.'],[22.6194671,'Count the mirror half of the planform.']]),
      num('Find the predicted drag arising from the trailing vortex system.','Induced drag','N',1.06028752,.00006,'Identify how force per span varies with y. Use full span in the dimensional induced drag relation.',[
        t('The pressure integration gives elliptical loading, so the span efficiency is one. Dynamic pressure is 240 Pa.'),
        t('The ratio of induced drag to lift is L/(πqb²) = 0.0234375. Multiplying by lift gives 1.06029 N.')],
        'The implied downwash is about 0.469 m/s under the small-angle approximation.',[[4.24115008,'Using the semispan in place of the full span quadruples this estimate.']]),
      num('What geometric incidence above the zero-lift angle is consistent with the specified slope model?','Geometric incidence','°',7.0421864,.0006,'Recover the effective incidence from section pressure, then include the local inclination of the flow.',[
        t('The section coefficient is 150/240 = 0.625. Effective incidence is 0.625/(2π) rad.'),
        t('Add the uniform induced angle 0.0234375 rad and then convert the total to degrees. The sum is about 7.04219°.')],
        'The geometric setting exceeds the effective angle by 1.343°.',[[5.69931658,'The section law gives effective incidence. A finite wing also has downwash.']]),
      decide('Which interpretation of the assumed pressure profile survives a change of section model?',[
        ['It fixes a unique viscous profile drag.','The normal pressure difference leaves skin friction and detailed surface pressures undetermined.'],
        ['It gives sectional lift without fixing incidence by itself.','Pressure integrated over the projected area gives lift in this approximation. Inferring an angle uses an assumed response law.'],
        ['It establishes that the test was free of tunnel interference.','Unbounded flow is an assumption of this exercise.']],1,'Identify which calculation used the slope of 2π per radian.',[
          t('Changing the coefficient slope changes the required angle even when the target loading is unchanged.')],
        'A lift integral alone cannot identify all of the forces or the mechanism that produced it.')
    ],
    defend:'Recover the root circulation magnitude by a second route. State the evidence for treating the induced angle as uniform and identify one drag component this calculation omits.',
    review:[
      t('Dividing the root force density by ρU gives a circulation magnitude of 1.50 m²/s. The span integral gives the same value from L = ρUΓ₀πb/4.'),
      t('The stipulated pressure field makes the lift density proportional to the elliptical chord. This gives the classical uniform downwash result in free air.',String.raw`D_i=\frac{L^2}{\pi q b^2},\qquad \alpha-\alpha_0=\frac{0.625}{2\pi}+\frac{L}{\pi q b^2}`),
      t('The pressure field is an idealized load input. No skin-friction model was supplied. A real balance reading could contain additional forces.')
    ]},
  transfer:{
    brief:'A second insert has span 1.28 m. Chords have been increased to preserve total area. At the same dynamic pressure demand exactly the same lift. Its different span loading has an independently supplied efficiency of 0.90 for induced drag. Assume the planar lifting-line estimate still applies and wall effects are negligible.',
    tasks:[
      num('Find the new induced drag at that lift.','Second insert drag','N',1.84077695,.00006,'Form the drag ratio with lift and dynamic pressure fixed.',[
        t('Multiply the original value by (1.60/1.28)²/0.90 = 1.73611. This gives 1.84078 N.')],
        'Keeping area leaves the lift coefficient unchanged but reduces aspect ratio.'),
      num('At efficiency 0.90, what total span would recover the original induced drag exactly?','Required span','m',1.6865481,.00006,'Solve for the span that keeps the product of efficiency and squared span unchanged.',[
        t('Equality requires 0.90b² = 1.60². Take the positive root, 1.68655 m.')],
        'The required span exceeds the original one.'),
      decide('Can an incidence for this second insert be inferred by treating the supplied efficiency as a measured local downwash correction everywhere?',[
        ['Yes, area fixes induced angle point by point.','The coefficient and area give no local spanwise information.'],
        ['Yes, the efficiency specifies one unique circulation distribution.','Several distributions can have the same integrated drag.'],
        ['No, because efficiency leaves local loading unresolved.','A single integrated drag factor does not supply a field of effective angles.']],2,'Compare the information in a span integral with that in a function of span.',[
          t('Uniform downwash followed from the first case’s loading. The new efficiency describes an integrated loss.')],
        'A measured lift curve for the complete insert, with its zero-lift angle and a monotonic working range, would let you infer a setting for the requested lift.')
    ],
    defend:'Explain why widening the chord again cannot by itself restore the old drag at fixed lift, speed, density, span and efficiency.',
    review:[
      t('Area cancels on writing CL = L/(qS) and AR = b²/S in the induced drag law. At fixed lift and q the comparison depends on e times squared span.'),
      t('A real change of chord could change the loading and its efficiency. That would require new evidence and would depart from the fixed-efficiency comparison.')
    ]},
  rubric:['Did I integrate over both the chord and the complete span?','Did I use radians in the slope law before reporting the geometric incidence?','Did I separate the integrated drag factor from information about local flow?']
} satisfies StudyCase
