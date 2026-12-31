/**
 * Working drawing for the split illustration. Both cameras look square
 * at the side of the machine. Coordinates are on the 1160 × 726 sheet
 * with +x to the rear, +y towards the floor. Curves are original paths.
 */
import type { XY } from './rail-engrave'

export const crop={x:307,y:57,width:853,height:450}
export const front:XY=[451,354],rear:XY=[965,354]
export const tyre=123,rim=94,floorY=477
export const axle:XY=[804,339],forkTop:XY=[552,133]
export const shockTop:XY=[916,237],shockFoot:XY=[961,340]
export const pipeStart:XY=[630,268],pipeEnd:XY=[845,396],silencerTip:XY=[1007,361]
export const forkLength=Math.hypot(forkTop[0]-front[0],forkTop[1]-front[1])

export const tankPath='M581 193 C581 162 611 146 664 146 C704 146 743 151 766 166 C781 176 786 192 787 215 Q788 225 778 225 C743 222 674 223 614 223 C591 223 581 214 581 193 Z'
export const seatPath='M786 206 Q786 197 800 197 C857 196 908 195 925 181 Q938 164 956 164 C991 164 1019 166 1037 203 L1036 205 C989 220 919 228 794 228 Q786 227 786 206 Z'
export const coverPath='M788 252 Q786 237 802 237 L865 237 Q886 236 878 252 L858 286 Q850 301 832 301 L811 301 Q803 301 799 290 Z'
export const headlampPath='M491 117 C512 117 540 130 543 149 Q544 157 537 165 C524 180 508 186 491 187 L485 184 L485 122 Z'
export const barrelPath='M628 252 L719 252 L713 277 L702 307 L699 330 L656 330 L650 303 L635 281 Z'
export const casePath='M646 320 Q653 313 678 313 C697 312 731 302 754 310 Q790 318 785 352 Q782 371 759 379 C736 385 724 391 701 396 L662 396 Q642 395 633 375 Q627 348 633 331 Q634 323 646 320 Z'
export const crankPath='M649 351 C658 321 711 320 737 316 C757 312 777 321 781 339 Q785 365 758 373 Q735 380 712 386 Q672 397 655 377 Q644 365 649 351 Z'
export const headerPath='M630 268 C608 274 594 289 598 312 C601 336 610 370 621 385 C633 403 646 409 669 409 L779 409 C799 409 817 402 845 396'
export const cradle='M569 189 L603 284 Q614 329 629 369 Q640 399 677 399 L779 399 Q794 398 804 383 L907 229'
export const backbone='M569 199 L602 226 C670 228 732 228 783 232 L911 230 L997 219'
export const seatTube='M752 226 Q775 225 785 272 L810 371'
export const diagonal='M904 232 L810 371'
export const arm='M800 347 Q832 343 867 348 L965 354'
export const trailingWire='M549 179 C554 243 526 273 497 296 Q488 309 484 335'
export const leverLoop='M577 127 Q594 127 625 116 C638 112 627 132 593 139 L566 144'
export const lampStay='M1032 213 L1055 212 Q1066 211 1066 220 L1064 232 L1049 229 Z'
