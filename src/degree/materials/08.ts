import figures from '../figures/materials/08'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'08', title:'Tensile tests and permanent strain',
  question:'Near the end of a tensile test the force falls. Does the material in the neck have to be getting weaker?',
  goals:['Separate machine displacement from specimen extension.','Compare engineering and true stress and strain before necking.','Estimate offset yield and residual strain under elastic unloading.'],
  needs:['Nominal axial stress and strain.','Logarithms and the slope of a line.'],workshop:'05-02',
  onPaper: {
    after:"Change the reference configuration",
    title:"Can two stress measures give the same work?",
    ask:"An ideal specimen stretches uniformly at constant engineering stress 150 MPa from engineering strain 0 to 0.200. Its starting gauge volume is 1.00 cm³. Assume constant volume and ignore loading before this interval. Calculate the work first from force and extension, then by integrating true stress against logarithmic strain. Why would a rectangle at the final true stress give a different answer?",
    steps:[
      {text:"The original area fixes the force. The extension is 0.200 times the starting length, so the two unknown dimensions appear only as their product.",
        math:"W=s A_0(0.200 L_0)=150\\times10^6(10^{-6})(0.200)=30.0\\ \\mathrm J"},
      {text:"Use e for engineering strain. Conservation of volume makes true stress increase, while the logarithmic increment per unit e decreases.",
        math:"\\sigma=s(1+e),\\qquad d\\varepsilon=\\frac{de}{1+e}"},
      {text:"Those factors cancel at each instant. The volume multiplying the true work density stays constant.",
        math:"W=V_0\\int\\sigma\\,d\\varepsilon=V_0\\int_0^{0.200}s\\,de=30.0\\ \\mathrm J"},
    ],
    verify:"The final true stress is 180 MPa. Applying it over the entire logarithmic interval ln(1.2) gives 32.8 J, an overestimate because the specimen reached that stress only at the end.",
  },
  sections:[
    s('Decide which length was measured',
      t('Let the initial gauge length and cross-sectional area be L₀ and A₀. The testing machine measures force F. An extensometer measures a length change between two specified marks. Engineering strain and stress use the original dimensions throughout the test.',String.raw`e=\frac{L-L_0}{L_0},\qquad s=\frac{F}{A_0}`),
      t('Crosshead travel may include grip seating, frame compliance and stretch outside the gauge. If a verified linear compliance C represents everything except the gauge, subtract CF from the crosshead motion before calculating gauge strain. A specimen-mounted extensometer addresses the length more directly.'),
      t('The initial linear slope gives an elastic modulus when alignment, strain resolution and load range are adequate. A curved toe due to seating can change the inferred slope and every subsequent estimate based on elastic unloading.')),
    s('Change the reference configuration',
      t('For monotonic uniform axial stretch, accumulate small length increments relative to the current length. The result is logarithmic strain. True axial stress uses the current area.',String.raw`\varepsilon=\int_{L_0}^{L}\frac{d\ell}{\ell}=\ln(1+e),\qquad \sigma=\frac{F}{A}`),
      t('Approximate constant volume during uniform plastic deformation gives AL ≈ A₀L₀. Under that assumption σ ≈ s(1 + e). After a neck forms, the gauge-average extension cannot supply the local area. Measure the neck and account for a multiaxial stress state when interpreting a local flow curve.'),
      t('The maximum engineering stress occurs at maximum load because A₀ stays fixed. The mean axial stress at the neck can keep rising as the force falls if the area loses a larger fraction of its initial value over the same interval. Recovering the stress at a specific point within that section needs more information.')),
    s('Define yield from a reproducible rule',
      t('Some materials have no sharp yield point. A 0.2% offset proof stress is the intersection between the measured curve and a line parallel to the initial elastic slope starting at e = 0.002. Apply the specified convention and report the strain measure.',String.raw`s_{\rm line}=E(e-0.002)`),
      t('With small strains and linear unloading of slope E, elastic recovery is the present stress divided by E. Subtract that value from total strain for an estimated residual. At the offset intersection, substituting s = E(e − 0.002) gives exactly 0.002 under this unloading model. This is why the offset is closely related to the permanent extension under that unloading model.',String.raw`e_{\rm residual}\simeq e-\frac{s}{E}`),
      t('A proof stress is a measured material descriptor. Allowable service loads also depend on geometry, environment, failure modes, uncertainty and the governing design criteria. Check the assumptions before transferring a coupon result to a part.'))
  ],
  worked:[
    ex('Correct a displacement trace','At 8.00 kN, crosshead travel from the unloaded state is 0.190 mm. The calibrated external compliance is 0.0100 mm/kN. Use a 50.0 mm gauge and 20.0 mm² original area. Find the engineering strain and stress, then compare the secant modulus with and without the external displacement correction.',[
      t('Subtract 0.080 mm of external displacement. The gauge extends 0.110 mm, so e = 0.00220. Stress is 8000/20 = 400 MPa.'),
      t('The secant slope from the origin is 400/0.00220 ≈ 182 GPa. Using all 0.190 mm would give only 105 GPa.')],
      'A secant from one point estimates E only if the interval is elastic and the origin is established.'),
    ex('Recover the current area','Before necking, a bar at e = 0.20 has s = 320 MPa. Assume constant volume. Find logarithmic strain and true stress.',[
      t('The length ratio is 1.20. The area ratio is therefore 1/1.20. Log strain is ln(1.20) = 0.1823.'),
      t('True stress is 320 × 1.20 = 384 MPa.')],
      'At a positive uniform extension the current area is smaller, so the true stress exceeds nominal stress.'),
    ex('Find the crossing between readings','Take E = 200 GPa. Linear interpolation is appropriate between (e = 0.003, s = 300 MPa) and (0.004, 350 MPa). Estimate the 0.2% offset stress.',[
      t('The offset line is at 200 and 400 MPa respectively. Subtracting line stress from measured stress gives +100 then −50 MPa.'),
      t('Zero occurs 100/150 of the way across. The intersection is at e ≈ 0.003667 and s ≈ 333.3 MPa.')],
      'The estimated residual is 0.003667 − 333.3/200,000 ≈ 0.002.')
  ],
  practice:[
    num('The frame and grips contribute 0.006 mm/kN. At 12.0 kN, crosshead travel is 0.250 mm. Find the corrected extension of the gauge, assuming this calibration includes all motion outside it.','Gauge extension','mm',.178,.0001,'Compute the motion outside the gauge first.',[
      t('The correction is 0.006 × 12.0 = 0.072 mm. Subtract it to obtain 0.178 mm.')],
      'The gauge extension is smaller than total crosshead travel.'),
    num('At uniform engineering strain 0.15 and nominal stress 280 MPa, estimate true stress with plastic volume conservation.','True stress','MPa',322,.1,'Use A₀/A = 1 + e.',[
      t('The ratio of original to current area is 1.15. Multiply by 280 MPa to get 322 MPa.')],
      'The calculation presumes uniform deformation.'),
    decide('After a visible neck forms, force drops by 5% and measured minimum cross-sectional area drops by 12% over the same interval. How does F/A at the minimum section change?',[
      ['It rises.','The ratio 0.95/0.88 exceeds one.'],['It falls by 5%.','That would describe F divided by the original area.'],['It stays constant.','The area and force ratios differ.']],0,'Compare the new force fraction to the new area fraction.',[
      t('Write the new value as 0.95F/(0.88A). Dividing by F/A leaves 0.95/0.88 ≈ 1.0795. The section-average axial stress increases about 8%, even with decreasing load.')],
      'Interpreting this as a uniaxial material flow stress requires additional care.'),
    num('Unload linearly from e = 0.00600 and s = 360 MPa with E = 180 GPa. Find residual engineering strain as a percentage.','Residual strain','%',.4,.001,'Subtract the elastic part in strain units before converting to percent.',[
      t('The elastic strain is 360/180,000 = 0.002. The remaining 0.004 equals 0.400%.')],
      'Zero stress at the end still permits permanent deformation.',[[.2,'That is the elastic recovery in percent.']])
  ],
  assignment:assignment('Reconstruct a proof-stress report','The original area is 25.0 mm² and the gauge length is 50.0 mm. A gauge extensometer reports (extension in mm, force in kN) of (0.050, 5.00), (0.150, 8.00) and (0.200, 9.00). Assume the first interval starts at zero and is linear elastic. Interpolate linearly between the last two readings.',
    ['Compute the engineering strain and stress at each point and the initial E.','Estimate the 0.2% proof stress and corresponding force.','Predict permanent extension after unloading from the last point with the initial slope. State a limitation of the sparse record.'],
    [t('The engineering strains are 0.001, 0.003 and 0.004. The stresses are 200, 320 and 360 MPa. The initial slope is 200 GPa.'),
     t('At the last two points the measured stress minus the offset line is +120 and −40 MPa. On a straight segment the fraction to the crossing is 120/(120 + 40) = 0.75. Interpolate strain and stress at that same fraction to obtain 0.00375 and 350 MPa. Multiplying by 25 mm² gives 8.75 kN.'),
     t('From the last point the estimated residual strain is 0.004 − 360/200,000 = 0.00220, or 0.110 mm over 50 mm. More points are needed to check linear interpolation and a recorded unloading branch to test recovery.')]),
  readings:[reading("DoITPoMS · Mechanical testing of metals","https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/printall.php",'Identify the lengths and areas associated with reported properties.'),reading("DoITPoMS · True and nominal stress and strain","https://www.doitpoms.ac.uk/tlplib/mechanical_testing_metals/necking.php/true.php",'Check the assumptions behind the conversion between true and nominal stresses.'),reading("MIT OpenCourseWare · Mechanical behavior of materials","https://ocw.mit.edu/courses/3-032-mechanical-behavior-of-materials-fall-2007/pages/lecture-notes/",'Use the deformation-under-force and plasticity notes to explain why local strain matters.')]
} satisfies Week
