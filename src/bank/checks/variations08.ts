import {many,one} from '../author'
import type {Variations} from './attach'

export default {
  '08-01-concept':[()=>many(
    'A gearbox keeps its original tooth counts. After an oil change, efficiency rises from 88% to 94%. The motor supplies the same torque at the same speed. Which readings change as stated?',
    ['The output torque magnitude increases.','Less power becomes heat in the drive.'],
    [['The output shaft becomes faster.','The teeth still advance at the same rate. A reduction in losses changes the delivered torque at that rate.','power-speed'],
     ['The motor supplies less mechanical power.','Motor torque and speed are fixed, so their product stays the same.','boundary']],
    'Separate what the tooth geometry sets from what the losses change.',
    'Speed ratio follows the tooth counts. Output power is efficiency times fixed input power.',
    'The output receives more power at unchanged speed, so its torque rises. Less of the original motor power is lost. The two shaft speeds still obey the same ratio.'),
  ()=>many(
    'An engineer removes the single idler from an external gear train and remounts the end gears for direct mesh. The same driver supplies unchanged torque and speed. Each mesh passes 90% of incoming power. What changes?',
    ['The final gear turns opposite its previous direction.','The magnitude of output torque increases.'],
    [['The final gear spins 10% faster in magnitude.','One less mesh saves power. The magnitude of the speed ratio still uses the two end counts.','loss-speed'],
     ['The original idler tooth count determines the change in speed ratio magnitude.','The old idler count canceled between the two meshes. Direct drive has the same magnitude ratio.','idler'],
     ['Exactly the same power reaches the output.','A two-mesh path passes 0.9 × 0.9 of the input. One direct mesh passes 0.9.','efficiency']],
    'Count external meshes before and after removing the idler.',
    'A mesh reverses the direction. Successive efficiencies multiply. The idler count cancels from the overall speed ratio magnitude.',
    'The drive changes from two reversals to one. The same speed magnitude now carries 90% instead of 81% of the input power, so the final torque magnitude increases.')],
  '08-02-mixed':[()=>many(
    'Two fastener batches have the same thread designation but a different finish. Which measurements can directly compare the preload produced by one torque setting?',
    ['A calibrated axial load cell under the joint during tightening','An ultrasonic length change converted with a verified force calibration'],
    [['The two torque tools agree within their calibration tolerance.','Agreement on applied torque leaves the thread and bearing friction of each batch undetermined.','friction'],
     ['A thread gauge confirms equal nominal diameters.','A common nominal diameter does not establish a common nut factor.','factor']],
    'Look for a reading that responds to the axial force actually installed in each fastener.',
    'Force sensors can measure the load directly. A reliable elastic measurement can use an independently established load relation.',
    'The axial cell and the calibrated length measurement can each establish preload for a representative joint. Tool agreement and a matching thread size do not determine how much tension the torque produces.'),
  ()=>many(
    'A torque chart uses T = KFd at a specified bolt tension. Which separate changes lower the required torque for that same tension?',
    ['Use a smaller nominal diameter at fixed nut factor.','Adopt a finish with a lower measured nut factor at fixed diameter.'],
    [['Increase the elastic grip length without changing K or d.','Grip length affects elastic stretch. It is absent from this empirical torque relation.','stiffness'],
     ['Increase K while keeping d fixed.','Torque increases with K when tension and diameter stay fixed.','inversion']],
    'Treat the target tension as constant.',
    'Compare the new product Kd with the original product.',
    'A decrease in K or in d reduces the product for the same force. Length changes the bolt’s stiffness and stretch without entering this torque rule.',
    {assumptions:'Use the given empirical torque relation exactly. All compared bolts can carry the target tension elastically.'})],
  '08-02-concept':[()=>one(
    'Two bolts of equal nominal diameter are tightened to the same measured tension. A coating reduces the nut factor from 0.24 to 0.18. Under T = KFd, how does the required torque change?',
    'It falls to 75% of the former torque.',
    [['It stays the same because the tensions match.','Friction changes how much applied torque is needed to reach that tension. Compare the nut factors.','friction'],
     ['The new thread diameter must be measured before a comparison.','The nominal diameters are given as equal. They cancel from the torque ratio.','boundary'],
     ['It rises to about 133% of the former torque.','That uses the old factor divided by the new one. Here torque scales directly with K at fixed tension.','inversion']],
    'Mark which two factors in KFd are fixed.',
    'Divide the coated torque by the original torque before evaluating the ratio.',
    'With F and d unchanged, Tnew/Told = 0.18/0.24 = 0.75. This ideal fixture would need one quarter less torque for the same tension.'),
  ()=>one(
    'Two bolts share the same material and effective area. Bolt B has triple the elastic length of A and carries half its measured tension. How does B’s elastic extension compare with A’s?',
    'B extends 1.5 times as far as A.',
    [['B extends half as far.','Its strain is half as large, but that strain acts over three times the length.','strain-extension'],
     ['B extends one sixth as far.','Length multiplies the strain when converting to extension. A longer bolt stretches more at a fixed strain.','inversion'],
     ['B’s stress is higher because it has more material in tension.','The same effective area carries half the force. Length does not increase the axial stress.','stress']],
    'Separate the force per area from the length over which strain accumulates.',
    'Use δ = FL/(EA). Modulus and area match, leaving the force and length ratios.',
    'B has half the stress and strain. Its length is three times as great, so its extension is (1/2) × 3 = 1.5 times A’s.')],
} satisfies Variations
