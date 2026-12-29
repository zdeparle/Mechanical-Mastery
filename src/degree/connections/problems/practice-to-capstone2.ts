import type {Pair} from '../types'

export default {
  from:'practice', before:'12', to:'capstone2', after:'11',
  title:'A marimba striker brushes the next bar',
  setup:'A tabletop automatic marimba occasionally touches an adjacent bar during a loud note. The team proposes shortening the striker overhang. The review requires a replay of the old behavior, a controlled revision and checks of both clearance and note level. The two checks can run simultaneously on the rebuilt striker. Use elapsed hours, separate staff for parallel tasks and zero handoff delays.',
  compare:'What evidence would be lost if rebuilding began before the original behavior was recorded?',
  reason:'Without a replay of the original striker at the specified settings, the team loses its baseline. The schedule has to preserve that comparison and leave time to retest both clearance and note level.',
  recall:{
    kind:'number',
    prompt:'At time zero the team starts a 3 h replay and, independently, a 7 h microphone calibration. Rebuilding starts after replay. A 2 h sound test needs the rebuild and calibration. A separate 3 h clearance test needs only the rebuild. Both tests must finish before a 1 h review. What is the longest rebuild duration that allows the review to finish by hour 13?',
    label:'Maximum rebuild duration', unit:'h', value:6, abs:0, discrete:'seconds',
    slips:[
      {value:7, feedback:'This fits a two-hour sound test and the review but leaves too little time for the longer clearance test.'},
      {value:2, feedback:'This requires the rebuild to wait for calibration. Only the sound test needs the calibrated microphone.'},
    ],
    hint:'Work backward from hour 13 through the review and both tests. Which one requires the earlier rebuild completion?',
    solution:[
      {text:'Both tests must finish by hour 12. Clearance needs the rebuild by hour 9 and sound by hour 10. Calibration is complete at hour 7.', math:'t_{\\mathrm{rebuilt}}\\le\\min(12-3,12-2)=9\\ \\mathrm h'},
      {text:'The replay releases the striker at hour 3. Rebuilding can occupy the full gap.', math:'d_{\\mathrm{rebuild}}\\le9-3=6\\ \\mathrm h'},
    ],
    check:'A six-hour rebuild puts the sound result at hour 11 and clearance at hour 12. Review ends exactly at hour 13. Any additional rebuild time delays clearance and misses the deadline.',
  },
  apply:{
    kind:'choice',
    prompt:'In a later revision, the team predicts that shortening the overhang improves clearance at the same drive setting, with note level still in tolerance. A short bench window opens before the revised striker is fitted. Which use of the window and follow-up test best supports a controlled comparison?',
    options:[
      {text:'Replay the original at the specified settings, then test both responses after changing only the overhang.', feedback:'The old result anchors the comparison. Holding the command fixed tests the prediction and checking note level covers a related effect.'},
      {text:'Replay the original at the specified settings, then check clearance with a lower command and note level at full command.', feedback:'The new clearance result now mixes a geometry change with a drive change. The original full-command interference could persist.'},
      {text:'Record the original note level, then test only clearance and carry forward the old level at unchanged drive settings.', feedback:'Changing the overhang can change impact speed and note level even with the same command.'},
      {text:'Set the new overhang from the original replay, then retune it on the acceptance trials until both responses pass.', feedback:'Using the acceptance trials to select the geometry consumes their independence. Freeze the geometry first and reserve fresh trials.'},
    ],
    correct:0,
    hint:'Identify the old condition that must be recorded before disassembly and the second response that the new geometry could change.',
    solution:[
      {text:'Preserve the old command, striker dimensions, clearances and note levels under the same defined conditions. Record the predicted direction of the change before fitting the revision.'},
      {text:'Change only the overhang, then repeat both checks on fresh trials at the specified settings. Keep the old records tied to their original configuration.'},
    ],
    check:'A quiet strike that clears the neighboring bar would still miss the functional requirement if its note level fell outside the allowed range.',
  },
} satisfies Pair
