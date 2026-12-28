import katex from 'katex'
import {chapterFor} from '../src/course/catalog'
import type {LessonRecord} from '../src/course/book'
import {ReadingArticle} from '../src/views/ReadingArticle'

/** The same accessible text path serves /lesson/:id and /lesson/:id/text
 * before the app starts and when scripting is unavailable. No private state. */
export function Written({l}:{l:LessonRecord}){
  const math=katex.renderToString(l.rig.formula,{trust:false,throwOnError:true,strict:'error',output:'mathml',displayMode:true})
  return <div className="flow guide reading">
    <header className="stack-tight">
      <p className="mono">{l.id.replace('-','.')} · {chapterFor(l.id).machine}</p>
      <h1>{l.rig.title}</h1>
      <p className="lead">{l.objective}</p>
    </header>
    <ReadingArticle lesson={l} equation={<div className="scroll" role="group" tabIndex={0} aria-label="Equation" dangerouslySetInnerHTML={{__html:math}}/>}/>
    <a href={'/watch/'+l.id}>Follow the scenes</a>
  </div>
}
