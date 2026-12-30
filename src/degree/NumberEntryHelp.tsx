import {proposedEntries,type NumberField} from './numericRewrite'

type Props={field:NumberField,text:string,inputId:string,choose:(entry:string)=>void}

export function NumberEntryHelp({field,text,inputId,choose}:Props){
  const options=proposedEntries(field,text)
  if(!options.length)return null
  return <div className="entry-notation stack-tight" role="group" aria-label="Number format">
    <small>{options.length>1?'Which value did you mean?':options[0].why==='rounded fraction'?
      'This fraction repeats. The decimal below is rounded to 15 significant digits.':
      'You can rewrite the entry in decimal notation.'} Choosing a value only edits the field.</small>
    <div className="actions">
      {options.map(({entry,why})=><button type="button" className="secondary" key={entry} onClick={()=>{
        choose(entry)
        document.getElementById(inputId)?.focus()
      }}>Use {entry}{why==='rounded fraction'&&' (rounded)'}</button>)}
    </div>
  </div>
}
