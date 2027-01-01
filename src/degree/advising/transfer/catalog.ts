import {entryLink} from '../../entry/record'
import {readingId} from '../../reading-id'
import type {Method} from './types'

/** This is an explicit alignment to an issued question, not a match on
 * chapter, title or score. Append a new edition if an application changes.
 * A saved response must always be readable with the exercise it answered. */
export const methods:Method[]=[
  {
    course:'calc2',week:'01',title:'Rates in a changing product',
    sources:['entry-34bc8adc445e'],
    editions:['76220533e8b5','a6bbb3ac7e65','a796cf95b706','eb1456cf1645'],
    repair:{title:'Track both contributions to the slope',path:entryLink('calc2',0),
      why:'Separate the factors. For each, write its value and its rate before combining the terms.'},
    read:()=>import('./products').then(m=>m.default)
  },
  {
    course:'physics1',week:'02',title:'What limits a launch?',
    sources:['coursework:physics1:02:q4-848299294d07'],
    editions:['206299e1d0a9','091217016e51','3da81b3a9a16','395418b67a5a'],
    repair:{title:'Find the event before the range',path:'/courses/physics1/02#'+readingId('physics1','02',1),
      why:'Sketch the starting point and every allowed target. Distinguish a height requirement from one at a fixed time or position.'},
    read:()=>import('./launch').then(m=>m.default)
  },
  {
    course:'physics2',week:'07',title:'Ion paths through two fields',
    sources:['formula-04e6b67aba6b'],
    editions:['7c7106ffe2af','110ce72ee1e8','04ba4091f959','7d65ade593c8'],
    repair:{title:'Which beam lands lower?',path:'/courses/physics2/07#derive',
      why:'Choose the speed in the selector. In the next region, find the center of the circle before marking the detector crossing.'},
    read:()=>import('./beams').then(m=>m.default)
  },
  {
    course:'physics2',week:'08',title:'Magnetic fields of circular arcs',
    sources:['exam-final-a-d2ff423abee13720-1'],
    editions:['396f44e8e440','4fbd6205de82','8d3a9c0d2a14','1a155f8f501b'],
    repair:{title:'Add the field of each current element',path:'/courses/physics2/08#'+readingId('physics2','08',0),
      why:'Mark the current direction on each arc. Check the cross product separately on the radial sections.'},
    read:()=>import('./arcs').then(m=>m.default)
  }
]
