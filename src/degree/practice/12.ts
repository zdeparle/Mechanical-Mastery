import figures from '../figures/practice/12'
import type { Week } from '../types'

export default {
  figures,
  id: '12',
  title: 'Critical paths, resources and change control',

  question:
    'The activity list shows two prototype tests running at once. There is only one test stand. Which sequence meets the delivery date, and which proposed expense actually brings it closer?',
  goals: [
    'Calculate early and late dates, total float and critical paths in a finish-to-start network.',
    'Identify a shared-resource conflict and compare feasible task sequences.',
    'Evaluate an acceleration proposal and document the effect of a controlled schedule change.',
  ],
  needs: [
    'Interpret a directed acyclic dependency graph and calculate maxima and minima.',
    'Distinguish elapsed working time from a calendar date and compare incremental costs.',
  ],
  sections: [
    {
      title: 'Calculate the precedence-only schedule',
      steps: [
        {
          text: 'Give each activity an owner, duration, required inputs and objective completion condition. Assume finish-to-start dependencies, no lags and a common working-time calendar. Use elapsed days from time zero. A three-day task starting at 2 occupies the interval from 2 up to 5 and finishes at 5.',
        },
        {
          text: 'In a forward pass process predecessors before successors. A task with no predecessors starts at zero. At a merge all predecessors must finish, so the latest predecessor finish determines the earliest start.',
          math: String.raw`ES_j=\max_{k\in\mathrm{pred}(j)}EF_k,\qquad EF_j=ES_j+d_j`,
        },
        {
          text: 'The longest path duration gives the earliest network finish when all required resources are available. Two equally long paths can both control completion. Saving time on only one of them may give no overall improvement.',
        },
        {
          text: 'Predict the completion time and identify which branch governs the merge. Each tuple gives an activity, its duration and predecessor IDs in a valid calculation order.',
          program: {
            source: `tasks = [('A', 2, []), ('B', 4, ['A']), ('C', 3, ['A']), ('D', 1, ['B','C'])]
finish = {}
for task, d, pred in tasks:
    start = max((finish[k] for k in pred), default=0)
    finish[task] = start + d
print(finish['B'], finish['C'], finish['D'])`,
            output: '6 5 7',
            explain:
              'C ends at 5, but D must wait for B until 6. This computation assumes enough people and equipment for both branches to run concurrently.',
          },
        },
      ],
    },
    {
      title: 'Locate float and resource conflicts',
      steps: [
        {
          text: 'For a backward pass set terminal late finishes to the required finish time. Use the earliest achievable project finish as the target when finding the ordinary critical paths. Work backward through the successors. An activity must finish in time for every immediate successor to start.',
        },
        {
          text: 'Late finish is the minimum of successor late starts. Subtract duration for late start. Total float measures the difference between the late and early start under the stated target and network.',
          math: String.raw`LF_j=\min_{k\in\mathrm{succ}(j)}LS_k,\quad LS_j=LF_j-d_j,\quad TF_j=LS_j-ES_j`,
        },
        {
          text: 'Activities on a critical path have zero total float under the earliest-finish target. A tighter external target can produce negative float and signal an infeasible date. Float on successive tasks can be shared. Spending it twice can delay the project.',
        },
        {
          text: 'Overlay the resource requirements on the early intervals. When two indivisible tasks require the same exclusive resource, try feasible precedence orders and recalculate the finishing time. Record which order is a resource decision so a later review can reconsider it.',
        },
      ],
    },
    {
      title: 'Evaluate a proposed change against the baseline',
      steps: [
        {
          text: 'For a defined shorter activity duration, calculate the added direct cost per activity-day saved. This slope assumes linear or specified discrete tradeoffs over that range. The useful saving is the reduction in the resource-feasible project duration after replanning.',
          math: String.raw`m=\frac{C_{\rm fast}-C_{\rm normal}}{d_{\rm normal}-d_{\rm fast}}`,
        },
        {
          text: 'Compare the incremental cost with avoided delay costs or the value of earlier completion. Recompute the schedule after every proposed change. Another branch may become critical or the reduced activity may still wait for a shared resource.',
        },
        {
          text: 'An approved schedule baseline should retain its scope, revision, dependencies, owners, acceptance evidence and assumptions. Record the proposed change, reason, cost, schedule impact, risks, affected documents and approval authority. Keep the original dates available when reporting forecast deviations.',
        },
        {
          text: 'A skipped verification task changes the evidence delivered. Treat it as a scope and technical decision requiring its own review. The schedule calculation alone cannot establish equivalence of an unverified product.',
        },
      ],
    },
    {title:'An early finish on one branch can hide a late project',steps:[
      {text:'A review needs both a calculation and a test. The calculation takes either four or ten days, equally likely. The test always takes seven days. Work starts together, with separate staff and no other constraints.'},
      {text:'In the fast case the review starts at day seven. In the slow case it starts at day ten. Find the controlling branch in each case before weighting the outcomes.',
        math:'E[\\max(C,7)]=\\tfrac12(7)+\\tfrac12(10)=8.5\\ \\text{days}'},
      {text:'Replacing both durations with their means gives a seven-day plan. The calculation’s early finish cannot compensate for its late finish because the review still needs the test. If the promise is to be ready by the end of day eight, only half the cases meet it.'}
    ]},
  ],
  worked: [
    {
      title: 'Find the float on a shorter branch',
      prompt:
        'A lasts 3 days. B and C follow A and last 5 and 2 days respectively. D lasts 4 days after both. Assume unlimited resources and use earliest project finish as the backward-pass target. Find C’s total float.',
      steps: [
        {
          text: 'A finishes at 3. B and C finish at 8 and 5. D runs from 8 to 12, so 12 is the project target.',
        },
        {
          text: 'D must start by 8. C must therefore finish by 8 and can start as late as 6. Its earliest start is 3, so total float is 3 days.',
        },
      ],
      check: 'Delaying C by three days makes it finish alongside B. A fourth day would delay D.',
    },
    {
      title: 'Assign one inspection station',
      prompt:
        'Two independent parts are ready at days 2 and 4. Their inspections require the same station for 4 and 1 uninterrupted days respectively. A two-day joint review follows both. Compare station orders with no changeover time.',
      steps: [
        { text: 'Inspect the first part from 2 to 6 and the second from 6 to 7. Review finishes at 9.' },
        {
          text: 'With the second part first, wait until 4, inspect it to 5, then inspect the other to 9. Review finishes at 11.',
        },
      ],
      check:
        'For these fixed release times and no intervening tasks, unnecessary idle time cannot improve either order. The first ordering saves two days.',
    },
    {
      title: 'Evaluate an acceleration quote',
      prompt:
        'Two parallel branches take 12 and 11 days and feed the same final milestone. A supplier offers to shorten the 12-day branch by three days for USD 900. Each day of earlier project completion is valued at USD 500. No other constraints apply. How much does the milestone advance, and is the full acceleration offer worthwhile?',
      steps: [
        {
          text: 'The old finish is day 12. The new branch durations are 9 and 11 days, so the new finish is day 11.',
        },
        {
          text: 'One project day is saved for USD 900. The stated value is only USD 500. The change has a net disadvantage of USD 400.',
        },
      ],
      check:
        'The supplier’s price is USD 300 per branch-day saved. Only one of those days moves the project finish.',
    },
  ],
  practice: [
    {
      kind: 'number',
      label: 'Earliest finish',
      unit: 'day',
      value: 12,
      abs: 0.005,
      slips: [{ value: 7, feedback: 'The activity must wait for both predecessors. Use the later finish.' }],
      prompt:
        'A four-day activity has two required predecessors finishing at elapsed days 3 and 8. With no lag and sufficient resources, find its earliest finish from project time zero.',
      hint: 'Start when every required predecessor is complete.',
      solution: [
        { text: 'The later predecessor finishes after 8 days. With no lag, the earliest finish is 8 + 4 = 12 days from project time zero.' },
      ],
      check: 'It cannot begin at day 3 while the second input is missing.',
    },
    {
      kind: 'choice',
      prompt:
        'Two paths of equal duration independently control the same completion milestone. An activity unique to one path is shortened by one day. No dependencies or resource constraints change. What happens to project duration?',
      hint: 'Recalculate the maximum path duration after the change.',
      options: [
        { text: 'It falls by one day.', feedback: 'The unaffected path still reaches the original finish.' },
        { text: 'It is unchanged.', feedback: 'The other path continues to control the finish.' },
        {
          text: 'It increases by one day.',
          feedback: 'A shorter activity with unchanged dependencies introduces no added delay here.',
        },
      ],
      correct: 1,
      solution: [
        {
          text: 'The new duration is the maximum of the original duration and one day less, so it remains the original duration.',
        },
      ],
      check: 'Shortening an activity shared by both paths could produce a different result.',
    },
    {
      kind: 'number',
      label: 'Total float',
      unit: 'day',
      value: 3,
      abs: 0.005,
      slips: [
        {
          value: 6,
          feedback:
            'The time from earliest start to latest finish also includes the activity’s own three-day duration.',
        },
      ],
      prompt:
        'A three-day activity has earliest start at day 4. Its immediate successors have late starts of days 10 and 13. Under finish-to-start constraints with zero lag, find total float.',
      hint: 'Choose the earlier successor late start for the activity’s late finish.',
      solution: [
        { text: 'Late finish is min(10, 13) = 10. Late start is 10 − 3 = 7. Total float is 7 − 4 = 3 days.' },
      ],
      check: 'Its earliest finish is 7, also three days ahead of its latest finish.',
    },
    {
      kind: 'choice',
      prompt:
        'A new forecast shows the qualification review finishing four days after its approved date. Which action preserves the ability to audit the change?',
      hint: 'Separate the approved history from a forecast and any proposed revision.',
      options: [
        {
          text: 'Overwrite the baseline dates with the latest forecast.',
          feedback: 'This erases the reference needed to quantify the deviation.',
        },
        {
          text: 'Mark the unfinished review complete on the original date.',
          feedback: 'A forecast date cannot substitute for completion evidence.',
        },
        {
          text: 'Log the new forecast alongside the original baseline.',
          feedback: 'Record the four-day variance, affected commitments, planned response and who may approve a baseline change.',
        },
      ],
      correct: 2,
      solution: [
        {
          text: 'Record actual progress and affected dependencies. Route any change in scope or approved dates through the stated authority, preserving prior revisions.',
        },
      ],
      check:
        'Another reviewer should be able to reconstruct the original plan and explain the current forecast.',
    },
    {
      kind: 'number',
      label: 'Cost per project day saved',
      unit: 'USD/day',
      value: 750,
      abs: 0.005,
      slips: [
        { value: 500, feedback: 'The task itself loses three days, but the overall project saves only two.' },
      ],
      prompt:
        'A parallel branch takes 18 days and another 16 days. Both start at zero and feed one milestone. Reducing the longer branch to 15 days costs USD 1500. Find cost per day saved on the whole project.',
      hint: 'Calculate the finish before and after using the larger branch duration each time.',
      solution: [
        {
          text: 'Reducing the longer branch moves the finish from day 18 to day 16. Divide the fee by the two project days actually saved to get USD 750 per day.',
        },
      ],
      check: 'Further shortening only the 15-day branch would produce no added project saving.',
    },
  ],
  assignment: {
    title: 'Replan a prototype test bottleneck',
    brief:
      'Use elapsed working days, zero lags and indivisible tasks. A prepares the specification in 2 days. B and C follow A and take 4 and 3 days. D follows B for 3 days and E follows C for 2 days. D and E require the same single stand. F needs both tests and lasts 2 days. G follows F for 1 day. Delivery is due at day 12. The shop can shorten either B by one day for USD 200 or C by one day for USD 500. All test scope stays unchanged. Each day beyond 12 costs USD 800. No early bonus applies.',
    deliverables: [
      'List early and late dates and total float ignoring the stand constraint, using the earliest finish as target. Identify the impossible overlap.',
      'Compare both feasible test orders with no acceleration and with each permitted acceleration separately. State the least-cost route including delay.',
      'Draft a change request naming the affected dependencies, decision owner, required verification records and the baseline and forecast dates.',
    ],
    review: [
      {
        text: 'Ignoring the stand, early intervals A through G are 0–2, 2–6, 2–5, 6–9, 5–7, 9–11 and 11–12. Late intervals are 0–2, 2–6, 4–7, 6–9, 7–9, 9–11 and 11–12. Only C and E have float, two days each. D and E overlap from 6 to 7.',
      },
      {
        text: 'Without acceleration, scheduling D first gives D from 6 to 9 and E from 9 to 11, finishing the project on day 14. E first gives E from 5 to 7 and D from 7 to 10, finishing on day 13. The common three-day tail contains F and G. Shortening B gives 13 in either order. Shortening C gives 14 with D first and 12 with E first. The best unaccelerated plan costs USD 800 in delay. Shortening B still costs USD 1000 including delay.',
      },
      {
        text: 'Select C acceleration with E first for USD 500. E now uses the stand from 4 to 6 and D from 6 to 9. Propose one day less on C for USD 500 and add the stand reservation E before D. The schedule owner records the old constrained forecast of day 13 and the revised forecast of day 12 against the unchanged day-12 target. Request the project lead’s approval and retain both test records, original pass criteria and joint review signoff.',
      },
    ],
  },
  readings: [
    {
      title: 'Hendrickson · Fundamental scheduling procedures',
      url: 'https://www.cmu.edu/cee/projects/PMbook/10_Fundamental_Scheduling_Procedures.html',
      lookFor:
        'Work through the forward and backward passes in sections 10.2 through 10.4 and distinguish float from activity duration.',
    },
    {
      title: 'US GAO · Schedule Assessment Guide',
      url: 'https://www.gao.gov/assets/gao-16-89g.pdf',
      lookFor:
        'Compare the checks on resource assignment, critical path, float and maintenance of an approved schedule baseline.',
    },
    {
      title: 'NASA · Technical planning',
      url: 'https://www.nasa.gov/reference/6-1-technical-planning/',
      lookFor:
        'Identify the links between technical planning, evidence, resources, responsibilities and reviews.',
    },
  ],
} satisfies Week
