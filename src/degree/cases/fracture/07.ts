import drawings from '../../figures/cases/fracture/07'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  drawings,
  title:'Two load histories with one high peak',
  weeks:['03','04','06','07'],
  setup:'Mark the largest stress and the stress range on two tensile load cycles. Can the cycle with the smaller range set a more restrictive crack size?',
  main:{
    brief:'A fictional edge-cracked coupon has a constant geometry factor Y = 1.12. Under cycle A from 20 to 120 MPa its crack depth grew from 1.20 to 1.80 mm in 85,000 cycles. Treat the endpoints as exact. Switch to cycle B from 140 to 220 MPa at 1.80 mm. The assigned peak intensity cutoff is 20.0 MPa·√m. Use the continuous growth law below with depth in meters, intensity in MPa·√m and growth in meters per cycle. One fitted C applies to both histories for ΔK from 6 to 12 MPa·√m. Ignore closure, sequence transients and other failure modes in this exercise. These synthetic data cannot establish an inspection interval for equipment.',
    math:String.raw`K=Y\sigma\sqrt{\pi a},\qquad \frac{da}{dN}=C(\Delta K)^3`,
    tasks:[
      num('At what crack depth would a peak of cycle B first reach the specified intensity cutoff?','Cutoff depth','mm',2.097146218,.00006,'Use the peak stress for this question. Solve for length before converting to millimeters.',[
        t('At the cutoff, 20.0 = 1.12(220)√(πa). Squaring the isolated root gives a ≈ 0.00209715 m.')],
        'The starting peak intensity is 18.529 MPa·√m.',[[2.097146218*(220/80)**2,'A stress range belongs in the growth law. The cutoff is set at peak load.'],[2.097146218*Math.PI,'Keep π under the root with the crack depth.']]),
      num('Fit C to the entire observed A interval. What instantaneous rate does that fit predict just after the switch to B?','Initial B rate','nm/cycle',4.873526435,.00006,'For a fixed stress range, inverse square root of depth falls linearly with cycle count.',[
        t('On A, integrate from 0.00120 to 0.00180 m. This gives C ≈ 1.5932566 × 10⁻¹¹ in the stated units.',String.raw`C=\frac{2(a_0^{-1/2}-a_1^{-1/2})}{85000(Y\Delta\sigma_A\sqrt\pi)^3}`),
        t('On B the initial range is 1.12(80)√(π × 0.00180) = 6.73782 MPa·√m. Its cube times C gives about 4.87353 nm/cycle.')],
        'At the same depth the B rate is 0.8³ of the A rate.',[[600000/85000,'An average over cycle A neither gives its endpoint rate nor accounts for the changed range.']]),
      {...num('Starting at 1.80 mm, calculate the continuous B-cycle count at the cutoff depth. Report the result to the nearest whole cycle.','Modeled count','load cycles',54330,0,'Reuse the integrated law with the B range and new endpoints. Retain precision in the cutoff depth.',[
        t('Divide the drop in inverse square root of depth by half of C times (1.12 × 80 × √π)³. The continuous model gives about 54,330.41 cycles. Report 54,330 load cycles to the nearest whole cycle.')],
        'The endpoint ΔK is (80/220) × 20 = 7.273 MPa·√m, still inside the assigned interval.',[[27817,'This uses the larger A range to reach the B cutoff depth.'],[2612,'The peak stress sets the cutoff, while the intensity range governs the rate.'],[27817.16924,'This uses the larger A range to reach the B cutoff depth.'],[2612.43137,'The peak stress sets the cutoff, while the intensity range governs the rate.']]),
        discrete:{count:['load cycle','load cycles','cycle','cycles','count','counts']}},
      decide('Which statement explains the effect of switching to B at 1.80 mm?',[
        ['The rate and peak intensity both decrease after switching.','The maximum stress rises from 120 to 220 MPa.'],
        ['Growth slows and allowable depth decreases.','The model treats range and peak as separate inputs.'],
        ['The peak criterion is reached at the instant of switching.','The starting B intensity is below 20 MPa·√m.']],1,'Compare the two stresses at the same depth before considering growth.',[
          t('At fixed depth, peak intensity scales linearly with maximum stress. Growth scales with the cube of stress range under the given fit.')],
        'A lower local rate says little about remaining cycles without an endpoint.')
    ],
    defend:'Justify borrowing the fit across the load change within the exercise. Check both intensity ranges and identify one physical effect that could invalidate that transfer.',
    review:[
      t('With meters throughout, the fitted A interval runs from about 6.88 to 8.42 MPa·√m in range. The B interval runs from about 6.74 to 7.27 MPa·√m. Both fit the stipulated range.'),
      t('The inverse root representation integrates the changing rate instead of freezing it at the start. The cutoff calculation separately uses the maximum of the new history.'),
      t('The common C across different stress ratios is supplied for this model. Actual closure or a load-history effect could alter the rate. The count is a continuous-model crossing estimate.')
    ]},
  transfer:{
    brief:'Start again at 1.80 mm. Insert one isolated excursion to 220 MPa either immediately before or immediately after 50,000 additional A cycles. Neglect the isolated excursion’s own crack extension and any residual effect. Apply the peak cutoff whenever a peak occurs. Both schedules have the same list of stresses.',
    tasks:[
      num('What depth would the A block alone produce at its end?','Depth after A','mm',2.390210124,.00006,'Continue the linear trend in inverse square root of depth at the A slope for 50,000 cycles.',[
        t('Subtract 50,000/85,000 times the previously observed inverse-root drop from the inverse root at 1.80 mm. Invert and square to obtain 2.39021 mm.')],
        'The A intensity range at the end is about 9.71 MPa·√m.'),
      num('Evaluate the end-of-block 220 MPa trial intensity before applying the cutoff.','Late excursion','MPa·√m',21.35176007,.0006,'Insert the final depth in meters and use the actual trial peak.',[
        t('The trial value is 1.12 × 220 × √(π × 0.00239021) ≈ 21.3518 MPa·√m.')],
        'The maximum under A alone at the same depth is about 11.65 MPa·√m.'),
      decide('Which schedule reaches the peak criterion within the specified history?',[
        ['Only the early excursion.','The early excursion sees the smaller depth.'],
        ['Both excursions.','Reaching that depth on A does not apply a 220 MPa peak.'],
        ['Only the late excursion.','The maximum stress and maximum depth coincide only in that schedule.']],2,'Test the actual load paired with the crack size at each instant.',[
          t('The early excursion reaches 18.529 MPa·√m. The subsequent A block stays below 11.65 MPa·√m. The late trial exceeds 20 MPa·√m.')],
        'The order changes the peak criterion even with a memoryless growth law.')
    ],
    defend:'Explain why a list of cycle counts grouped only by stress can discard decisive evidence here even when the isolated peak adds zero growth.',
    review:[
      t('Identical growth through A gives identical trial end depths. Peak intensity also depends on when the high load appears.'),
      t('The late history crosses the cutoff on the excursion itself. Treating every cycle as if it contained that peak would assign both histories the same unsupported outcome.')
    ]},
  rubric:['Did I use peak stress and stress range for their separate roles?','Did I convert depth to meters and check the entire fit interval?','Did I pair the actual load with the depth present when it occurred?']
} satisfies StudyCase
