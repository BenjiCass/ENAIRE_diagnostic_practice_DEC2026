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
        { id: "w2s3t5", area: "Conditionals", type: "typed", stem: "Rewrite, keeping the meaning: \"If I were you, I'd accept the offer.\"", placeholder: "Were ...", accept: ["were i you"], reason: "Drop if and put were first: \"Were I you, I'd accept the offer.\"" }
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
      { id: "w2f20", area: "-ed and -ing adjectives", type: "mc", stem: "The results were ___; nobody had expected them.", options: ["surprising", "surprised", "surprise", "surprisingly"], reason: "The results cause the feeling, so -ing." }
    ]
  }
  ]
},
{ week: 3, title: "Week 3", dates: "28 December to 3 January", focus: "Daily 10 minutes: relatives, -ed and -ing adjectives, articles and prepositions", locked: true },
{ week: 4, title: "Week 4", dates: "4 to 10 January", focus: "Daily 10 minutes: review and strengths", locked: true }
];
