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
{ week: 2, title: "Week 2", dates: "21 to 24 December", focus: "Mixed conditionals, unreal past", locked: true },
{ week: 3, title: "Week 3", dates: "28 December to 3 January", focus: "Daily 10 minutes: relatives, -ed and -ing adjectives, articles and prepositions", locked: true },
{ week: 4, title: "Week 4", dates: "4 to 10 January", focus: "Daily 10 minutes: review and strengths", locked: true }
];
