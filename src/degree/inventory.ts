import {bookTotals} from './books/totals'
import {reviews} from './reviews'
import {fieldNotes} from './field'
import {termReviews} from './termReview'
import {pairedProblems} from './connections/pairs'
import {derivations} from './derivations'
import {tutorials} from './tutorials'
import {recallSets} from './returns'
import {writing} from './assignments'
import {readiness} from './readiness'
import {weeks} from './editions'
import {investigations} from './investigations'
import {extended} from './extended'
import {papers} from './papers'
import {courses,weeksInTerm} from './catalog'

/** Count only published weekly lessons and current forms. Archived papers
 * remain readable by owners of past submissions without inflating coverage. */
export function courseInventory(){
  const current=papers.filter(r=>r.current)
  const open=courses.map(c=>weeks.filter(w=>w.course===c.id).length)
  return {
    ...bookTotals,plannedSubjects:courses.length,openSubjects:open.filter(Boolean).length,fullSequences:open.filter(n=>n===weeksInTerm).length,
    weeklyUnits:weeks.length,courseProblems:weeks.reduce((n,row)=>n+row.problems.length,0),
    fieldNotes:fieldNotes.length,fieldRows:fieldNotes.reduce((n,r)=>n+r.size,0),
    observedNotes:fieldNotes.filter(r=>r.origin==='observed').length,simulationNotes:fieldNotes.filter(r=>r.origin==='simulation').length,
    paperNotes:fieldNotes.filter(r=>r.origin==='paper').length,
    termReviews:termReviews.length,termDesignQuestions:termReviews.reduce((n,r)=>n+r.first+r.revision,0),
    courseConnections:pairedProblems.length,pairedQuestions:pairedProblems.length*2,
    formulaProblems:derivations.length,formulaSubjects:new Set(derivations.map(r=>r.course)).size,
    studySheets:reviews.length,studyPrompts:reviews.reduce((n,r)=>n+r.size,0),
    guidedSubjects:tutorials.length,guidedExamples:tutorials.reduce((n,r)=>n+r.items.length,0),
    exampleDecisions:tutorials.reduce((n,r)=>n+r.items.length*2,0),
    paperChecks:weeks.filter(row=>row.onPaper).length,
    courseExamples:weeks.reduce((n,row)=>n+row.examples,0),
    subjectsWithChecks:readiness.length,entrySkills:readiness.reduce((n,r)=>n+r.skills.length,0),
    entryQuestions:readiness.reduce((n,r)=>n+2*r.skills.length,0),
    subjectsWithGuides:writing.length,assignmentGuides:writing.reduce((n,r)=>n+r.items.length,0),
    evidencePoints:writing.reduce((n,r)=>n+r.items.reduce((k,t)=>k+t.size,0),0),
    reviewSubjects:recallSets.length,reviewWeeks:recallSets.reduce((n,r)=>n+r.items.length,0),
    reviewQuestions:recallSets.reduce((n,r)=>n+2*r.items.length,0),
    stagedInvestigations:investigations.filter(r=>r.trials>0).length,
    comparisonTrials:investigations.reduce((n,r)=>n+r.trials,0),reservedReadings:investigations.reduce((n,r)=>n+r.reserved,0),
    courseInvestigations:investigations.length,investigationSubjects:new Set(investigations.map(r=>r.course)).size,
    investigationTasks:investigations.reduce((n,r)=>n+r.tasks,0),investigationRows:investigations.reduce((n,r)=>n+r.rows,0),
    extendedCases:extended.length,caseSubjects:new Set(extended.map(r=>r.course)).size,
    caseTasks:extended.reduce((n,r)=>n+r.main+r.transfer,0),
    courseMidterms:current.filter(r=>r.id.startsWith('mid-')).length,
    courseFinals:current.filter(r=>r.id.startsWith('final-')).length,
    illustratedPapers:current.filter(p=>p.drawings).length,
    examDrawings:current.reduce((n,p)=>n+(p.drawings?.slots.length??0),0),
    courseExamQuestions:current.reduce((n,r)=>n+r.length,0)
  }
}
