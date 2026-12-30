import {books,pages} from '../books/editions'
import type {Reference} from './schema'

/** Use the assigned passage for this week, even if it is a different
 * source from the book chosen for the course's chapter headings. */
export function SheetCitation({entry}:{entry:Reference['passage']}){
  const [title,,edition]=books[entry.book]
  return <><cite>{title}</cite> · {edition} edition · Section {entry.section} · {pages(entry)}</>
}
