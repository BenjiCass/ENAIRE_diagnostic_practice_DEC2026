// ENAIRE practice content. One object per week. Options: correct answer FIRST (the engine shuffles).
// "opens": the date a set unlocks (YYYY-MM-DD). Add ?test to the link to see every set.
// Typed items: "accept" lists answers that count as correct (matched as a phrase, case and contractions tolerant).
window.WEEKS = [
{
  week: 1,
  title: "Week 1",
  dates: "14 to 18 December",
  focus: "To + -ing, modal perfects, verbs of looking and moving",
  sets: [
  {
    id: "w1s1", opens: "2026-12-14", day: "Monday", title: "To + -ing", minutes: 10,
    goal: "By the end, you can choose between \"to + verb\" and \"to + -ing\" without hesitating.",
    rule: `
      <p><strong>The idea:</strong> sometimes <em>to</em> is a preposition, not part of the infinitive. After a preposition, the verb takes <strong>-ing</strong>.</p>
      <div class="ex">I'm looking forward to <strong>seeing</strong> you. &nbsp;(not <s>to see</s>)</div>
      <p><strong>The common ones:</strong> look forward to, be used to, get used to, object to, be committed to, when it comes to, the key to.</p>
      <p><strong>Quick test:</strong> can a noun go after <em>to</em>? "I look forward to <em>the weekend</em>." Yes, so use -ing.</p>
      <p><strong>Careful:</strong> <em>used to + verb</em> is a past habit ("I used to live in Sofia"). <em>Be used to + -ing</em> means it feels normal ("I'm used to living in Madrid").</p>
      <p class="es"><strong>Spanish trap:</strong> Spanish uses the infinitive after prepositions: "tengo ganas de <em>ver</em>" (I'm looking forward to seeing). That's why "to see" sounds right. In English, it's -ing.</p>`,
    sections: [
      { name: "Write it", note: "Type the verb in the correct form.", items: [
        { id: "w1s1t1", area: "To + -ing", type: "typed", stem: "I'm really looking forward to ___ (start) the course.", accept: ["starting"], reason: "After \"look forward to\", to is a preposition, so the verb takes -ing." },
        { id: "w1s1t2", area: "To + -ing", type: "typed", stem: "She isn't used to ___ (work) night shifts yet.", accept: ["working"], reason: "\"Be used to\" means it feels normal. To is a preposition here, so -ing." },
        { id: "w1s1t3", area: "To + -ing", type: "typed", stem: "When I was a child, I used to ___ (walk) to school.", accept: ["walk"], reason: "\"Used to\" + verb is a past habit. There's no \"be\", so no -ing." },
        { id: "w1s1t4", area: "To + -ing", type: "typed", stem: "He objected to ___ (pay) for the extra hours.", accept: ["paying"], reason: "\"Object to\" + -ing. You could say \"objected to the fee\", so to is a preposition." },
        { id: "w1s1t5", area: "To + -ing", type: "typed", stem: "Rewrite with USED, keeping the meaning: \"Working at night is normal for me now.\"", placeholder: "I'm ...", accept: ["used to working"], reason: "\"I'm used to working at night\" means it's normal for me. Be used to + -ing." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w1s1m1", area: "To + -ing", type: "mc", stem: "The team is committed to ___ delays this winter.", options: ["reducing", "reduce", "be reducing", "reduced"], reason: "\"Committed to\" + -ing: committed to the plan, committed to reducing." },
        { id: "w1s1m2", area: "To + -ing", type: "mc", stem: "I'm getting used to ___ in English all day.", options: ["speaking", "speak", "spoke", "have spoken"], reason: "\"Get used to\" means becoming familiar. To is a preposition, so -ing." },
        { id: "w1s1m3", area: "To + -ing", type: "mc", stem: "We used to ___ in Valencia before we moved.", options: ["live", "living", "lived", "be living"], reason: "A past habit: used to + verb." },
        { id: "w1s1m4", area: "To + -ing", type: "mc", stem: "The key to ___ this exam is regular practice.", options: ["passing", "pass", "passed", "have passed"], reason: "\"The key to\" + noun or -ing: the key to success, the key to passing." },
        { id: "w1s1m5", area: "To + -ing", type: "mc", stem: "They agreed ___ the contract on Monday.", options: ["to sign", "signing", "sign", "signed"], reason: "Careful: \"agree to do\" takes the infinitive. Not every to is a preposition, so learn the common ones: look forward to, be used to, object to, committed to." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w1s1x1", area: "Collocations", type: "mc", stem: "Could you ___ me a favour and check this email?", options: ["do", "make", "give", "take"], reason: "Do someone a favour. Spanish \"hacer un favor\" pushes you towards \"make\", but English uses \"do\"." },
        { id: "w1s1x2", area: "Non-defining relatives", type: "mc", stem: "The documents, ___ were signed yesterday, are on your desk.", options: ["which", "that", "what", "who"], reason: "After a comma, use \"which\" for things. \"That\" never comes after a comma." },
        { id: "w1s1x3", area: "Inversion", type: "mc", stem: "Not until the plane landed ___ how tired she was.", options: ["did she realise", "she realised", "she did realise", "realised she"], reason: "\"Not until...\" at the start triggers inversion: auxiliary + subject." },
        { id: "w1s1x4", area: "-ed and -ing adjectives", type: "mc", stem: "The announcement left everyone ___.", options: ["shocked", "shocking", "shock", "shockingly"], reason: "-ed describes how people feel; -ing describes the thing that causes the feeling." },
        { id: "w1s1x5", area: "To + -ing", type: "mc", stem: "Despite ___ the deadline, the report was excellent.", options: ["missing", "miss", "to miss", "missed"], reason: "\"Despite\" is a preposition, so -ing follows. Same rule as \"look forward to\"." }
      ]}
    ]
  },
  {
    id: "w1s2", opens: "2026-12-16", day: "Wednesday", title: "Modal perfects", minutes: 10,
    goal: "By the end, you can pick the right modal for the past from its meaning: sure, not possible, maybe, criticism or unnecessary.",
    rule: `
      <table class="rt">
        <tr><td><strong>must have done</strong></td><td>I'm sure it happened.</td><td>The ground's wet. It must have rained.</td></tr>
        <tr><td><strong>can't / couldn't have done</strong></td><td>I'm sure it didn't happen.</td><td>He can't have seen me. I wasn't there.</td></tr>
        <tr><td><strong>might / may / could have done</strong></td><td>Maybe it happened.</td><td>She might have missed the bus.</td></tr>
        <tr><td><strong>should / shouldn't have done</strong></td><td>Criticism or regret.</td><td>You should have told me.</td></tr>
        <tr><td><strong>needn't have done</strong></td><td>You did it, but it wasn't necessary.</td><td>You needn't have cooked. We'd eaten.</td></tr>
      </table>
      <p><strong>The big one:</strong> for "sure it didn't happen", use <strong>can't have</strong>, never <s>mustn't have</s>.</p>
      <p class="es"><strong>Spanish trap:</strong> "No debe de haberlo visto" (he mustn't have seen it) tempts you to say "mustn't have". In English: "He <em>can't have</em> seen it."</p>
      <p><strong>Say it:</strong> must've, can't've, should've (/ˈʃʊdəv/). Never write "should of".</p>`,
    sections: [
      { name: "Write it", note: "Type modal + have + past participle.", items: [
        { id: "w1s2t1", area: "Modal perfects", type: "typed", stem: "You bought milk, but you ___ (not need / buy) it. There were two bottles in the fridge.", accept: ["needn't have bought", "need not have bought", "didn't need to buy", "did not need to buy"], reason: "You did it, but it wasn't necessary: needn't have + past participle." },
        { id: "w1s2t2", area: "Modal perfects", type: "typed", stem: "She's not here yet. She ___ (possibly / miss) the bus.", accept: ["might have missed", "may have missed", "could have missed"], reason: "A possibility about the past: might, may or could have + past participle." },
        { id: "w1s2t3", area: "Modal perfects", type: "typed", stem: "He ___ (not possible / see) me; I wasn't there.", accept: ["can't have seen", "cannot have seen", "couldn't have seen", "could not have seen"], reason: "Sure it didn't happen: can't have. Not \"mustn't have\"." },
        { id: "w1s2t4", area: "Modal perfects", type: "typed", stem: "You ___ (tell) me earlier! Now it's too late.", accept: ["should have told", "ought to have told"], reason: "Criticism of a past action: should have + past participle." },
        { id: "w1s2t5", area: "Modal perfects", type: "typed", stem: "The ground is wet. It ___ (rain) in the night.", accept: ["must have rained"], reason: "The evidence makes you sure it happened: must have + past participle." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w1s2m1", area: "Modal perfects", type: "mc", stem: "You ___ come, but thanks for the help.", options: ["needn't have", "mustn't have", "can't have", "shouldn't"], reason: "You came, but it wasn't necessary: needn't have." },
        { id: "w1s2m2", area: "Modal perfects", type: "mc", stem: "He ___ left already; his coat is still here.", options: ["can't have", "mustn't have", "needn't have", "wouldn't"], reason: "Sure it didn't happen: can't have. \"Mustn't have\" isn't used for deduction." },
        { id: "w1s2m3", area: "Modal perfects", type: "mc", stem: "I ___ more for the exam. I really regret it.", options: ["should have studied", "must have studied", "needn't have studied", "can't have studied"], reason: "Regret about the past: should have + past participle." },
        { id: "w1s2m4", area: "Modal perfects", type: "mc", stem: "She ___ the message; she replied in five minutes.", options: ["must have got", "can't have got", "needn't have got", "should have got"], reason: "The evidence makes you sure it happened: must have." },
        { id: "w1s2m5", area: "Modal perfects", type: "mc", stem: "They ___ taken a taxi. Nobody knows.", options: ["might have", "must have", "can't have", "needn't have"], reason: "\"Nobody knows\" means it's only a possibility: might have." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w1s2x1", area: "To + -ing", type: "mc", stem: "After six months, she's used to ___ at 5 am.", options: ["starting", "start", "started", "have started"], reason: "Be used to + -ing." },
        { id: "w1s2x2", area: "Near-synonyms", type: "mc", stem: "The children ___ along the beach, in no hurry at all.", options: ["strolled", "dashed", "raced", "hurried"], reason: "\"Stroll\" means walk slowly for pleasure. \"In no hurry\" rules out the others." },
        { id: "w1s2x3", area: "Mixed conditionals", type: "mc", stem: "If I had accepted that job, I ___ in London now.", options: ["would be living", "would have lived", "will live", "had lived"], reason: "Mixed conditional: a past condition (had accepted) with a present result (now), so would + verb." },
        { id: "w1s2x4", area: "Inversion", type: "mc", stem: "Hardly ___ arrived when the meeting started.", options: ["had we", "we had", "did we", "we did"], reason: "\"Hardly\" at the start: inversion with the past perfect, \"Hardly had we...\"." },
        { id: "w1s2x5", area: "Non-defining relatives", type: "mc", stem: "She has two sisters, both of ___ are doctors.", options: ["whom", "them", "who", "which"], reason: "After \"both of\", \"none of\" or \"all of\" in a relative clause, use \"whom\" for people. \"Them\" would make two sentences." }
      ]}
    ]
  },
  {
    id: "w1s3", opens: "2026-12-17", day: "Thursday", title: "Verbs of looking and moving", minutes: 10,
    goal: "By the end, you can tell neighbouring verbs apart by asking: how long, how carefully, how fast?",
    rule: `
      <p><strong>The exam tests neighbours.</strong> Ask: how long? how carefully? how fast? why?</p>
      <div class="cols">
        <div><strong>Words</strong><ul class="plain">
          <li>glance</li><li>glimpse</li><li>stare</li><li>gaze</li><li>peer</li><li>squint</li><li>scrutinise</li>
          <li>stroll</li><li>wander</li><li>stride</li><li>stagger</li><li>dash</li><li>slump</li><li>fidget</li></ul></div>
        <div><strong>Definitions</strong><ul class="plain">
          <li>look quickly, then away</li><li>see for a moment, often by chance</li><li>look for a long time, without moving your eyes</li><li>look for a long time with admiration or in thought</li><li>look closely because it is hard to see</li><li>look with half-closed eyes (bright light, tiny text)</li><li>examine every detail carefully</li>
          <li>walk slowly for pleasure</li><li>walk with no fixed direction</li><li>walk with long, confident steps</li><li>walk unsteadily, almost falling</li><li>move very quickly, a short distance</li><li>sit or fall heavily because you are tired</li><li>make small nervous movements</li></ul></div>
      </div>
      <p class="es"><strong>Spanish trap:</strong> "mirar" and "andar" cover most of these. English splits them by time, effort and speed.</p>`,
    bank: ["glance", "glimpse", "stare", "gaze", "peer", "squint", "scrutinise", "stroll", "wander", "stride", "stagger", "dash", "slump", "fidget"],
    sections: [
      { name: "Write it", note: "Choose a word from the list and put it in the correct form (for example, past tense).", items: [
        { id: "w1s3t1", area: "Near-synonyms", type: "typed", stem: "She ___ at her watch and kept talking.", accept: ["glanced"], reason: "A quick look, then back to talking: glance." },
        { id: "w1s3t2", area: "Near-synonyms", type: "typed", stem: "He ___ through the fog, trying to see the runway lights.", accept: ["peered"], reason: "Hard to see, so looking closely: peer." },
        { id: "w1s3t3", area: "Near-synonyms", type: "typed", stem: "I only ___ the actor as he got into the car.", accept: ["glimpsed", "caught a glimpse of"], reason: "Saw him for a moment, by chance: glimpse." },
        { id: "w1s3t4", area: "Near-synonyms", type: "typed", stem: "After the long flight, he ___ off the plane, half asleep.", accept: ["staggered"], reason: "Walking unsteadily, almost falling: stagger." },
        { id: "w1s3t5", area: "Near-synonyms", type: "typed", stem: "Bored in the meeting, she ___ with her pen.", accept: ["fidgeted"], reason: "Small nervous or bored movements: fidget (with something)." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w1s3m1", area: "Near-synonyms", type: "mc", stem: "They ___ at the painting for ten minutes without speaking.", options: ["gazed", "glanced", "glimpsed", "peeped"], reason: "A long, thoughtful, admiring look: gaze." },
        { id: "w1s3m2", area: "Near-synonyms", type: "mc", stem: "He ___ confidently into the room and shook everyone's hand.", options: ["strode", "hobbled", "wandered", "slumped"], reason: "Long, confident steps: stride (past: strode)." },
        { id: "w1s3m3", area: "Near-synonyms", type: "mc", stem: "The auditor ___ every receipt for errors.", options: ["scrutinised", "glanced at", "skimmed", "glimpsed"], reason: "Every detail, carefully: scrutinise. \"Skim\" is fast and shallow." },
        { id: "w1s3m4", area: "Near-synonyms", type: "mc", stem: "We ___ around the old town with no plan.", options: ["wandered", "dashed", "strode", "raced"], reason: "No plan, no direction: wander." },
        { id: "w1s3m5", area: "Near-synonyms", type: "mc", stem: "She ___ for the last train and just made it.", options: ["dashed", "strolled", "wandered", "hobbled"], reason: "Fast, a short distance, in a hurry: dash." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w1s3x1", area: "Modal perfects", type: "mc", stem: "You ___ cooked; we'd already eaten.", options: ["needn't have", "mustn't have", "can't have", "wouldn't have"], reason: "You cooked, but it wasn't necessary: needn't have." },
        { id: "w1s3x2", area: "To + -ing", type: "mc", stem: "I object to ___ how to do my job.", options: ["being told", "be told", "tell", "told"], reason: "\"Object to\" + -ing. The passive -ing form is being + past participle." },
        { id: "w1s3x3", area: "-ed and -ing adjectives", type: "mc", stem: "The film was ___; I nearly fell asleep.", options: ["boring", "bored", "bore", "boredom"], reason: "The film causes the feeling, so -ing." },
        { id: "w1s3x4", area: "Linking words", type: "mc", stem: "___ the rain, the match went ahead.", options: ["Despite", "Although", "However", "Even though"], reason: "\"Despite\" + noun. \"Although\" needs a clause (although it rained)." },
        { id: "w1s3x5", area: "Phrasal verbs", type: "mc", stem: "The negotiations ___ after neither side moved.", options: ["broke down", "broke out", "broke in", "broke into"], reason: "Talks that fail \"break down\". Wars and fires \"break out\"." }
      ]}
    ]
  },
  {
    id: "w1mock", opens: "2026-12-18", day: "Friday", title: "Friday mock", minutes: 15, mock: true,
    goal: "Exam conditions: 20 questions, 15 minutes, a wrong answer costs 0.33 points.",
    items: [
      { id: "w1f01", area: "To + -ing", type: "mc", stem: "The new controllers are not yet used to ___ under pressure.", options: ["working", "work", "worked", "be working"], reason: "Be used to + -ing." },
      { id: "w1f02", area: "To + -ing", type: "mc", stem: "We look forward to ___ from you.", options: ["hearing", "hear", "heard", "have heard"], reason: "Look forward to + -ing." },
      { id: "w1f03", area: "Modal perfects", type: "mc", stem: "The plane ___ landed; it's still circling over the airport.", options: ["can't have", "mustn't have", "needn't have", "shouldn't"], reason: "Sure it didn't happen: can't have." },
      { id: "w1f04", area: "Modal perfects", type: "mc", stem: "You ___ printed the tickets; they're on your phone.", options: ["needn't have", "mustn't have", "can't have", "wouldn't have"], reason: "You did it, but it wasn't necessary: needn't have." },
      { id: "w1f05", area: "Near-synonyms", type: "mc", stem: "She ___ at the screen until her eyes hurt.", options: ["stared", "glanced", "glimpsed", "peeped"], reason: "A long, fixed look: stare." },
      { id: "w1f06", area: "Near-synonyms", type: "mc", stem: "He ___ into the sofa, exhausted.", options: ["slumped", "strode", "dashed", "perched"], reason: "Sat down heavily because tired: slump." },
      { id: "w1f07", area: "Mixed conditionals", type: "mc", stem: "If she had trained harder, she ___ in the team now.", options: ["would be", "would have been", "will be", "had been"], reason: "A past condition with a present result (now): would + verb." },
      { id: "w1f08", area: "Unreal past", type: "mc", stem: "I'd rather you ___ me before changing the plan.", options: ["asked", "ask", "would ask", "to ask"], reason: "Would rather + another person + past simple." },
      { id: "w1f09", area: "Non-defining relatives", type: "mc", stem: "The pilot, ___ had 20 years' experience, stayed calm.", options: ["who", "that", "which", "whom"], reason: "After a comma, for a person as the subject: who. Never \"that\" after a comma." },
      { id: "w1f10", area: "-ed and -ing adjectives", type: "mc", stem: "The news was ___.", options: ["alarming", "alarmed", "alarm", "alarmingly"], reason: "The news causes the feeling, so -ing." },
      { id: "w1f11", area: "Inversion", type: "mc", stem: "Seldom ___ such heavy snow in Madrid.", options: ["have we had", "we have had", "we had", "did we had"], reason: "\"Seldom\" at the start triggers inversion." },
      { id: "w1f12", area: "Linking words", type: "mc", stem: "___ the delay, all flights departed.", options: ["Despite", "Although", "Whereas", "However"], reason: "Despite + noun." },
      { id: "w1f13", area: "Phrasal verbs", type: "mc", stem: "The meeting has been ___ until Thursday.", options: ["put off", "put out", "put up", "put across"], reason: "To postpone something is to \"put it off\"." },
      { id: "w1f14", area: "Passives", type: "mc", stem: "The report is believed ___ last week.", options: ["to have been leaked", "to leak", "leaking", "that it leaked"], reason: "A passive report about the past: is believed to have been + past participle." },
      { id: "w1f15", area: "Collocations", type: "mc", stem: "Please ___ attention to the next announcement.", options: ["pay", "put", "make", "do"], reason: "Pay attention. Spanish \"prestar\" or \"poner\" doesn't translate directly." },
      { id: "w1f16", area: "Collocations", type: "mc", stem: "The company ___ a loss last year.", options: ["made", "did", "won", "gained"], reason: "Make a profit, make a loss." },
      { id: "w1f17", area: "Collocations", type: "mc", stem: "He's got a ___ headache, so he's lying down.", options: ["splitting", "breaking", "cutting", "tearing"], reason: "A splitting headache means a very bad one. It's a fixed phrase." },
      { id: "w1f18", area: "Conditionals", type: "mc", stem: "___ you have any questions, please contact the supervisor.", options: ["Should", "Were", "Had", "Did"], reason: "\"Should you...\" is a formal way of saying \"If you...\"." },
      { id: "w1f19", area: "Unreal past", type: "mc", stem: "It's time we ___ home.", options: ["went", "go", "will go", "are going"], reason: "It's time + subject + past simple." },
      { id: "w1f20", area: "Collocations", type: "mc", stem: "The captain ___ the delay on bad weather.", options: ["blamed", "accused", "charged", "faulted"], reason: "Blame something on something. \"Accuse\" works differently: accuse someone of something." }
    ]
  }
  ]
},
{
  week: 2,
  title: "Week 2",
  dates: "21 to 24 December",
  focus: "Mixed conditionals, unreal past, conditionals without if",
  sets: [
  {
    id: "w2s1", opens: "2026-12-21", day: "Monday", title: "Mixed conditionals", minutes: 10,
    goal: "By the end, you can match the time of the result to the time word in the sentence, even when the condition is in a different time.",
    rule: `
      <p><strong>The idea:</strong> the condition and the result can be in different times. Find the time of each half separately.</p>
      <table class="rt">
        <tr><td><strong>Past condition, present result</strong></td><td>If + had done, would + verb</td><td>If I had taken that job, I <strong>would be</strong> in London now.</td></tr>
        <tr><td><strong>Present condition, past result</strong></td><td>If + past simple, would have done</td><td>If I weren't afraid of flying, I <strong>would have gone</strong> to Lisbon with you.</td></tr>
      </table>
      <p><strong>Quick test:</strong> look for the time word in the result. <em>now, today, still, at the moment</em> mean would + verb. <em>yesterday, last year, then</em> mean would have + past participle.</p>
      <p><strong>Your trap:</strong> you write "would have been" for a result that is true now. A past condition doesn't make the result past.</p>
      <p class="es"><strong>Spanish helps here:</strong> "Si hubiera aceptado el trabajo, ahora <em>estaría</em> en Londres." Estaría is would be, not would have been. Trust the Spanish.</p>`,
    sections: [
      { name: "Write it", note: "Type the verb in the correct form.", items: [
        { id: "w2s1t1", area: "Mixed conditionals", type: "typed", stem: "If I had saved more last year, I ___ (be) on holiday now.", accept: ["would be", "I'd be"], reason: "Past condition, but the result is now: would + verb." },
        { id: "w2s1t2", area: "Mixed conditionals", type: "typed", stem: "If she weren't so busy, she ___ (come) to the party last night.", accept: ["would have come", "she'd have come"], reason: "She is busy in general (present), and the result was last night (past): would have + past participle." },
        { id: "w2s1t3", area: "Mixed conditionals", type: "typed", stem: "If they had booked earlier, they ___ (not / sit) at the back of the plane right now.", accept: ["wouldn't be sitting", "would not be sitting"], reason: "\"Right now\" means a present result in progress: wouldn't be + -ing." },
        { id: "w2s1t4", area: "Mixed conditionals", type: "typed", stem: "If I ___ (speak) better French, I would have applied for the Paris job.", accept: ["spoke", "could speak"], reason: "My French is weak in general, so the condition is present: if + past simple." },
        { id: "w2s1t5", area: "Mixed conditionals", type: "typed", stem: "Rewrite, keeping the meaning: \"I didn't learn to drive, so I can't rent a car now.\"", placeholder: "If I had learnt to drive, I ...", accept: ["could rent a car", "would be able to rent a car", "could rent one", "would be able to rent one"], reason: "Past condition, present result: could or would be able to + verb." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w2s1m1", area: "Mixed conditionals", type: "mc", stem: "If he had checked the forecast, he ___ stuck at the airport now.", options: ["wouldn't be", "wouldn't have been", "won't be", "hadn't been"], reason: "\"Now\" makes the result present: wouldn't + verb." },
        { id: "w2s1m2", area: "Mixed conditionals", type: "mc", stem: "She's a vegetarian. If she ___, she would have tried the jamón at dinner last night.", options: ["weren't", "wouldn't be", "won't be", "isn't"], reason: "Being vegetarian is a present fact, so the condition is past simple: if she weren't." },
        { id: "w2s1m3", area: "Mixed conditionals", type: "mc", stem: "If he hadn't moved to Spain in 2015, he ___ Spanish so well today.", options: ["wouldn't speak", "wouldn't have spoken", "won't speak", "didn't speak"], reason: "\"Today\" makes the result present: wouldn't + verb." },
        { id: "w2s1m4", area: "Mixed conditionals", type: "mc", stem: "If the airline were more reliable, we ___ it for last week's trip.", options: ["would have used", "would use", "will use", "had used"], reason: "The airline is unreliable in general (present), and the trip was last week (past): would have + past participle." },
        { id: "w2s1m5", area: "Mixed conditionals", type: "mc", stem: "I didn't study for the exam. If I had, I ___ a better job now.", options: ["would have", "would have had", "will have", "had had"], reason: "\"Now\" makes the result present. Here \"have\" is the main verb (possess): would + have." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w2s1x1", area: "To + -ing", type: "mc", stem: "Many British drivers find it hard to get used to ___ on the right.", options: ["driving", "drive", "drove", "have driven"], reason: "Get used to + -ing. To is a preposition here." },
        { id: "w2s1x2", area: "Collocations", type: "mc", stem: "I'll ___ my best, but I can't promise anything.", options: ["do", "make", "take", "put"], reason: "Do your best. Like \"do someone a favour\", English uses do where Spanish uses hacer." },
        { id: "w2s1x3", area: "Modal perfects", type: "mc", stem: "Your keys ___ fallen out of your bag; it's been zipped all day.", options: ["can't have", "mustn't have", "needn't have", "shouldn't have"], reason: "Sure it didn't happen: can't have. Not mustn't have." },
        { id: "w2s1x4", area: "Passives", type: "mc", stem: "She had her bag ___ at the airport.", options: ["stolen", "steal", "stealing", "to steal"], reason: "Have + object + past participle for something that happens to you." },
        { id: "w2s1x5", area: "-ed and -ing adjectives", type: "mc", stem: "It was an ___ day; I didn't sit down once.", options: ["exhausting", "exhausted", "exhaust", "exhaustion"], reason: "The day causes the feeling, so -ing. You feel exhausted." }
      ]}
    ]
  },
  {
    id: "w2s2", opens: "2026-12-22", day: "Tuesday", title: "Unreal past", minutes: 10,
    goal: "By the end, you can use a past form for things that aren't real now, and say what you wish, prefer or think is overdue.",
    rule: `
      <p><strong>The idea:</strong> after these phrases, a past form means "not real", not "in the past". Go one step back in time.</p>
      <table class="rt">
        <tr><td><strong>wish / if only + past simple</strong></td><td>A wish about now</td><td>I wish I <strong>lived</strong> closer to the airport.</td></tr>
        <tr><td><strong>wish / if only + past perfect</strong></td><td>A regret about the past</td><td>If only I <strong>had revised</strong> more.</td></tr>
        <tr><td><strong>wish + someone + would</strong></td><td>Annoyance at someone else's behaviour</td><td>I wish you <strong>would stop</strong> interrupting.</td></tr>
        <tr><td><strong>would rather + someone + past</strong></td><td>What you want another person to do</td><td>I'd rather you <strong>didn't tell</strong> anyone.</td></tr>
        <tr><td><strong>would rather + verb</strong></td><td>What you want to do yourself</td><td>I'd rather <strong>stay</strong> in tonight.</td></tr>
        <tr><td><strong>it's (high / about) time + past</strong></td><td>It should happen now; it's late</td><td>It's time we <strong>left</strong>.</td></tr>
        <tr><td><strong>as if / as though + past</strong></td><td>It looks that way, but it isn't true</td><td>He talks as if he <strong>owned</strong> the place.</td></tr>
      </table>
      <p><strong>Formal touch:</strong> use <em>were</em> for every person: "I wish I were taller", "as if it were easy".</p>
      <p class="es"><strong>Spanish trap:</strong> Spanish often uses the present subjunctive: "Ya es hora de que nos <em>vayamos</em>", "Prefiero que no se lo <em>digas</em>". English needs the past: "It's time we <em>went</em>", "I'd rather you <em>didn't tell</em> her".</p>`,
    sections: [
      { name: "Write it", note: "Type the verb in the correct form.", items: [
        { id: "w2s2t1", area: "Unreal past", type: "typed", stem: "I wish I ___ (live) closer to work. The commute takes forever.", accept: ["lived", "was living", "were living"], reason: "A wish about now: wish + past simple." },
        { id: "w2s2t2", area: "Unreal past", type: "typed", stem: "If only I ___ (not / say) that yesterday. She's still upset.", accept: ["hadn't said", "had not said"], reason: "A regret about the past: if only + past perfect." },
        { id: "w2s2t3", area: "Unreal past", type: "typed", stem: "It's high time you ___ (book) your flight. Prices are going up.", accept: ["booked"], reason: "It's high time + subject + past simple, even though the meaning is now." },
        { id: "w2s2t4", area: "Unreal past", type: "typed", stem: "I'd rather you ___ (not / tell) anyone about this yet.", accept: ["didn't tell", "did not tell"], reason: "Would rather + another person + past simple." },
        { id: "w2s2t5", area: "Unreal past", type: "typed", stem: "Rewrite with WISH, keeping the meaning: \"I'm sorry I didn't go to the meeting.\"", placeholder: "I wish ...", accept: ["had gone", "I'd gone"], reason: "A regret about the past: wish + past perfect. \"I wish I had gone to the meeting.\"" }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w2s2m1", area: "Unreal past", type: "mc", stem: "I'd rather ___ at home tonight; I'm exhausted.", options: ["stay", "stayed", "to stay", "staying"], reason: "Same person in both parts (I want, I stay): would rather + verb, no to." },
        { id: "w2s2m2", area: "Unreal past", type: "mc", stem: "I wish my neighbours ___ that music off! It's 2 am.", options: ["would turn", "will turn", "are turning", "have turned"], reason: "Annoyance at someone else's behaviour: wish + someone + would." },
        { id: "w2s2m3", area: "Unreal past", type: "mc", stem: "He acts as if he ___ the boss, but he only joined last month.", options: ["were", "is being", "will be", "has been"], reason: "It isn't true, so as if + past: were." },
        { id: "w2s2m4", area: "Unreal past", type: "mc", stem: "It's about time the airport ___ more staff.", options: ["hired", "hires", "will hire", "has hired"], reason: "It's about time + subject + past simple." },
        { id: "w2s2m5", area: "Unreal past", type: "mc", stem: "If only I ___ the 7:00 train! Now I'll be late.", options: ["had caught", "caught", "would catch", "have caught"], reason: "A regret about something that already didn't happen: if only + past perfect." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w2s2x1", area: "Mixed conditionals", type: "mc", stem: "If you hadn't woken me up, I ___ still asleep.", options: ["would be", "would have been", "will be", "had been"], reason: "\"Still\" means now, so the result is present: would + verb." },
        { id: "w2s2x2", area: "To + -ing", type: "mc", stem: "When it comes to ___ under pressure, she's the best on the team.", options: ["working", "work", "worked", "be worked"], reason: "\"When it comes to\" + -ing. To is a preposition." },
        { id: "w2s2x3", area: "Collocations", type: "mc", stem: "Can you ___ sure the doors are locked?", options: ["make", "do", "get", "take"], reason: "Make sure. A fixed phrase." },
        { id: "w2s2x4", area: "Near-synonyms", type: "mc", stem: "I ___ at the departures board and ran to gate 12.", options: ["glanced", "gazed", "stared", "scrutinised"], reason: "A quick look before running: glance. The others are long or careful." },
        { id: "w2s2x5", area: "Non-defining relatives", type: "mc", stem: "She thanked the controllers, without ___ the landing would have been impossible.", options: ["whom", "who", "them", "which"], reason: "After a preposition, for people: whom. \"Them\" would make two sentences." }
      ]}
    ]
  },
  {
    id: "w2s3", opens: "2026-12-23", day: "Wednesday", title: "Conditionals without if", minutes: 10,
    goal: "By the end, you can recognise a conditional with no \"if\" and choose the right linking word for the condition.",
    rule: `
      <p><strong>The idea:</strong> the exam hides conditionals. Drop <em>if</em> and put the auxiliary first, or use another linking word.</p>
      <table class="rt">
        <tr><td><strong>Had I known...</strong></td><td>= If I had known</td><td>Had I known, I would have called.</td></tr>
        <tr><td><strong>Were I... / Were it to...</strong></td><td>= If I were / If it happened</td><td>Were I in your position, I'd accept.</td></tr>
        <tr><td><strong>Should you...</strong></td><td>= If you (formal, polite)</td><td>Should you need help, call reception.</td></tr>
        <tr><td><strong>unless</strong></td><td>= if not</td><td>We'll miss it unless we leave now.</td></tr>
        <tr><td><strong>provided / providing / as long as</strong></td><td>= only if</td><td>You can go, provided you're back by six.</td></tr>
        <tr><td><strong>otherwise</strong></td><td>= if not (starts a new clause)</td><td>Hurry; otherwise we'll be late.</td></tr>
        <tr><td><strong>but for + noun</strong></td><td>= if it weren't / hadn't been for</td><td>But for the fog, we'd have landed.</td></tr>
      </table>
      <p><strong>Careful:</strong> never "If had I known". The negative is "Had I not known", never "Hadn't I known".</p>
      <p class="es"><strong>Spanish trap:</strong> "De haberlo sabido" is exactly "Had I known". But "a menos que llueva" is "unless it rains": present simple, no will, and no extra not.</p>`,
    sections: [
      { name: "Write it", note: "Type the missing words.", items: [
        { id: "w2s3t1", area: "Conditionals", type: "typed", stem: "___ (I / know) about the strike, I would have taken the train.", accept: ["had I known"], reason: "Had + subject + past participle replaces \"If I had known\"." },
        { id: "w2s3t2", area: "Conditionals", type: "typed", stem: "___ (you / need) any help, please call reception.", accept: ["should you need"], reason: "Should + subject + verb is a formal \"If you need\"." },
        { id: "w2s3t3", area: "Conditionals", type: "typed", stem: "We'll miss the connection ___ the first flight leaves on time. (one word meaning \"if not\")", accept: ["unless"], reason: "Unless = if not." },
        { id: "w2s3t4", area: "Conditionals", type: "typed", stem: "Rewrite, keeping the meaning: \"If it hadn't been for her advice, I would have failed.\"", placeholder: "But for ...", accept: ["but for her advice"], reason: "But for + noun = if it hadn't been for." },
        { id: "w2s3t5", area: "Conditionals", type: "typed", stem: "Rewrite, keeping the meaning: \"If I were you, I'd accept the offer.\"", placeholder: "Were ...", accept: ["were i you", "were i in your position", "were i in your place", "were i in your shoes"], reason: "Drop if and put were first: \"Were I you, I'd accept the offer.\"" }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w2s3m1", area: "Conditionals", type: "mc", stem: "___ the weather improve, flights will resume this afternoon.", options: ["Should", "Had", "Were", "Unless"], reason: "Should + subject + verb = if. \"Were\" would need \"to improve\"." },
        { id: "w2s3m2", area: "Conditionals", type: "mc", stem: "You can borrow my car ___ you bring it back by Sunday.", options: ["provided", "unless", "otherwise", "in case"], reason: "Provided = only if. It sets the condition." },
        { id: "w2s3m3", area: "Conditionals", type: "mc", stem: "___ not been for the fog, we would have landed on time.", options: ["Had it", "If it", "Were it", "Should it"], reason: "\"Had it not been for\" = If it hadn't been for." },
        { id: "w2s3m4", area: "Conditionals", type: "mc", stem: "Leave now; ___, you'll miss the last metro.", options: ["otherwise", "unless", "provided", "as long as"], reason: "Otherwise starts a new clause and means \"if you don't\"." },
        { id: "w2s3m5", area: "Conditionals", type: "mc", stem: "I won't sign the contract ___ they change clause 4.", options: ["unless", "provided", "otherwise", "as if"], reason: "I won't sign if they don't change it: unless." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w2s3x1", area: "Unreal past", type: "mc", stem: "I'd rather you ___ the meeting to Monday.", options: ["moved", "move", "would move", "to move"], reason: "Would rather + another person + past simple." },
        { id: "w2s3x2", area: "Mixed conditionals", type: "mc", stem: "If she were less shy, she ___ for the promotion last month.", options: ["would have applied", "would apply", "will apply", "had applied"], reason: "Shy in general (present), result last month (past): would have + past participle." },
        { id: "w2s3x3", area: "Near-synonyms", type: "mc", stem: "He ___ into the office, head high, ready for the meeting.", options: ["strode", "staggered", "slumped", "fidgeted"], reason: "Long, confident steps: stride (past: strode)." },
        { id: "w2s3x4", area: "Modal perfects", type: "mc", stem: "You ___ booked a hotel; you could have stayed with us.", options: ["needn't have", "can't have", "mustn't have", "must have"], reason: "You booked, but it wasn't necessary: needn't have." },
        { id: "w2s3x5", area: "-ed and -ing adjectives", type: "mc", stem: "I was ___ to hear the flight had been delayed again.", options: ["annoyed", "annoying", "annoy", "annoyance"], reason: "-ed for how a person feels." }
      ]}
    ]
  },
  {
    id: "w2mock", opens: "2026-12-24", day: "Thursday", title: "Week 2 mock", minutes: 15, mock: true,
    goal: "Exam conditions: 20 questions, 15 minutes, a wrong answer costs 0.33 points.",
    items: [
      { id: "w2f01", area: "Mixed conditionals", type: "mc", stem: "If I hadn't lost my passport, I ___ in Lisbon right now.", options: ["would be", "would have been", "will be", "had been"], reason: "\"Right now\" makes the result present: would + verb." },
      { id: "w2f02", area: "Mixed conditionals", type: "mc", stem: "If he weren't so stubborn, he ___ his mistake at yesterday's meeting.", options: ["would have admitted", "would admit", "will admit", "had admitted"], reason: "Stubborn in general (present), result yesterday (past): would have + past participle." },
      { id: "w2f03", area: "Mixed conditionals", type: "mc", stem: "If they had repaired the radar last month, we ___ these delays now.", options: ["wouldn't have", "wouldn't have had", "won't have", "hadn't had"], reason: "\"Now\" makes the result present. \"Have\" is the main verb here: wouldn't + have." },
      { id: "w2f04", area: "Unreal past", type: "mc", stem: "I'm not very patient. I wish I ___ more patient with difficult clients.", options: ["were", "would be", "am", "will be"], reason: "A wish about now: wish + past. Not \"would\" for yourself." },
      { id: "w2f05", area: "Unreal past", type: "mc", stem: "It's time the government ___ something about rents.", options: ["did", "does", "will do", "has done"], reason: "It's time + subject + past simple." },
      { id: "w2f06", area: "Unreal past", type: "mc", stem: "If only you ___ me earlier; I could have helped.", options: ["had told", "told", "would tell", "have told"], reason: "A regret about the past: if only + past perfect." },
      { id: "w2f07", area: "Conditionals", type: "mc", stem: "___ I known the road was closed, I would have left earlier.", options: ["Had", "If", "Should", "Were"], reason: "Had + subject + past participle = If I had known." },
      { id: "w2f08", area: "Conditionals", type: "mc", stem: "You can take Friday off ___ you finish the report first.", options: ["as long as", "unless", "otherwise", "in case"], reason: "As long as = only if." },
      { id: "w2f09", area: "To + -ing", type: "mc", stem: "I'm really looking forward to ___ my results.", options: ["getting", "get", "got", "have got"], reason: "Look forward to + -ing." },
      { id: "w2f10", area: "To + -ing", type: "mc", stem: "She's committed to ___ her English before February.", options: ["improving", "improve", "improved", "be improved"], reason: "Committed to + -ing." },
      { id: "w2f11", area: "Modal perfects", type: "mc", stem: "She ___ been at the office yesterday; she was on a plane to Lisbon all day.", options: ["can't have", "mustn't have", "needn't have", "shouldn't"], reason: "Sure it didn't happen: can't have." },
      { id: "w2f12", area: "Near-synonyms", type: "mc", stem: "She ___ at the tiny print at the bottom of the contract.", options: ["squinted", "glanced", "gazed", "strode"], reason: "Half-closed eyes to read tiny text: squint." },
      { id: "w2f13", area: "Near-synonyms", type: "mc", stem: "He ___ out of the bar at 3 am, barely able to stand.", options: ["staggered", "strolled", "strode", "dashed"], reason: "Walking unsteadily, almost falling: stagger." },
      { id: "w2f14", area: "Collocations", type: "mc", stem: "Whether we go today or tomorrow doesn't ___ any difference to me.", options: ["make", "do", "give", "take"], reason: "Make a difference. A fixed phrase." },
      { id: "w2f15", area: "Collocations", type: "mc", stem: "The storm ___ serious damage to the terminal roof.", options: ["did", "made", "gave", "took"], reason: "Do damage. Spanish \"hacer daño\" suggests make, but English uses do." },
      { id: "w2f16", area: "Inversion", type: "mc", stem: "Only after the investigation ___ the cause of the failure.", options: ["did they discover", "they discovered", "they did discover", "discovered they"], reason: "\"Only after...\" at the start triggers inversion: auxiliary + subject." },
      { id: "w2f17", area: "Passives", type: "mc", stem: "We're having the kitchen ___ next week.", options: ["repainted", "repaint", "repainting", "to repaint"], reason: "Have + object + past participle when someone does a job for you." },
      { id: "w2f18", area: "Linking words", type: "mc", stem: "___ he had little experience, he got the job.", options: ["Although", "Despite", "However", "In spite of"], reason: "Although + clause. Despite and in spite of need a noun or -ing." },
      { id: "w2f19", area: "Non-defining relatives", type: "mc", stem: "The two candidates, neither of ___ had flown before, were nervous.", options: ["whom", "them", "who", "which"], reason: "After \"neither of\" in a relative clause, use whom for people." },
      { id: "w2f20", area: "-ed and -ing adjectives", type: "mc", stem: "The news of the merger was ___; nobody in the office saw it coming.", options: ["surprising", "surprised", "surprise", "surprisingly"], reason: "The news causes the feeling: -ing." }
    ]
  }
  ]
},
{
  week: 3,
  title: "Week 3",
  dates: "28 December to 3 January",
  focus: "Daily 10 minutes: articles, prepositions, relatives, -ed and -ing adjectives",
  daily: true,
  sets: [
  {
    id: "w3d1", opens: "2026-12-28", day: "Monday 28 December", title: "Articles", minutes: 10,
    goal: "By the end, you can choose a, an, the or no article by asking: one of many, this exact one, or things in general?",
    rule: `
      <table class="rt">
        <tr><td><strong>a / an</strong></td><td>One of many. Jobs. Per.</td><td>She's <strong>an</strong> engineer. Twice <strong>a</strong> week.</td></tr>
        <tr><td><strong>the</strong></td><td>We both know which one. The only one. Superlatives. Second mention.</td><td>Close <strong>the</strong> door. <strong>The</strong> best airport. We saw a film. <strong>The</strong> film was long.</td></tr>
        <tr><td><strong>no article</strong></td><td>Things in general: plural or uncountable nouns.</td><td>Pilots need sleep. Coffee keeps me awake.</td></tr>
      </table>
      <p><strong>Fixed phrases with no article:</strong> go to bed, go to work, at night, by plane, have breakfast. Most countries and cities: Spain, Madrid.</p>
      <p><strong>Countries with the:</strong> plural names or names with Kingdom, States or Republic: the Netherlands, the UK, the United States.</p>
      <p><strong>a or an?</strong> It depends on the sound, not the letter: an hour, an honest man, a university.</p>
      <p class="es"><strong>Spanish trap:</strong> Spanish does the opposite. "La vida es dura" is "Life is hard", with no article for a general idea. "Es piloto" is "He's a pilot", with a for a job.</p>`,
    sections: [
      { name: "Write it", note: "Type a, an or the.", items: [
        { id: "w3d1t1", area: "Articles", type: "typed", stem: "My sister works as ___ air traffic controller in Seville.", accept: ["an"], reason: "A job, so a or an. \"Air\" starts with a vowel sound, so an." },
        { id: "w3d1t2", area: "Articles", type: "typed", stem: "We stayed at a small hotel near Lisbon. ___ hotel had a pool on the roof.", accept: ["the"], reason: "Second mention: you already know which hotel, so the." },
        { id: "w3d1t3", area: "Articles", type: "typed", stem: "Barajas is ___ busiest airport in Spain.", accept: ["the"], reason: "Superlatives take the: the busiest, the best, the most important." },
        { id: "w3d1t4", area: "Articles", type: "typed", stem: "I fly to Sofia about twice ___ year.", accept: ["a"], reason: "A means per here: twice a year, three times a week." },
        { id: "w3d1t5", area: "Articles", type: "typed", stem: "Next summer we're going to ___ Netherlands for a week.", accept: ["the"], reason: "Plural country names take the: the Netherlands, the Philippines." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w3d1m1", area: "Articles", type: "mc", stem: "___ is the most important thing in this job.", options: ["Safety", "The safety", "A safety", "Safeties"], reason: "Safety in general, an uncountable idea: no article. Spanish says \"la seguridad\", English doesn't." },
        { id: "w3d1m2", area: "Articles", type: "mc", stem: "Her father is ___ engineer, and her mother is a teacher.", options: ["an", "a", "the", "one"], reason: "A job takes a or an. \"Engineer\" starts with a vowel sound, so an." },
        { id: "w3d1m3", area: "Articles", type: "mc", stem: "I usually ___ at about eleven.", options: ["go to bed", "go to the bed", "go to a bed", "go the bed"], reason: "Go to bed is a fixed phrase with no article, like go to work and go to school." },
        { id: "w3d1m4", area: "Articles", type: "mc", stem: "Is there ___ chemist near here? I need some paracetamol.", options: ["a", "the", "an", "some"], reason: "Any chemist, one of many: a. \"Is there\" + a singular noun takes a." },
        { id: "w3d1m5", area: "Articles", type: "mc", stem: "___ elderly often find air travel stressful.", options: ["The", "A", "An", "Some"], reason: "The + adjective means a whole group of people: the elderly, the young, the unemployed." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w3d1x1", area: "Modal perfects", type: "mc", stem: "She ___ my email; her reply answers every question in it.", options: ["must have read", "should have read", "can't have read", "needn't have read"], reason: "The evidence makes you sure it happened: must have. \"Should have\" is criticism, not certainty." },
        { id: "w3d1x2", area: "Modal perfects", type: "mc", stem: "I can see your umbrella, but you ___ brought it; the forecast is sunny all week.", options: ["needn't have", "can't have", "mustn't have", "must have"], reason: "You brought it, but it wasn't necessary: needn't have + past participle." },
        { id: "w3d1x3", area: "Collocations", type: "mc", stem: "Everyone ___ mistakes in their first month.", options: ["makes", "does", "takes", "gets"], reason: "Make a mistake. A fixed phrase." },
        { id: "w3d1x4", area: "Collocations", type: "mc", stem: "Have you ___ any research on the company before the interview?", options: ["done", "made", "taken", "given"], reason: "Do research. Work and tasks usually take do: do research, do a course, do overtime." },
        { id: "w3d1x5", area: "Near-synonyms", type: "mc", stem: "The passenger ___ down the aisle, holding on to every seat as the plane shook.", options: ["staggered", "strode", "strolled", "dashed"], reason: "Holding on to the seats means walking unsteadily, almost falling: stagger." }
      ]}
    ]
  },
  {
    id: "w3d2", opens: "2026-12-29", day: "Tuesday 29 December", title: "Prepositions after verbs and adjectives", minutes: 10,
    goal: "By the end, you can use the English preposition after common verbs and adjectives, even when the Spanish one is different.",
    rule: `
      <p><strong>The idea:</strong> learn the preposition as part of the word. Don't translate it from Spanish.</p>
      <table class="rt">
        <tr><td><strong>depend on</strong></td><td>not <s>depend of</s></td><td>depende de</td></tr>
        <tr><td><strong>consist of</strong></td><td>not <s>consist in</s></td><td>consiste en</td></tr>
        <tr><td><strong>married to</strong></td><td>not <s>married with</s></td><td>casada con</td></tr>
        <tr><td><strong>arrive in</strong> a city or country, <strong>arrive at</strong> a place</td><td>not <s>arrive to</s></td><td>llegar a</td></tr>
        <tr><td><strong>insist on</strong>, <strong>rely on</strong></td><td>not <s>insist in</s></td><td>insistir en</td></tr>
        <tr><td><strong>interested in</strong>, <strong>good at</strong>, <strong>responsible for</strong></td><td>not <s>good in</s></td><td>bueno en</td></tr>
        <tr><td><strong>aware of</strong>, <strong>different from</strong>, <strong>apologise for</strong></td><td>not <s>different of</s></td><td>diferente de</td></tr>
        <tr><td><strong>think about</strong>, <strong>succeed in</strong></td><td>not <s>think in</s></td><td>pensar en</td></tr>
      </table>
      <p><strong>Remember Week 1:</strong> after a preposition, the verb takes -ing. "He insisted on <strong>paying</strong>."</p>
      <p class="es"><strong>Spanish trap:</strong> "en" and "de" don't map onto one English word. "Pensar en" is think about, "bueno en" is good at, "depender de" is depend on.</p>`,
    sections: [
      { name: "Write it", note: "Type one preposition.", items: [
        { id: "w3d2t1", area: "Prepositions", type: "typed", stem: "Whether we land on time depends ___ the wind.", accept: ["on"], reason: "Depend on. Spanish \"depender de\" pushes you towards of." },
        { id: "w3d2t2", area: "Prepositions", type: "typed", stem: "She's been married ___ a Portuguese pilot for ten years.", accept: ["to"], reason: "Married to someone. Spanish \"casada con\" pushes you towards with." },
        { id: "w3d2t3", area: "Prepositions", type: "typed", stem: "The test consists ___ twenty multiple-choice questions.", accept: ["of"], reason: "Consist of. Spanish \"consiste en\" pushes you towards in." },
        { id: "w3d2t4", area: "Prepositions", type: "typed", stem: "We arrived ___ Lisbon just after midnight.", accept: ["in"], reason: "Arrive in a city or country. Arrive at a building or place, such as the airport. Never arrive to." },
        { id: "w3d2t5", area: "Prepositions", type: "typed", stem: "He insisted ___ paying for dinner.", accept: ["on"], reason: "Insist on + -ing. Spanish \"insistir en\" pushes you towards in." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w3d2m1", area: "Prepositions", type: "mc", stem: "She was very proud ___ her exam result.", options: ["of", "for", "with", "at"], reason: "Proud of something or someone." },
        { id: "w3d2m2", area: "Prepositions", type: "mc", stem: "I'm not very good ___ remembering names.", options: ["at", "in", "on", "for"], reason: "Good at something. Spanish \"bueno en\" pushes you towards in." },
        { id: "w3d2m3", area: "Prepositions", type: "mc", stem: "Were you aware ___ the new security rules?", options: ["of", "for", "with", "on"], reason: "Aware of something." },
        { id: "w3d2m4", area: "Prepositions", type: "mc", stem: "The airline apologised ___ the delay.", options: ["for", "of", "to", "with"], reason: "Apologise for something, apologise to someone." },
        { id: "w3d2m5", area: "Prepositions", type: "mc", stem: "This version is very different ___ the one we saw yesterday.", options: ["from", "of", "with", "at"], reason: "Different from. Spanish \"diferente de\" pushes you towards of." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w3d2x1", area: "Near-synonyms", type: "mc", stem: "He ___ through the dirty window, trying to see if anyone was inside.", options: ["peered", "glanced", "gazed", "glimpsed"], reason: "Hard to see, so looking closely: peer." },
        { id: "w3d2x2", area: "Near-synonyms", type: "mc", stem: "The boy couldn't sit still and ___ in his seat for the whole flight.", options: ["fidgeted", "staggered", "strode", "dashed"], reason: "Small restless movements while sitting: fidget." },
        { id: "w3d2x3", area: "Mixed conditionals", type: "mc", stem: "If I had taken the earlier flight, I ___ on my sofa right now.", options: ["would be sitting", "would have sat", "will sit", "had sat"], reason: "Past condition, but \"right now\" makes the result present: would be + -ing." },
        { id: "w3d2x4", area: "Mixed conditionals", type: "mc", stem: "If she spoke German, she ___ the Frankfurt job last year.", options: ["would have got", "would get", "will get", "had got"], reason: "She doesn't speak German (present), and the job was last year (past): would have + past participle." },
        { id: "w3d2x5", area: "Articles", type: "mc", stem: "He wants to be ___ pilot when he grows up.", options: ["a", "the", "an", "one"], reason: "A job takes a or an. \"Pilot\" starts with a consonant sound, so a." }
      ]}
    ]
  },
  {
    id: "w3d3", opens: "2026-12-30", day: "Wednesday 30 December", title: "Non-defining relative clauses", minutes: 10, summary: true,
    goal: "By the end, you can add extra information between commas with who, which, whose or where, and never with that.",
    rule: `
      <p><strong>The idea:</strong> a non-defining clause adds extra information between commas. Take it out and the sentence still works.</p>
      <div class="ex">Our manager, <strong>who</strong> joined in 2019, speaks four languages.</div>
      <table class="rt">
        <tr><td><strong>who</strong></td><td>people</td><td>My dentist, who trained in Porto, is excellent.</td></tr>
        <tr><td><strong>which</strong></td><td>things</td><td>The contract, which we signed today, starts in March.</td></tr>
        <tr><td><strong>whose</strong></td><td>possession</td><td>The pilot, whose name I forget, was calm.</td></tr>
        <tr><td><strong>where</strong></td><td>places</td><td>Sintra, where we got married, is lovely.</td></tr>
      </table>
      <p><strong>Three rules:</strong> never use <s>that</s> after a comma. Never leave the pronoun out. Never add a second pronoun: not <s>who she lives</s>.</p>
      <p class="es"><strong>Spanish trap:</strong> "que" covers everything in Spanish. After a comma, English needs who or which, never that.</p>`,
    sections: [
      { name: "Write it", note: "Type one word.", items: [
        { id: "w3d3t1", area: "Non-defining relatives", type: "typed", stem: "Our new manager, ___ joined the company in 2019, speaks four languages.", accept: ["who"], reason: "A person, after a comma: who." },
        { id: "w3d3t2", area: "Non-defining relatives", type: "typed", stem: "The old terminal, ___ opened in the 1970s, is being rebuilt.", accept: ["which"], reason: "A thing, after a comma: which. Never that." },
        { id: "w3d3t3", area: "Non-defining relatives", type: "typed", stem: "The captain, ___ name I can't remember, was very calm.", accept: ["whose"], reason: "Possession (the captain's name): whose." },
        { id: "w3d3t4", area: "Non-defining relatives", type: "typed", stem: "We stayed in Sintra, ___ my parents got married.", accept: ["where"], reason: "A place, and \"got married\" needs no object: where." },
        { id: "w3d3t5", area: "Non-defining relatives", type: "typed", stem: "Join the sentences: \"Ana is our team leader. She has twelve years' experience.\"", placeholder: "Ana, who ...", accept: ["who has twelve", "who has 12", "who's got twelve", "who has got twelve", "who's got 12", "who has got 12", "who is our team leader has twelve", "who's our team leader has twelve", "who is our team leader has 12", "who's our team leader has 12"], reason: "\"Ana, who has twelve years' experience, is our team leader.\" Who replaces she, so don't keep both." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w3d3m1", area: "Non-defining relatives", type: "mc", stem: "The contract, ___ we signed on Monday, starts in March.", options: ["which", "that", "what", "who"], reason: "A thing, after a comma: which." },
        { id: "w3d3m2", area: "Non-defining relatives", type: "mc", stem: "My neighbour, ___ dog barks all night, has just moved out.", options: ["whose", "who", "which", "who's"], reason: "The neighbour's dog: whose. \"Who's\" means who is." },
        { id: "w3d3m3", area: "Non-defining relatives", type: "mc", stem: "I spoke to Marta, ___ told me the meeting was cancelled.", options: ["who", "which", "that", "whom"], reason: "A person as the subject (Marta told me): who. Whom is only for an object." },
        { id: "w3d3m4", area: "Non-defining relatives", type: "mc", stem: "We flew over the Pyrenees, ___ were covered in snow.", options: ["which", "that", "who", "where"], reason: "Things, after a comma: which. \"Where\" would need a subject: where it was snowing." },
        { id: "w3d3m5", area: "Non-defining relatives", type: "mc", stem: "Which sentence is correct?", options: ["My mother, who lives in Varna, is visiting us.", "My mother, that lives in Varna, is visiting us.", "My mother, who she lives in Varna, is visiting us.", "My mother who lives in Varna, is visiting us."], reason: "Who, not that, after a comma; no second pronoun; and the clause needs a comma at both ends." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w3d3x1", area: "Modal perfects", type: "mc", stem: "He ___ at the meeting; he was in Paris all day.", options: ["can't have been", "mustn't have been", "needn't have been", "must have been"], reason: "Sure it didn't happen: can't have. Never mustn't have for deduction." },
        { id: "w3d3x2", area: "Modal perfects", type: "mc", stem: "Her phone is off and she isn't answering. Her battery ___ run out.", options: ["must have", "should have", "needn't have", "can't have"], reason: "The evidence makes you sure: must have. \"Should have\" is for criticism or regret." },
        { id: "w3d3x3", area: "Collocations", type: "mc", stem: "I cooked, so it's your turn to ___ the washing-up.", options: ["do", "make", "give", "take"], reason: "Do the washing-up. Housework usually takes do." },
        { id: "w3d3x4", area: "Collocations", type: "mc", stem: "A run before work always ___ me good.", options: ["does", "makes", "gives", "takes"], reason: "Do someone good. A fixed phrase." },
        { id: "w3d3x5", area: "Prepositions", type: "mc", stem: "She's very interested ___ moving to Lisbon.", options: ["in", "on", "for", "about"], reason: "Interested in + -ing." }
      ]}
    ]
  },
  {
    id: "w3d4", opens: "2026-12-31", day: "Thursday 31 December", title: "-ed and -ing adjectives", minutes: 10,
    goal: "By the end, you can tell how someone feels (-ed) from what causes the feeling (-ing).",
    rule: `
      <table class="rt">
        <tr><td><strong>-ed</strong></td><td>How a person feels</td><td>I'm <strong>bored</strong>. She was <strong>surprised</strong>.</td></tr>
        <tr><td><strong>-ing</strong></td><td>What causes the feeling</td><td>A <strong>boring</strong> meeting. <strong>Surprising</strong> news.</td></tr>
      </table>
      <p><strong>Quick test:</strong> does the noun feel it, or make someone feel it? A person feels it: -ed. A thing or situation causes it: -ing.</p>
      <p><strong>Careful:</strong> people can be -ing too. "He's boring" means he makes other people bored.</p>
      <p><strong>Your trap:</strong> "stunning silence". Silence can't shock anyone. The people are shocked, so it's a <strong>stunned</strong> silence.</p>
      <p><strong>Common pairs:</strong> interested / interesting, exhausted / exhausting, embarrassed / embarrassing, confused / confusing, disappointed / disappointing, overwhelmed / overwhelming.</p>
      <p class="es"><strong>Spanish trap:</strong> Spanish uses one word with two verbs: "estoy aburrido" (I'm bored), "es aburrido" (it's boring). English uses two different words.</p>`,
    sections: [
      { name: "Write it", note: "Type the word in brackets with -ed or -ing.", items: [
        { id: "w3d4t1", area: "-ed and -ing adjectives", type: "typed", stem: "I'm really ___ (interest) in the history of aviation.", accept: ["interested"], reason: "How I feel: -ed." },
        { id: "w3d4t2", area: "-ed and -ing adjectives", type: "typed", stem: "The instructions were so ___ (confuse) that nobody followed them.", accept: ["confusing"], reason: "The instructions cause the feeling: -ing." },
        { id: "w3d4t3", area: "-ed and -ing adjectives", type: "typed", stem: "She was ___ (embarrass) when her phone rang during the exam.", accept: ["embarrassed"], reason: "How she felt: -ed. Spelling: double r, double s." },
        { id: "w3d4t4", area: "-ed and -ing adjectives", type: "typed", stem: "Eight hours of meetings is ___ (exhaust).", accept: ["exhausting"], reason: "The meetings cause the feeling: -ing. You feel exhausted." },
        { id: "w3d4t5", area: "-ed and -ing adjectives", type: "typed", stem: "We were ___ (disappoint) with the results.", accept: ["disappointed"], reason: "How we felt: -ed." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w3d4m1", area: "-ed and -ing adjectives", type: "mc", stem: "When the director resigned, the staff sat in ___ silence.", options: ["stunned", "stunning", "stun", "stunningly"], reason: "The people are shocked, so the silence is stunned. A stunning view is one that amazes you." },
        { id: "w3d4m2", area: "-ed and -ing adjectives", type: "mc", stem: "Flying through a thunderstorm can be ___, even for experienced pilots.", options: ["frightening", "frightened", "fright", "frighten"], reason: "The storm causes the feeling: -ing." },
        { id: "w3d4m3", area: "-ed and -ing adjectives", type: "mc", stem: "I find yoga very ___ after a long shift.", options: ["relaxing", "relaxed", "relax", "relaxation"], reason: "Yoga causes the feeling: -ing. After yoga, you feel relaxed." },
        { id: "w3d4m4", area: "-ed and -ing adjectives", type: "mc", stem: "He felt ___ by the amount of work on his first day.", options: ["overwhelmed", "overwhelming", "overwhelm", "overwhelmingly"], reason: "How he felt: -ed. The amount of work was overwhelming." },
        { id: "w3d4m5", area: "-ed and -ing adjectives", type: "mc", stem: "Which sentence is correct?", options: ["The view from the tower was amazing.", "The view from the tower was amazed.", "We were amazing by the view from the tower.", "The view from the tower made us amazing."], reason: "The view causes the feeling: amazing. The people feel amazed." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w3d4x1", area: "Near-synonyms", type: "mc", stem: "Exhausted after the night shift, she ___ into a chair in the staff room.", options: ["slumped", "strode", "wandered", "dashed"], reason: "Sat down heavily because tired: slump." },
        { id: "w3d4x2", area: "Near-synonyms", type: "mc", stem: "The sun was so bright that she had to ___ to read the sign.", options: ["squint", "stride", "stagger", "gaze"], reason: "Half-closed eyes because of bright light: squint." },
        { id: "w3d4x3", area: "Mixed conditionals", type: "mc", stem: "If he hadn't broken his leg last month, he ___ in the Alps with us right now.", options: ["would be", "would have been", "will be", "had been"], reason: "Past condition, but \"right now\" makes the result present: would + verb." },
        { id: "w3d4x4", area: "Mixed conditionals", type: "mc", stem: "If I weren't so afraid of heights, I ___ the cable car yesterday.", options: ["would have taken", "would take", "will take", "had taken"], reason: "Afraid in general (present), result yesterday (past): would have + past participle." },
        { id: "w3d4x5", area: "Non-defining relatives", type: "mc", stem: "The flight attendant, ___ was very kind, brought me some water.", options: ["who", "which", "that", "whom"], reason: "A person as the subject, after a comma: who." }
      ]}
    ]
  },
  {
    id: "w3d5", opens: "2027-01-01", day: "Friday 1 January", title: "Relatives: of whom, in which, which", minutes: 10,
    goal: "By the end, you can use none of whom, most of which, in which and a final which in one sentence, without \"them\".",
    rule: `
      <table class="rt">
        <tr><td><strong>number or amount + of whom / of which</strong></td><td>some, none, both, most, half, neither</td><td>I invited ten colleagues, most <strong>of whom</strong> came.</td></tr>
        <tr><td><strong>preposition + whom / which</strong></td><td>formal; informal puts the preposition at the end</td><td>The person <strong>to whom</strong> I spoke. (The person I spoke to.)</td></tr>
        <tr><td><strong>, which</strong> for the whole idea</td><td>it refers to everything before the comma</td><td>She passed first time, <strong>which</strong> surprised everyone.</td></tr>
        <tr><td><strong>whose</strong></td><td>for people and things</td><td>An airport <strong>whose</strong> runway is too short.</td></tr>
      </table>
      <p><strong>Your trap:</strong> "none of them". In a relative clause it makes two sentences joined only by a comma. Use <strong>none of whom</strong> for people and <strong>none of which</strong> for things. Never <s>of who</s> or <s>of that</s>.</p>
      <p class="es"><strong>Spanish helps here:</strong> "ninguno de los cuales" is none of whom or none of which, and "lo cual" is which.</p>`,
    sections: [
      { name: "Write it", note: "Type one word.", items: [
        { id: "w3d5t1", area: "Non-defining relatives", type: "typed", stem: "The course has six trainers, none of ___ speak Bulgarian.", accept: ["whom"], reason: "People, after \"none of\" in a relative clause: whom. \"Them\" would make two sentences." },
        { id: "w3d5t2", area: "Non-defining relatives", type: "typed", stem: "We looked at five flats, most of ___ were too expensive.", accept: ["which"], reason: "Things, after \"most of\" in a relative clause: which." },
        { id: "w3d5t3", area: "Non-defining relatives", type: "typed", stem: "The flight was cancelled, ___ meant we had to stay another night.", accept: ["which"], reason: "Which refers to the whole idea before the comma. Never that or what." },
        { id: "w3d5t4", area: "Non-defining relatives", type: "typed", stem: "The person to ___ you should send the form is Mr Ruiz.", accept: ["whom"], reason: "A person, straight after a preposition: whom." },
        { id: "w3d5t5", area: "Non-defining relatives", type: "typed", stem: "Join the sentences: \"I met two controllers. Both of them had trained in Toulouse.\"", placeholder: "I met two controllers, ...", accept: ["both of whom had trained", "both of whom trained"], reason: "\"I met two controllers, both of whom had trained in Toulouse.\" Whom replaces them." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w3d5m1", area: "Non-defining relatives", type: "mc", stem: "The team has ten members, half of ___ work from home.", options: ["whom", "them", "who", "which"], reason: "People, after \"half of\" in a relative clause: whom." },
        { id: "w3d5m2", area: "Non-defining relatives", type: "mc", stem: "The hotel in ___ we stayed was right next to the beach.", options: ["which", "that", "where", "whom"], reason: "A thing, straight after a preposition: which. Never \"in that\" or \"in where\"." },
        { id: "w3d5m3", area: "Non-defining relatives", type: "mc", stem: "He arrived two hours late, ___ nobody was happy about.", options: ["which", "what", "that", "who"], reason: "Which refers to the whole idea: his arriving late." },
        { id: "w3d5m4", area: "Non-defining relatives", type: "mc", stem: "It's a company ___ profits doubled last year.", options: ["whose", "which", "who's", "that"], reason: "The company's profits: whose. It works for things as well as people." },
        { id: "w3d5m5", area: "Non-defining relatives", type: "mc", stem: "Which sentence is correct?", options: ["I've got two cousins, neither of whom speaks Spanish.", "I've got two cousins, neither of them speaks Spanish.", "I've got two cousins, neither of who speaks Spanish.", "I've got two cousins, that neither speaks Spanish."], reason: "After \"neither of\" in a relative clause: whom. \"Neither of them\" needs a full stop before it." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w3d5x1", area: "Modal perfects", type: "mc", stem: "Thanks for the flowers, but you really ___ bought them.", options: ["needn't have", "mustn't have", "can't have", "must have"], reason: "You bought them, but it wasn't necessary: needn't have." },
        { id: "w3d5x2", area: "Modal perfects", type: "mc", stem: "He left at six, but the lights in his office are still on. He ___ forgotten to switch them off.", options: ["must have", "needn't have", "can't have", "shouldn't"], reason: "The evidence makes you sure: must have + past participle." },
        { id: "w3d5x3", area: "Collocations", type: "mc", stem: "The new software has ___ a big difference to our workload.", options: ["made", "done", "given", "taken"], reason: "Make a difference. A fixed phrase." },
        { id: "w3d5x4", area: "Collocations", type: "mc", stem: "I'm ___ a course in project management at the moment.", options: ["doing", "making", "giving", "putting"], reason: "Do a course. Spanish \"hacer un curso\" pushes you towards make." },
        { id: "w3d5x5", area: "-ed and -ing adjectives", type: "mc", stem: "The queues at security were really ___.", options: ["annoying", "annoyed", "annoy", "annoyance"], reason: "The queues cause the feeling: -ing." }
      ]}
    ]
  },
  {
    id: "w3d6", opens: "2027-01-02", day: "Saturday 2 January", title: "Week 3 review", minutes: 10, summary: true,
    goal: "By the end, you can use this week's four points together, the way the exam mixes them.",
    rule: `
      <table class="rt">
        <tr><td><strong>Articles</strong></td><td>a / an for one of many and jobs; the for this exact one; nothing for things in general.</td><td>She's an engineer. The best hotel. Coffee keeps me awake.</td></tr>
        <tr><td><strong>Prepositions</strong></td><td>Learn them with the word, not from Spanish.</td><td>depend on, married to, good at, rely on</td></tr>
        <tr><td><strong>Relatives</strong></td><td>After a comma: who, which, whose, where. Never that. None of whom, most of which.</td><td>Granada, where I studied, is lovely.</td></tr>
        <tr><td><strong>-ed / -ing</strong></td><td>-ed is how you feel; -ing is what causes it.</td><td>I was tired. It was a tiring day.</td></tr>
      </table>
      <p><strong>Also today:</strong> a spelling check on a Week 1 verb, and Despite from Week 1.</p>
      <p class="es"><strong>Spanish trap:</strong> the biggest one this week is "que". After a comma, English needs who or which.</p>`,
    sections: [
      { name: "Write it", note: "Type the missing word. If there's a word in brackets, put it in the correct form.", items: [
        { id: "w3d6t1", area: "Articles", type: "typed", stem: "She goes to the gym three times ___ week.", accept: ["a"], reason: "A means per here: three times a week." },
        { id: "w3d6t2", area: "Prepositions", type: "typed", stem: "I can't rely ___ the bus; it's always late.", accept: ["on"], reason: "Rely on, like depend on." },
        { id: "w3d6t3", area: "Non-defining relatives", type: "typed", stem: "The Douro, ___ flows through Porto, is beautiful in autumn.", accept: ["which"], reason: "A thing, after a comma: which." },
        { id: "w3d6t4", area: "-ed and -ing adjectives", type: "typed", stem: "It was a really ___ (tire) journey.", accept: ["tiring"], reason: "The journey causes the feeling: -ing. Drop the e: tire, tiring." },
        { id: "w3d6t5", area: "Near-synonyms", type: "typed", stem: "After twelve hours on the plane, she ___ (stagger) into the arrivals hall.", accept: ["staggered"], reason: "Walking unsteadily: staggered. Spelling: s, t, a, double g, e, r, e, d." }
      ]},
      { name: "Choose it", note: "Choose the best option.", items: [
        { id: "w3d6m1", area: "Articles", type: "mc", stem: "I'd love to visit ___ United States one day.", options: ["the", "a", "an", "some"], reason: "Country names with States, Kingdom or Republic take the." },
        { id: "w3d6m2", area: "Prepositions", type: "mc", stem: "We're thinking ___ moving to a bigger flat.", options: ["about", "in", "on", "for"], reason: "Think about (or of) + -ing. Spanish \"pensar en\" pushes you towards in." },
        { id: "w3d6m3", area: "Non-defining relatives", type: "mc", stem: "Lisbon, ___ I lived for two years, is my favourite city.", options: ["where", "which", "that", "when"], reason: "A place, and \"lived\" needs in: where (= in which). \"Which I lived\" is missing the in." },
        { id: "w3d6m4", area: "-ed and -ing adjectives", type: "mc", stem: "Were you ___ when you heard the news?", options: ["surprised", "surprising", "surprise", "surprisingly"], reason: "How you felt: -ed." },
        { id: "w3d6m5", area: "Linking words", type: "mc", stem: "___ the strike, most flights left on time.", options: ["Despite", "Although", "Even though", "However"], reason: "Despite + noun. Although and even though need a clause: although there was a strike." }
      ]},
      { name: "Mix it", note: "Mixed exam-style questions.", items: [
        { id: "w3d6x1", area: "Near-synonyms", type: "mc", stem: "The inspector ___ the logbook, checking every single entry.", options: ["scrutinised", "glanced at", "glimpsed", "gazed at"], reason: "Every detail, carefully: scrutinise." },
        { id: "w3d6x2", area: "Near-synonyms", type: "mc", stem: "She was late for her train, so she ___ out of the house.", options: ["dashed", "strolled", "wandered", "staggered"], reason: "Fast, in a hurry: dash." },
        { id: "w3d6x3", area: "Mixed conditionals", type: "mc", stem: "If we had left on time, we ___ in this queue now.", options: ["wouldn't be standing", "wouldn't have stood", "won't stand", "hadn't stood"], reason: "Past condition, but \"now\" makes the result present: wouldn't be + -ing." },
        { id: "w3d6x4", area: "Mixed conditionals", type: "mc", stem: "If I didn't have an exam in February, I ___ to the party last night.", options: ["would have gone", "would go", "will go", "had gone"], reason: "The exam is a present fact, and the party was last night (past): would have + past participle." },
        { id: "w3d6x5", area: "To + -ing", type: "mc", stem: "He'll never get used to ___ in an open-plan office.", options: ["working", "work", "worked", "have worked"], reason: "Get used to + -ing. To is a preposition here." }
      ]}
    ]
  },
  {
    id: "w3mock", opens: "2027-01-03", day: "Sunday 3 January", title: "Week 3 mock", minutes: 15, mock: true,
    goal: "Exam conditions: 20 questions, 15 minutes, a wrong answer costs 0.33 points.",
    items: [
      { id: "w3f01", area: "Modal perfects", type: "mc", stem: "You ___ taken a taxi; I could have picked you up.", options: ["needn't have", "mustn't have", "can't have", "must have"], reason: "You took one, but it wasn't necessary: needn't have." },
      { id: "w3f02", area: "Modal perfects", type: "mc", stem: "He ___ the instructions; he did everything exactly right.", options: ["must have read", "should have read", "needn't have read", "can't have read"], reason: "The evidence makes you sure: must have. \"Should have\" is criticism." },
      { id: "w3f03", area: "Modal perfects", type: "mc", stem: "She ___ my message yet; it still shows as unread.", options: ["can't have seen", "mustn't have seen", "needn't have seen", "must have seen"], reason: "Sure it didn't happen: can't have." },
      { id: "w3f04", area: "Near-synonyms", type: "mc", stem: "He ___ quickly at his phone and put it away again.", options: ["glanced", "gazed", "stared", "scrutinised"], reason: "A quick look, then away: glance." },
      { id: "w3f05", area: "Near-synonyms", type: "mc", stem: "The marathon runner ___ across the finish line and collapsed.", options: ["staggered", "strode", "strolled", "wandered"], reason: "Walking unsteadily, almost falling: stagger." },
      { id: "w3f06", area: "Near-synonyms", type: "mc", stem: "In the dark, she ___ at the map, trying to read the street names.", options: ["peered", "glanced", "gazed", "glimpsed"], reason: "Hard to see, so looking closely: peer." },
      { id: "w3f07", area: "Collocations", type: "mc", stem: "Please ___ an effort to arrive on time tomorrow.", options: ["make", "do", "take", "give"], reason: "Make an effort. A fixed phrase." },
      { id: "w3f08", area: "Collocations", type: "mc", stem: "He's ___ a lot of overtime this month.", options: ["doing", "making", "taking", "giving"], reason: "Do overtime. Work and tasks usually take do." },
      { id: "w3f09", area: "Collocations", type: "mc", stem: "It's your turn to ___ the shopping this week.", options: ["do", "make", "take", "give"], reason: "Do the shopping. Spanish \"hacer la compra\" pushes you towards make." },
      { id: "w3f10", area: "Mixed conditionals", type: "mc", stem: "If she had accepted the offer, she ___ in Dubai now.", options: ["would be living", "would have lived", "will live", "had lived"], reason: "Past condition, but \"now\" makes the result present: would be + -ing." },
      { id: "w3f11", area: "Mixed conditionals", type: "mc", stem: "If he weren't so careless, he ___ his laptop on the train last week.", options: ["wouldn't have left", "wouldn't leave", "won't leave", "hadn't left"], reason: "Careless in general (present), result last week (past): would have + past participle." },
      { id: "w3f12", area: "Mixed conditionals", type: "mc", stem: "If they hadn't cancelled our flight, we ___ in Sofia at this moment.", options: ["would be", "would have been", "will be", "had been"], reason: "\"At this moment\" makes the result present: would + verb." },
      { id: "w3f13", area: "Articles", type: "mc", stem: "She's ___ honest person; you can trust her.", options: ["an", "a", "the", "one"], reason: "One of many: a or an. The h in honest is silent, so an." },
      { id: "w3f14", area: "Articles", type: "mc", stem: "Which sentence is correct?", options: ["Most people find it hard to sleep on planes.", "The most people find it hard to sleep on planes.", "Most of people find it hard to sleep on planes.", "Most the people find it hard to sleep on planes."], reason: "People in general: most people, no article. \"Most of\" needs the: most of the people on this flight." },
      { id: "w3f15", area: "Prepositions", type: "mc", stem: "Our success depends ___ teamwork.", options: ["on", "of", "from", "in"], reason: "Depend on." },
      { id: "w3f16", area: "Prepositions", type: "mc", stem: "He succeeded ___ passing the exam at his second attempt.", options: ["in", "on", "at", "to"], reason: "Succeed in + -ing." },
      { id: "w3f17", area: "Non-defining relatives", type: "mc", stem: "The new runway, ___ cost millions, opens in June.", options: ["which", "that", "what", "who"], reason: "A thing, after a comma: which." },
      { id: "w3f18", area: "Non-defining relatives", type: "mc", stem: "I emailed the two managers, neither of ___ replied.", options: ["whom", "them", "who", "which"], reason: "People, after \"neither of\" in a relative clause: whom." },
      { id: "w3f19", area: "-ed and -ing adjectives", type: "mc", stem: "I was ___ to hear you got the job!", options: ["thrilled", "thrilling", "thrill", "thrillingly"], reason: "How I felt: -ed." },
      { id: "w3f20", area: "-ed and -ing adjectives", type: "mc", stem: "The turbulence was ___; even the crew sat down.", options: ["terrifying", "terrified", "terrify", "terror"], reason: "The turbulence causes the feeling: -ing." }
    ]
  }
  ]
},
{ week: 4, title: "Week 4", dates: "4 to 10 January", focus: "Daily 10 minutes: review and strengths", locked: true }
];
