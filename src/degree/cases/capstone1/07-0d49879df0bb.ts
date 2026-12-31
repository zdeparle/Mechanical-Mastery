import {discrete} from '../../discrete'
import type {StudyCase} from '../types'
import {text as t,numerical as num,decide} from '../../instruction'

export default {
  title:'How many specimens can the gallery promise?',
  weeks:['01','03','04','07'],
  setup:'Draw the journey of one specimen and the timeline of three consecutive specimens. Which interval determines the first result and which determines the spacing afterward?',
  main:{
    brief:'A fictional mineral gallery wants 30 correctly associated specimen images within 540 seconds. All specimens are ready at time zero. Every imaging attempt requires three ordered stages. A clerk loads and identifies a tray in 9 s, a station images it in 16 s, and a second clerk checks and clears it in 8 s. Each of the three resources serves one attempt at a time and different resources can operate concurrently. Assume exact durations, instantaneous handoffs, adequate trays and waiting space, and no initial work in progress. For a guaranteed batch assume two unsuccessful attempts among the first ten outputs, each requiring a full repeat. All later attempts succeed. Each failure is known at the end of checking and a repeat may be queued behind the original jobs.',
    tasks:[
      num('With no avoidable idle time, when does the first completed check occur? Measure from the start of loading.','First output','s',33,.001,'Follow one tray through the stages before any overlap can deliver an output.',[
        t('The first tray needs 9 + 16 + 8 = 33 s.')],
        'The imaging interval alone cannot describe the initial delay.',[[16,'This is a possible spacing after the line fills.']]),
      num('Find the earliest completion time of the required accepted batch with the stated two repeats.','Batch completion','s',529,.001,'Count every attempt, then separate the first completion from subsequent output intervals.',[
        t('A total of 32 attempts is needed. The full line releases another output every 16 s once filled.'),
        t('The final output occurs at 33 + 31 × 16 = 529 s. Both repeat requests are known well before they are needed.')],
        'The last check takes 8 s after the last image.',[[512,'This omits initial loading and the last check.'],[497,'This finishes 30 attempts. The two repeated attempts still need time.']]),
      discrete(num('If any repeats are known early enough to avoid starving the scanner, what is the greatest number of failed attempts the batch can absorb within 540 s and still deliver 30 acceptances?','Failures allowed','',2,0,'Convert the deadline into an integer number of full attempts, including startup and final check.',[
        t('The station has at most 540 − 9 − 8 = 523 s of available imaging. It can finish 32 complete 16 s cycles.'),
        t('After reserving 30 successful outcomes, that leaves two failed attempts.')],
        'A thirty-third attempt would finish at 545 s.'),{count:['failure','failures','failed attempt','failed attempts','unsuccessful attempt','unsuccessful attempts']}),
      decide('Which operating evidence would most directly challenge the promised 529 s schedule under realistic conditions?',[
        ['The old tray model weighs slightly more.','Weight matters only through its effect on time or validity in this service model.'],['Rejections arrive only after the batch ends.','The original model relies on repeat requests arriving while the queue still has work.'],['The customer requests a copy of the timing diagram.','That changes no stated operating condition.']],1,'Ask which event makes replacement work available.',[
          t('If the repeat list does not appear until the initial line is empty, a second fill and drain delay can enter the service clock.')],
        'A measured processing rate says little about delayed information.')
    ],
    defend:'Show that your schedule is attainable and that no earlier completion can occur under the model. Distinguish a promise of 30 accepted images from a promise of 30 attempts.',
    review:[
      t('The imaging station cannot begin before 9 s, needs 32 × 16 s of work and must leave time for the final 8 s check. This establishes a lower bound of 529 s.'),
      t('Start loads every 16 s beginning at zero. The two clerks each have adequate time between consecutive assignments. The tenth check completes at 177 s, well before the thirty-first load begins.'),
      t('This feasible schedule reaches the lower bound. Link every replacement to the original job and count a successful association once. Record the attempt history and the identities accepted before the deadline.')
    ]},
  transfer:{
    brief:'The gallery can now assign only one clerk to perform both loading and checking. The automatic imager still works without that clerk. Keep the 32 required attempts and the same deadline. First retain the original durations. Then consider an alternative identity reader that reduces each check to 7 s without removing a required step.',
    tasks:[
      num('With the original 8 s checks, what lower bound on elapsed time follows from clerk workload alone?','Clerk workload','s',544,.001,'Every full attempt consumes both kinds of clerk time.',[
        t('The shared clerk must deliver 32 × (9 + 8) = 544 s of labor.')],
        'This bound already exceeds the window, before considering any forced idle time.',[[512,'This is imager occupancy. The shared clerk has a different workload.']]),
      num('With the revised 7 s check, find the earliest attainable completion time for the same batch.','Revised completion','s',528,.001,'Try loading every 16 s. Check whether each finished image can be cleared in the gap between later loads.',[
        t('The machine lower bound is 9 + 32 × 16 + 7 = 528 s. A finished image becomes ready 9 s after the start of each load slot beginning with the second slot.'),
        t('Load 1 occupies 0–9 s. Load 2 occupies 16–25 s and check 1 occupies 25–32 s. Continue this pattern and include the final check after imaging finishes.')],
        'After the second load, the clerk can alternate service without overlap.'),
      decide('What can a preliminary review conclude about the original one-clerk proposal?',[
        ['It fits because the scanner needs fewer than 540 s.','The clerk alone exceeds 540 s of work.'],['It fails only if the clerk cannot begin early.','The stated clock includes all loading. Moving it outside would change the promise.'],['No, because a buffer cannot add clerk time.','Waiting space cannot reduce the required labor.']],2,'Use a necessary condition independent of detailed ordering.',[
          t('No schedule can fit 544 s of nonoverlapping clerk work into a 540 s window.')],
        'Validate the revised check time before relying on the alternative.')
    ],
    defend:'Specify a challenge to the new reader that tests both the seven-second claim and the correctness of the association.',
    review:[
      t('Prepare unseen matched trays with similar labels and an independent identity manifest. Time from presentation to recorded outcome, retaining retries and wrong associations.'),
      t('Replay a complete batch with one simulated clerk. Record every conflict, confirmation timestamp and waiting interval. Faster verification that admits the wrong specimen cannot satisfy the original service requirement.')
    ]},
  rubric:['Did I give both a scheduling lower bound and a schedule achieving it?','Did I include the timing of rejection feedback and count only distinct successful jobs?','Did I test the revised clerk schedule for overlapping work as well as total demand?']
} satisfies StudyCase
