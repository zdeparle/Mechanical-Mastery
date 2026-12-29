import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  id:'01', title:'Establish a controlled build baseline',
  question:'A scanner labeled D1 produces a different image after a software update. What would you need to reproduce yesterday’s result?',
  goals:['Distinguish the approved design from the article represented in a test.','Trace a component or software change into affected evidence.','Prepare a reproducible build and test record for the second term.'],
  needs:['The design packet from Senior design I or the reference configuration below.','Sampling pitch, motion and timing budgets.'],workshop:'12-04',
  sections:[
    s('Recover the reference configuration',
      t('The archive wants a correctly linked, legible image of a 600 × 400 mm flat drawing. Reference D1 moves a line sensor in X over a stationary facsimile at nominally 50 mm/s. A position trigger requests one line per 0.100 mm. Exposure lasts 0.40 ms. Use the supplied fictional records and simulated articles throughout this term.'),
      t('R1 requires full coverage and nominal pitch at most 0.100 mm on both axes. R2 allows 80 µm absolute X error at each independent reference mark. R3 allows 25 µm of travel per exposure. R4 allows 18 s from valid start at rest until both far-end parking and file verification, excluding return.'),
      t('R5 limits peak sheet rise to 2 K. R6 requires a designated reader to recover twelve specified revision marks. R7 requires 36 accepted images with correct identity in 54 usable minutes including review, return and rework. Air is 20–24 °C. Actual archival use, fabrication and powered trials are outside this case.')),
    s('Identify what actually ran',
      t('Name the first modeled assembly B1. Record the mount revision, scale identifier and orientation, camera mode, controller version, analysis version, calibration file, specimen and event clock. A bill of materials alone cannot recover a changed coefficient or a moved coordinate origin.'),
      t('Write an expected observable from the definition. With one sample at the center of each equal cell, raw rows and columns follow from the field and pitch.',String.raw`N_x=L_x/p_x,\qquad N_y=L_y/p_y,\qquad B=N_xN_y k`),
      t('Here both ratios are integers and k is bytes per stored sample. A matching byte count is a quick consistency check. Repetition, ordering and identity need additional evidence. Keep raw observations separate from processed outputs.')),
    s('Trace the effect of a change',
      t('For each approved change, list the interfaces and tests whose conclusions rely on the old value. Exposure affects movement during integration, available signal, temperature and potentially the maximum trigger rate. Preserve the old dataset under its original identifier.'),
      t('When several changes affect overlapping tests, count the union. For two sets of affected tests A and B, subtract the shared tests once.',String.raw`|A\cup B|=|A|+|B|-|A\cap B|`),
      t('A prior result can sometimes be retained. Give a technical argument that its inputs, measurement chain, relevant interactions and criterion are unchanged. Record who made that judgment and what observation would reopen it.'))
  ],
  worked:[
    ex('Find an unidentified camera setting','The same 6,000 × 4,000 grid is recorded as 48 MB in one run and 72 MB in another. Use decimal MB and assume no headers or compression.',[
      t('The grid holds 24 million spatial samples. The two sizes imply two and three bytes per location respectively.'),
      t('Inspect pixel encoding and packing in the two manifests before comparing storage time or pixel values.')],
      'Payload length alone cannot identify which channel mapping was used.'),
    ex('Check a substituted pulley','An encoder gives 10,000 counts per turn. A model assumes 100 mm of travel per turn but the substituted pulley advances 100.2 mm. Ignore slip. Find error after six turns.',[
      t('The controller reports 600 mm. True travel in the model is 601.2 mm.'),
      t('Reported minus reference is −1.2 mm. The pulse count can be exactly correct while position is wrong.')],
      'The scale conversion belongs in the controlled record.'),
    ex('Keep two histories','A software revision changes only the reconstruction coordinate for each line. Original trigger and exposure timestamps are retained. Which work can be reused?',[
      t('An independent calculation of physical displacement from unchanged measured position and exposure histories can remain applicable to that run.'),
      t('Reconstruct both image versions from the same raw file and recompute registered errors. Review whether the new image changes legibility or identity.')],
      'Reprocessing an old trace cannot demonstrate a new hardware run.')
  ],
  practice:[
    num('A 600 × 400 mm grid uses one sample per 0.100 mm square cell with two bytes stored per sample. Find the raw image size in decimal MB.','Raw megabytes','',48,.001,'Count cells in both directions.',[
      t('6,000 × 4,000 × 2 = 48 million bytes.')],'This assumes no compression or metadata.'),
    num('An unrecorded exposure change to 0.52 ms occurs at 50 mm/s. How much does motion exceed the 25 µm ceiling?','Excess motion','μm',1,.001,'Subtract the allowance from predicted movement.',[
      t('Motion is 50 × 0.52 = 26 µm. The excess is 1 µm.')],'The original setting cannot justify the changed exposure.'),
    decide('A log lists controller version 3 but omits which calibration file was loaded. The same controller accepts several files. What should happen to its registration result?',[
      ['Attribute it to the newest file.','The newest file might have been unavailable at run time.'],['Hold the configuration claim until the loaded file is recovered or the run is repeated under control.','A missing dependency prevents attribution.'],['Average the possible calibrations.','The average need never have run.']],1,'Identify the input required to reproduce the reported coordinate.',[
      t('Recover a contemporaneous manifest or repeat the evaluation. Preserve the ambiguous log as such.')],'Separate informational use from qualification evidence.'),
    num('A mount change affects 12 tests and an image change affects 8. Five additional tests are unique to a controller change. The first two sets share 3 tests. Count distinct affected tests.','Retest set size','',22,0,'Count shared items only once.',[
      t('12 + 8 − 3 + 5 = 22 distinct tests.')],'Document why any other results remain applicable.')
  ],
  assignment:assignment('Open the B1 build record','The approved D1 record lists a 5 µm encoder increment, 20 counts per row, a 0.40 ms exposure and 50 mm/s capture. A supplied B1 log instead lists 4 µm per count and the same count interval. At the same speed and exposure it stops after 6,000 requests. The camera limit remains 530 Hz. Assume center cells, exact increments and no interpolation.',
    ['Prepare an as-designed and as-run comparison with the seven requirements.','Compute actual pitch, covered length, trigger frequency and motion during exposure.','Write a disposition and identify evidence affected by a proposed correction.'],[
      t('The B1 pitch is 20 × 4 = 80 µm, so 6,000 requested cells span only 480 mm. Finer pitch has come with incomplete coverage. Demand is 50/0.080 = 625 Hz, or 95 Hz over capacity. The requests alone cannot establish which exposures occurred.'),
      t('At the specified exposure motion is still 20 µm. A controller change to 25 counts would restore nominal pitch and 500 Hz. Identify that change under a new revision before relying on it.'),
      t('Preserve the short-field request log and mark R1 failed for this variant. Recheck coverage, registration, throughput and reader evidence on the corrected setup. Record the configuration used for each remaining physical prediction.')]),
  readings:[reading("NASA · Configuration management","https://www.nasa.gov/reference/6-5-configuration-management/",'Identify how to distinguish the approved baseline from a particular test configuration.'),reading("NASA · Product implementation","https://www.nasa.gov/reference/5-1-product-implementation/",'Trace a definition through implementation and inspection.')]
} satisfies Week
