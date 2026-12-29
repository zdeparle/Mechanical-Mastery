import type {Week} from '../types'
import {text as t,section as s,example as ex,numerical as num,decide,assignment,reading} from '../instruction'

import {withDrive} from '../project/drive/study'
import study from '../project/drive/case06'

export default withDrive({
  id:'06', title:'Choose a concept under changing priorities',
  question:'The bridge wins the team vote. What change in the archive’s priorities would reverse that result?',
  goals:['Score feasible options against disclosed outcome scales.','Find a ranking reversal analytically.','Compare a ranking gap with uncertainty and the value of the next test.'],
  needs:['Normalized weights and linear interpolation.','Constraint screening before preference scoring.'],workshop:'02-04',
  onPaper: {
    after: 'Choose what to learn next',
    title: 'Two ratings tied to one adjustment',
    ask: 'Can uncertainty reverse this concept choice? Both options pass all mandatory checks. Relative to the current concept, a redesign changes the service rating by 4 + a points and the maintenance rating by −1 − a points. One adjustment determines a between −3 and 3. The service weight w can independently vary from 0.40 to 0.70. The maintenance weight is 1 − w. Higher scores are better.',
    steps: [
      {
        text: 'Carry the same adjustment through both terms. A positive difference favors the redesign.',
        math: '\\begin{aligned}D&=w(4+a)+(1-w)(-1-a)\\\\&=5w-1+(2w-1)a\\end{aligned}',
      },
      {
        text: 'For a fixed weight, the worst adjustment can be found at an endpoint. Each resulting line in w also reaches a minimum at an endpoint. Check the four feasible corners.',
        math: '\\begin{array}{c|rr}&a=-3&a=3\\\\\\hline w=0.40&1.6&0.4\\\\w=0.70&1.3&3.7\\end{array}',
      },
      {
        text: 'The smallest supported lead is 0.4 points. Under the stated ranges the redesign remains ahead.',
      },
    ],
    verify:
      'Combining the worst service gain of 1 with the worst maintenance change of −4 would require the same adjustment to equal −3 and +3 at once. Testing that impossible combination could reverse the recommendation.',
  },
  sections:[
    s('Keep a veto distinct from a preference',
      t('Return to the screening sheet. A revised area camera now clears both pitch checks. The bridge and area concepts have each cleared the geometric screens. Neither has demonstrated legibility yet. Carry that condition as an open gate on both.'),
      t('The archive values short service time and low maintenance burden. Choose a physical measure and a scale for each. For a linear smaller-is-better scale with best reference a and worst reference b, score the candidate using a fixed pair of anchors.',String.raw`u(x)=100\max\left(0,\min\left(1,\frac{b-x}{b-a}\right)\right),\qquad b>a`),
      t('A score of zero means no further preference credit under this rule. A mandatory limit still needs its own row. Fix the anchors before adding a third concept so an unrelated alternative cannot rescale the first two.')),
    s('Ask what a weight buys',
      t('A weight compares a full swing from one anchor to the other on that measure. If storage cost already includes operator time, a second labor measure may count the same benefit twice. Rebuild the outcomes or defend the overlap.'),
      t('For two outcomes let w be the weight on service and 1 − w the weight on maintenance. Subtract the scores of the two designs rather than repeatedly recomputing both totals.',String.raw`D(w)=w(u_{B,s}-u_{A,s})+(1-w)(u_{B,m}-u_{A,m})`),
      t('The sign of D selects a preference only under the additive model. If maintenance matters much more on a slow station, separate scenario scores may describe the interaction better. Ask the owner to compare concrete outcomes at the anchors.')),
    s('Choose what to learn next',
      t('Uncertain ratings make a band around the score gap. A conservative lower gap combines the lower ratings for B with the upper ratings for A when those extremes can coexist and weights are nonnegative.'),
      t('If the lower gap remains positive over the credible weights, the preference survives those assumptions. Otherwise look for a test that can move the decision. With a linear gap on a closed weight interval the extrema are at the two endpoints.',String.raw`D_{\min}=\min\{D(w_{\mathrm{lo}}),D(w_{\mathrm{hi}})\}`),
      t('A close ranking can wait for evidence. A failed mandatory row needs a design change. Record the favored option, the runner-up and a specific observation that would reopen selection.')),
    {title:'Choose without inventing a probability',steps:[
      {text:'Two concepts have passed the technical screen. Under a quiet schedule, A scores 84 and B scores 76. Under a heavy schedule, A scores 58 and B scores 72. The same value scale applies in both settings. Nobody has a defensible forecast of their frequencies.'},
      {text:'A client asks to minimize the largest loss relative to the best available choice in each schedule. Subtract each score from the best score in its own column.',
        math:'r_A=(0,14),\\qquad r_B=(8,0)'},
      {text:'B limits this regret to eight points. A limits it to fourteen. If the client instead expected quiet service four days out of five and valued the mean, A would win with 78.8 against 75.2. Put the client’s decision rule beside the table. A change in that rule can explain a different recommendation.'}
    ]}
  ],
  worked:[
    ex('Build a service scale','Give 100 points at 60 s and zero at 100 s, linear between. Compare predicted service times of 70 and 82 s.',[
      t('Each second changes the score by 100/40 = 2.5 points. The two scores are 75 and 45.'),
      t('The 12 s difference therefore produces a 30 point service advantage.')],
      'A 95 s forecast still conflicts with a 90 s budget even though its preference score is positive.'),
    ex('Find a reversal','The bridge scores 85 and 55 on service and maintenance. A revised area option scores 65 and 85. When does the bridge lead?',[
      t('The service advantage is 20. The maintenance disadvantage is 30. The difference is 20w − 30(1 − w) = 50w − 30.'),
      t('The bridge leads above w = 0.60 and ties at 0.60. At w = 0.70 its lead is five points.')],
      'At zero service weight the maintenance winner must lead.'),
    ex('Remove false certainty','At service weight 0.70, B leads A by five points. Each service rating can move independently by up to four points without clipping. Hold maintenance ratings fixed. Can the order reverse?',[
      t('The adverse change to the service difference is eight points. Its weighted effect is 5.6.'),
      t('The lower gap is −0.6. A matched timed comparison could reduce this uncertainty.')],
      'A common additive shift of both service ratings would cancel on an unclipped scale.')
  ],
  practice:[
    num('One feasible concept scores 85, 70 and 50 on three fixed scales with corresponding weights 0.50, 0.30 and 0.20. Find the additive score.','Weighted points','score points',73.5,.001,'Multiply each rating by its own weight.',[
      t('42.5 + 21 + 10 = 73.5 points.')],'The total lies between the lowest and highest ratings.'),
    num('Option B leads by 30 service points and trails by 20 maintenance points. Find the service weight at the tie, with the remaining weight on maintenance. Give a fraction.','Tie weight','',.4,.0001,'Set the weighted gap to zero.',[
      t('30w − 20(1 − w) = 0 gives 50w = 20 and w = 0.40.')],'Beyond this weight service dominates.',[[.6,'Check which outcome receives w and which receives 1 − w.']]),
    decide('An option with the highest score demonstrably fails a mandatory identification check. What should the selection record say?',[
      ['Exclude it from the current feasible set.','Preference weights rank feasible options. Reconsider after redesign or a formally revised requirement.'],['Raise its weight for service performance.','That would hide a failed service condition.'],['Average the failed check into the maintenance score.','An identity error has no agreed trade against maintenance.']],0,'Separate what the client insists on from what they prefer.',[
      t('Document the failed row and what evidence could reopen the option.')],'Retain the option history for later review.'),
    num('One service weight moves from 0.10 to 0.16 while the same amount is removed from maintenance. The option scores 100 on service and zero on maintenance. How many points does its total gain?','Score change','score points',6,.001,'Multiply the shifted weight by the difference between ratings.',[
      t('The shift of 0.06 buys 100 points per unit weight, or 6 points.')],'The weights still sum to one.')
  ],
  assignment:assignment('Record a conditional selection','Bridge ratings for service and maintenance are 88 and 60. The revised area camera scores 68 and 80. Service weight lies between 0.55 and 0.75. Each service rating may move independently by ±3 points. Other ratings are fixed. Reader acceptance remains open on both.',
    ['Plot both nominal scores and solve for the tie.','Find the worst supported gap over the full weight and rating ranges.','Choose a provisional concept and name the evidence required to commit to it.'],[
      t('The nominal scores are 60 + 28w for the bridge and 80 − 12w for the area camera. Both reach 74 points at w = 0.50. Subtracting in that order gives the gap 40w − 20. It vanishes at 0.50 and spans +2 to +10 over the stated range.'),
      t('At adverse service ratings the service advantage shrinks to 14. The lower gap is 34w − 20, minimized at 0.55 with value −1.3. The adverse ratings tie at w = 20/34 ≈ 0.588. Above that weight the bridge leads even with the full stated rating errors. At w = 0.55 a strict lead requires a service advantage greater than 20(0.45)/0.55 ≈ 16.36 points.'),
      t('Carry the bridge as the reference candidate while retaining the revised area concept. Run a paired service study and a separate reader check. Return to the archive for a trade decision if the measured gap still changes sign.')]),
  readings:[reading("MIT · Product design and development notes","https://live.ocw.mit.edu/courses/15-783j-product-design-and-development-spring-2006/pages/lecture-notes/",'Examine how concept selection is connected to customer measures.'),reading("NASA · Technical risk management","https://www.nasa.gov/reference/6-4-technical-risk-management/",'Identify the specific uncertainty that could change the choice.')]
} satisfies Week,study)
