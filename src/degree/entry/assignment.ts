import {findCourse,href} from '../catalog'
import {citations} from '../books/citations'
import {books,pages} from '../books/editions'
import {readingAddress} from '../books/readingLink'

// A refresher can lead to a previous course or to an opening workshop
// lesson. Only a course week carries a textbook assignment. Use its own
// reading even when the two courses have different companion books.
const assigned=new Map(citations.map(row=>[href(row[0],row[1]),row]))
export function assignmentFor(url:string){
  const row=assigned.get(url)
  if(!row)return
  const [course,week,book,section,page,end,viewer]=row
  const [title,,edition]=books[book]
  return {
    week:findCourse(course)!.title+' · Week '+week,
    text:title+' · '+edition+' edition · Section '+section+' · '+pages({page,end}),
    pdf:'PDF '+viewer+(page===end?'':'–'+(viewer+end-page)),
    href:readingAddress(course,week)
  }
}
