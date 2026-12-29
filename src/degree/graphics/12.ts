import figures from '../figures/graphics/12'
import {discrete} from '../discrete'
import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

export default {
  figures,
  id:'12', title:'Drawing review and revision control',
  question:'The model says 32 mm and the shop print says 30 mm. Which number should a machinist use?',
  goals:['Identify the governing product definition and the revisions that belong together.','Trace a design change through a mating part, a bill of materials and an inspection plan.','Write an unambiguous review finding and quantify a change in fit or stock requirements.'],
  needs:['Dimensions and tolerance chains','Basic assembly geometry'],workshop:'12-03',
  sections:[
    s('Identify the part before reading its dimensions',
      t('Check the part number, revision, sheet count, units and projection symbol. Then find the release record describing the controlling model, drawing or combined definition. A newer file modification time does not identify the approved configuration.'),
      t('A dimension is meaningful only in its declared location and units. A printed outline may have been resized. Never scale a screen image to resolve a conflicting callout. If authority is unclear, hold the affected operation, document the discrepancy and obtain a controlled disposition.'),
      t('For this course, a change package consists of the affected identifier and revision, the reason for change, the old and new requirements, evidence of review, the effective production range and a plan for existing parts. Organizations use different workflows. Follow the one declared for the product.')),
    s('Read the drawing in passes',
      t('First reconstruct the part from the views. Check whether the section crosses the intended hole, the indicated count agrees with the pattern and the depth callout specifies the right surface. Then review material, finish, interfaces, geometric controls, tool access and the inspection sequence.'),
      t('For an assembly, compare each balloon to the parts list. Multiply usage per assembly by the number of assemblies and account separately for spares, scrap and usable stock. A part used in three places can have one item number with a quantity of three.'),
      t('Trace a changed dimension into the mating part. A wider slot might clear the new tab while removing too much wall near a neighboring hole. A moved datum can invalidate an inspection fixture even if the solid body looks unchanged.')),
    s('Write a finding someone else can close',
      t('Identify the document, revision and zone. Quote the conflicting values and the resulting consequence. Ask for one specific decision and identify which records must follow that decision. Separate a verified conflict from a preference about how to model a feature.'),
      t('For example, mounting plate P7 revision C specifies two holes at 50.00 ± 0.05 mm pitch. The mating drawing specifies 50.30 ± 0.04 mm. The closest pitch difference is 50.26 − 50.05 = 0.21 mm. Whether that matters depends on the available assembly clearance.'),
      t('When the correction is approved, verify the updated model, published drawing, parts list, inspection program and any affected work instructions. Retain the superseded record with its applicability. Check whether stock can be used, inspected again, reworked or segregated under the approved plan.')),
    {title:'Does the revision move the part or the coordinate labels?',steps:[
      {text:'The original machining origin lies on the left face of a bracket. The hole coordinates are 18 and 66 mm. A fixture change moves the machining origin 8 mm to the right with no change in axis direction or scale. The design owner intends to keep both physical holes fixed.'},
      {text:'A point with old coordinate x now has coordinate x − 8. The revised program should call for 10 and 58 mm. Both files then describe the same 48 mm pitch and the same location from the left face.'},
      {text:'If the program instead keeps 18 and 66, each hole moves right by 8 mm. A pitch-only inspection still passes. Compare one coordinate to a physical locating face, then record the drawing revision, setup revision and program used for that inspection.',
        math:'x_{\\rm face}=x_{\\rm program}+8\\ \\mathrm{mm}'}
    ]}
  ],
  worked:[
    ex('A gap after a revision','A tab is 18.00 ± 0.04 mm wide. A slot changes from 18.15 ± 0.05 mm to 18.10 ± 0.05 mm. What happens to the worst width clearance?',[
      t('The largest tab is 18.04 mm. The old smallest slot was 18.10 mm, leaving 0.06 mm.'),
      t('The revised smallest slot is 18.05 mm, leaving only 0.01 mm. The reduction is 0.05 mm.')],
      'A minimum requirement of 0.04 mm would have passed before the change and failed after it.'),
    ex('Explain a shortage','Each camera carriage requires three guide pads. A batch contains 18 carriages. Five spare pads are requested and seven compatible pads are already released in stock.',[
      t('The assembly demand is 3 × 18 = 54 pads. With spares, the total is 59.'),
      t('The open requirement is 59 − 7 = 52 pads, assuming no loss in handling and all seven stock pads are compatible.')],
      'Obsolete inventory cannot automatically be counted toward a new revision.'),
    ex('A conflict hidden in a note','A general drawing note says all holes pass through. A specific section for a threaded hole shows a 12 mm blind hole without resolving usable thread depth. What should the reviewer do?',[
      t('Record the hole identifier, general note and section location. Check any declared precedence rule and the meaning of each depth. A drill point and usable full thread reach different depths.'),
      t('If the released package does not establish the required geometry, request a controlled clarification of the bottom, drill depth, minimum usable thread depth and allowed breakout.')],
      'The corrected definition should let the maker and inspector identify the same boundaries.')
  ],
  practice:[
    discrete(num('A bracket uses four identical bushings. A lot has 26 brackets, six extra bushings are required and 17 usable bushings of the correct revision are in stock. Assume no scrap. How many more must be obtained?','Additional bushings','',93,0,'Multiply the per-assembly count before adding spares.',[t('Demand is 4 × 26 + 6 = 110 bushings. Subtract 17 to get 93.')],'The final available count after procurement should be 110.'),{count:['bushing','bushings']}),
    decide('A shared model saved yesterday disagrees with a signed drawing released last week. Neither record states which governs and the release package is unavailable. What is the defensible next action?',[
      ['Select the dimension with the latest save date.','A recent save may be an unfinished edit.'],['Use the midpoint of the conflicting dimensions.','That invents a third definition.'],['Request a decision from the release authority.','This preserves the evidence and prevents an unsupported production choice.']],2,'Look for authority and applicability.',[t('Log both identifiers, revisions, conflicting values and the affected work. Resume from the approved definition.')],'A timestamp can help locate a change without proving its authority.'),
    num('A mounting slot is revised to 22.15 ± 0.03 mm. The largest permitted tab is 22.08 mm. Find the new worst width gap.','Minimum gap','mm',.04,.00001,'Use the smallest slot at the new revision.',[t('The lower slot limit is 22.12 mm. Subtract 22.08 mm to obtain 0.04 mm.')],'If centered, a tab at these limits has 0.02 mm on each side.'),
    num('A sheet at 1 to 2 scale shows a dimensioned 160 mm feature. The print service reduces the entire sheet to 95% of that plotted size. What length should the feature measure on paper, ignoring printer distortion?','Paper length','mm',76,.001,'Apply both scale factors once.',[t('First halve 160 mm, then multiply the plotted 80 mm by 0.95. The paper length is 76 mm.')],'The controlled feature dimension remains 160 mm.')
  ],
  assignment:assignment('Issue a correction for a guide plate','Released revision A of a plate has a centered slot 12.16 ± 0.04 mm wide. A draft revision B shows 12.10 ± 0.04 mm. A mating key is 12.00 ± 0.03 mm. The assembly requires at least 0.06 mm and at most 0.24 mm total width clearance. A work instruction refers to A, a purchase request cites B and a gauge sheet checks only 12.12 to 12.20 mm. No change authority has been issued for B.',[
    'Compute both revision clearance ranges. Determine every permitted nominal slot width if the ±0.04 mm allowance stays fixed.',
    'Write a review finding that identifies the conflict, the affected records, the functional consequence and the decision needed before ordering.',
    'Outline a disposition for 40 parts already labeled A. State what would have to be rechecked if the key width or slot datum also changed.'
  ],[
    t('Revision A spans 12.12 to 12.20 mm. The key spans 11.97 to 12.03 mm, giving [0.09, 0.23] mm clearance. Draft B gives [0.03, 0.17] mm and fails the lower bound.'),
    t('Let w be nominal slot width. Require w − 0.04 − 12.03 ≥ 0.06 and w + 0.04 − 11.97 ≤ 0.24. The permitted range is 12.13 to 12.17 mm. Revision A is inside it.'),
    t('A possible finding reads “The request cites unreleased B. Its tightest pairing leaves 0.03 mm against the required 0.06 mm. The instruction and gauge limits still describe A. Hold the order pending a decision to retain A or issue a compliant change.” Record which revisions apply to the 40 labeled plates and verify their inspection records before use. A new key width requires both gap limits to be recalculated. A changed datum also requires checking location and fixture alignment.')
  ]),
  readings:[reading('Engineering LibreTexts · Peer review in engineering design','https://eng.libretexts.org/Courses/Western_Technical_College/Inventor_Parametric_Design%3A_Level_1_%28Bahl%29/01%3A_Technical_Drawings/1.02%3A_Peer_Review_Process_and_Markup_Drawings/1.2.01%3A_The_Role_of_Peer_Review_in_Engineering_Design','Pick one review comment and rewrite it as a verifiable change request.'),reading('ASME · Revision of engineering drawings and associated documents','https://www.asme.org/codes-standards/find-codes-standards/y14-35-revision-engineering-drawings-associated-documents/2014/pdf','Identify the scope of revision control and distinguish it from geometric dimensioning.')]
} satisfies Week
