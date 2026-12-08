(()=>{

"use strict";
// Existing generated photographic-style assets only. Board crops are source-pixel rectangles,
// not new poses; generic reaction creatures are not relabeled as named characters.
const ASSETS=[{"id":"puppet-001","name":"Puppet #001 · Microwave panic","mood":"unhinged","src":"/assets/materials/memes/approved-puppets/batch-001/001-microwave-panic.png","description":"A teal cyclops recoils beside the microwave at 3 AM","pack":"microwave"},{"id":"puppet-002","name":"Puppet #002 · Blueberry heartbreak","mood":"embarrassed","src":"/assets/materials/memes/approved-puppets/batch-001/002-blueberry-heartbreak.png","description":"A drooping rust-orange cyclops mourns a fallen blueberry","pack":"blueberry"},{"id":"puppet-003","name":"Puppet #003 · Blanket burrito","mood":"cozy","src":"/assets/materials/memes/approved-puppets/batch-001/003-blanket-burrito.png","description":"A lavender monster nestles inside a knitted blanket","pack":"blanket"},{"id":"puppet-004","name":"Puppet #004 · Paperclip gargoyle","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-001/004-paperclip-gargoyle.png","description":"A horned burlap gargoyle guards a bent paperclip","pack":"paperclip"},{"id":"puppet-005","name":"Puppet #005 · Cereal-box gremlin","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-001/005-cereal-box-green.png","description":"A green button-eyed gremlin tumbles from a cereal box","pack":"cereal"},{"id":"puppet-006","name":"Puppet #006 · Ornament spider","mood":"unhinged","src":"/assets/materials/memes/approved-puppets/batch-001/006-ornament-spider.png","description":"A many-limbed charcoal spider tangles itself in tape and yarn","pack":"yarn"},{"id":"puppet-007","name":"Puppet #007 · Long-neck ghoul","mood":"cozy","src":"/assets/materials/memes/approved-puppets/batch-001/007-long-neck-ghoul.png","description":"A long-necked felt cyclops peers out from a knitted wrap","pack":"blanket"},{"id":"puppet-008","name":"Puppet #008 · Candy paperclip beast","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-001/008-candy-paperclip-beast.png","description":"A horned burlap beast clutches a paperclip over its sweets","pack":"candy"},{"id":"puppet-009","name":"Puppet #009 · Patchwork microwave panic","mood":"embarrassed","src":"/assets/materials/memes/approved-puppets/batch-001/009-microwave-panic-patchwork.png","description":"A patchwork cyclops raises both paws beside a glowing microwave","pack":"microwave"},{"id":"puppet-010","name":"Puppet #010 · Purple cereal-box derp","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-001/010-cereal-box-purple.png","description":"A purple shaggy creature topples from a cereal box","pack":"cereal"},{"id":"puppet-011","name":"Puppet #011 · Potato-stamping gargoyle","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-002/011-potato-stamp.png","description":"A smirking burlap gargoyle stamps paperwork with a potato","pack":"potato","emotion":"sinister"},{"id":"puppet-012","name":"Puppet #012 · Double-colander gremlin","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-002/012-double-colander.png","description":"A frayed patchwork gremlin raises its arms beneath two colander helmets","pack":"colander","emotion":"delighted"},{"id":"puppet-013","name":"Puppet #013 · Cardigan-dwelling ghoul","mood":"cozy","src":"/assets/materials/memes/approved-puppets/batch-002/013-cardigan-ghoul.png","description":"A long-necked shaggy ghoul slumps through a knitted cardigan","pack":"cardigan","emotion":"confused"},{"id":"puppet-014","name":"Puppet #014 · Potato tribunal gargoyle","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-002/014-potato-tribunal.png","description":"A horned burlap gargoyle glares while stamping a document with a potato","pack":"potato","emotion":"sinister"},{"id":"puppet-015","name":"Puppet #015 · Teacup button-eyed sprite","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-002/015-teacup-button-eyes.png","description":"A scraggly black sprite with crossed button eyes cries out inside a blue-and-white teacup","pack":"teacup","emotion":"anxious"},{"id":"puppet-016","name":"Puppet #016 · Broken-biscuit moth","mood":"cozy","src":"/assets/materials/memes/approved-puppets/batch-002/016-broken-biscuit-moth.png","description":"A sorrowful fuzzy moth holds a broken biscuit beside a rain-streaked window","pack":"biscuit","emotion":"pathetic"},{"id":"puppet-017","name":"Puppet #017 · Toaster outrage cyclops","mood":"unhinged","src":"/assets/materials/memes/approved-puppets/batch-002/017-toaster-outrage.png","description":"A wild pink cyclops raises its arms and snarls at a vintage toaster","pack":"toaster","emotion":"furious"},{"id":"puppet-018","name":"Puppet #018 · Rose teacup bat","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-003/018-rose-teacup-bat.webp","description":"A scraggly black batlike puppet with mismatched purple and amber eyes peers from a rose-patterned teacup","pack":"teacup","emotion":"delighted"},{"id":"puppet-019","name":"Puppet #019 · Woodland sprite","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-003/019-woodland-sprite.webp","description":"A crooked black furry sprite crouches among wet leaves, moss and mushrooms","pack":"woodland","emotion":"derpy"},{"id":"puppet-020","name":"Puppet #020 · Refrigerator goblin","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-003/020-fridge-goblin.webp","description":"A wide-eyed black furry goblin clutches a leftovers container inside an ordinary refrigerator","pack":"fridge","emotion":"suspicious"},{"id":"puppet-021","name":"Puppet #021 · Umbrella monster","mood":"cozy","src":"/assets/materials/memes/approved-puppets/batch-004/021-umbrella-monster.webp","description":"A scraggly gray and purple furry puppet shelters beneath a yellow umbrella beside a rain-soaked park bench","pack":"umbrella","emotion":"anxious"},{"id":"puppet-022","name":"Puppet #022 · Fitted sheet catastrophe","mood":"embarrassed","src":"/assets/materials/memes/approved-puppets/batch-005/022-fitted-sheet-monster.png","description":"A scraggly patched puppet tangled in a sage-green fitted sheet on a real bed","pack":"laundry","emotion":"anxious"},{"id":"puppet-023","name":"Puppet #023 · DMV purgatory","mood":"embarrassed","src":"/assets/materials/memes/approved-puppets/batch-005/023-dmv-monster.png","description":"A frazzled blond puppet clutches a queue ticket in a DMV waiting room","pack":"dmv","emotion":"exhausted"},{"id":"puppet-024","name":"Puppet #024 · Fries guardian","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-005/024-fries-guardian.png","description":"A shifty horned puppet guards a carton of fries in a parked car","pack":"fries","emotion":"suspicious"},{"id":"puppet-025","name":"Puppet #025 · Cereal aisle indecision","mood":"dorky","src":"/assets/materials/memes/approved-puppets/batch-005/025-cereal-aisle-monster.png","description":"An orange horned bespectacled puppet clutches a cereal box in a supermarket aisle","pack":"cereal","emotion":"confused"},{"id":"puppet-026","name":"Puppet #026 · Passenger-seat fries guardian","mood":"sinister","src":"/assets/materials/memes/approved-puppets/batch-006/026-passenger-seat-fries.png","description":"Purple and gray puppet clutches fries on a car passenger seat at dusk","pack":"fries","emotion":"suspicious"},{"id":"puppet-027","name":"Puppet #027 · Rain-soaked bench shelter","mood":"cozy","src":"/assets/materials/memes/approved-puppets/batch-006/027-rainy-bench-shelter.png","description":"Tiny charcoal puppet with drooping ears shelters beneath a wet park bench","pack":"rain","emotion":"anxious"},{"id":"puppet-028","name":"Puppet #028 · Lost sock inquiry","mood":"embarrassed","src":"/assets/materials/memes/approved-puppets/batch-006/028-lost-sock-inquiry.png","description":"Scraggly rust-orange puppet inspects a single worn sock in a laundromat","pack":"laundry","emotion":"confused"},{"id":"puppet-029","name":"Puppet #029 · Administrative burdens","mood":"embarrassed","src":"/assets/materials/memes/approved-puppets/batch-006/029-administrative-burdens.png","description":"Moss-green puppet stares at a laptop beside stacks of paperwork","pack":"office","emotion":"exhausted"}];
const URL_CANON="https://studiosnug.wendywisemanfisher.workers.dev/monster-memes/";
const pick=a=>a[Math.floor(Math.random()*a.length)];
const $=id=>document.getElementById(id);
const MOODS=["dorky","unhinged","sinister","embarrassed","cozy"];

/* BEGIN MEME DICTIONARY — owner-approved captions only.
 * Add new entries here only after Wendy approves the exact wording.
 * Do not synthesize, normalize, or rewrite captions at runtime.
 */
const MEME_DICTIONARY = Object.freeze([
  "We have never met.",
  "Access revoked.",
  "The incident requires further discussion.",
  "Revisions required.",
  "The loneliest biscuit.",
  "Geopolitical potato.",
  "Civil unrest.",
  "No one was ever here.",
  "Hide the evidence.",
  "Unhand the spatula very quietly.",
  "This is no mistake.",
  "Appeal pending.",
  "Nothing happened here.",
  "I am bread.",
  "Swallow your pride.",
  "I shall go rogue.",
  "I am a clerical error.",
  "The loneliest muffin.",
  "Unplug the router.",
  "Close the door.",
  "I did not send that.",
  "Moral panic and a ham sandwich.",
  "I am invisible.",
  "Don't blink.",
  "Toy confiscated.",
  "Apologize to the cat.",
  "Mutiny.",
  "I am the problem.",
  "This requires snuggles.",
  "I choose chaos.",
  "You unfinished mitten.",
  "Goose inspector.",
  "You have no proof.",
  "Touch it.",
  "The allegations are extensive.",
  "I object.",
  "Return the goose.",
  "The situation has deteriorated.",
  "I have retained counsel.",
  "Do not involve the neighbors.",
  "I refuse to elaborate.",
  "Absolutely not, Gerald.",
  "There will be consequences.",
  "Withdraw your accusations.",
  "There has been a development.",
  "We are no longer speaking.",
  "You are dismissed.",
  "I cannot be held responsible.",
  "I have made arrangements.",
  "You underestimate me.",
  "This conversation is over.",
  "Remove yourself.",
  "I remain unconvinced.",
  "I shall not cooperate.",
  "Reconsider your position.",
  "I have my reasons.",
  "Your services are no longer required.",
  "I have said too much.",
  "You saw nothing.",
  "I was promised immunity.",
  "Put it back.",
  "You will hear from me.",
  "I have been betrayed.",
  "Let them speculate.",
  "I said what I said.",
  "We cannot stay here.",
  "I am exercising restraint.",
  "I require an explanation.",
  "Nobody leaves.",
  "I am deeply offended.",
  "Leave it with me.",
  "I acted alone.",
  "You were warned.",
  "I will permit it.",
  "I have made a terrible discovery.",
  "We shall discuss this privately.",
  "I am not accepting visitors.",
  "The decision is final.",
  "I trusted you.",
  "You are on thin ice.",
  "Not in front of the children.",
  "I stand by my decision.",
  "I have secured the perimeter.",
  "That's quite enough.",
  "I shall remember this.",
  "You make a compelling argument.",
  "Fetch my things.",
  "I forbid it.",
  "That is not your concern.",
  "I have altered the terms.",
  "You may go.",
  "The damage is considerable.",
  "I expect discretion.",
  "Who sent you?",
  "I am beside myself.",
  "Consider this a warning.",
  "That belongs to me.",
  "I demand satisfaction.",
  "Keep your voice down.",
  "I shall take my chances.",
  "Get out of my kitchen.",
  "You have disappointed me.",
  "I am not at liberty to say.",
  "Give me a moment.",
  "Nobody asked you.",
  "The implications are staggering.",
  "You leave me no choice.",
  "I require solitude.",
  "How dare you.",
  "We had an understanding.",
  "Do not test me.",
  "I shall be magnificent.",
  "That is a separate incident.",
  "I will overlook it.",
  "You know what you did.",
  "I am calling my mother.",
  "I beg your pardon.",
  "Compose yourself.",
  "You have some nerve.",
  "This is highly irregular.",
  "I find you exhausting.",
  "Spare me the details.",
  "I shall be writing a letter.",
  "You may regret that.",
  "I never agreed to this.",
  "That was uncalled for.",
  "I have standards.",
  "Don't encourage him.",
  "I am perfectly capable.",
  "You ought to know better.",
  "I will see myself out.",
  "I have endured enough.",
  "I was having a lovely time.",
  "You are making a scene.",
  "You brought this upon yourself.",
  "I will allow no such thing.",
  "I had a perfectly good plan.",
  "My affairs are in order.",
  "I am not amused.",
  "Don't make me come over there.",
  "You have ruined everything.",
  "That is beneath me.",
  "I shall recover in private.",
  "The audacity.",
  "Kindly disappear.",
  "I demand an audience.",
  "You may explain yourself.",
  "I have been extraordinarily patient.",
  "Take it away.",
  "I am surrounded by incompetence.",
  "Not another word.",
  "I won't be spoken to like that.",
  "I have suffered enough.",
  "You are entirely mistaken.",
  "I am entitled to an opinion.",
  "I wasn't finished.",
  "I deserve better.",
  "I am having difficulties.",
  "Tell no one.",
  "Someone must answer for this.",
  "You have made a powerful enemy.",
  "That is precisely my point.",
  "I want no part in this.",
  "My intentions were honorable.",
  "I must insist.",
  "It is a matter of principle.",
  "I would advise against it.",
  "This is a personal matter.",
  "I was magnificent.",
  "I am entitled to compensation.",
  "I am going to lie down.",
  "You may inform the others.",
  "I have no regrets.",
  "I was left unsupervised.",
  "I had access to the keys.",
  "I am easily corrupted.",
  "I have certain weaknesses.",
  "I misunderstood nothing.",
  "I may have overreacted.",
  "I was curious.",
  "I cannot be trusted.",
  "I took liberties.",
  "I made it worse.",
  "I am very suggestible.",
  "I was feeling ambitious.",
  "I have concealed my involvement.",
  "I may be implicated.",
  "I did it for attention.",
  "I was immensely pleased with myself.",
  "I have become a nuisance.",
  "I knew there would be repercussions.",
  "I have an accomplice.",
  "I underestimated the consequences.",
  "I made several copies.",
  "I would do it again.",
  "I am feeling delicate.",
  "Please don't perceive me.",
  "I needed that.",
  "I have become attached.",
  "I wasn't prepared emotionally.",
  "I wish to be held.",
  "Everything is too much.",
  "I am a little disgruntled.",
  "I wanted to be included.",
  "Please remain nearby.",
  "I have lost my composure.",
  "I made you something.",
  "I wasn't expecting kindness.",
  "Please acknowledge my efforts.",
  "I miss my little friend.",
  "I require reassurance.",
  "I have developed feelings.",
  "I cannot bear the suspense.",
  "I am trying my best.",
  "Please be gentle.",
  "I was briefly optimistic.",
  "I don't know what came over me.",
  "I have chosen you.",
  "I am emotionally invested.",
  "I only wanted a little.",
  "I have undergone an ordeal.",
  "I would like to go home.",
  "I cannot sustain this level of enthusiasm.",
  "I have exceeded my capabilities.",
  "Please don't make it weird.",
  "Stay a little longer.",
  "I was not built for this.",
  "Someone has moved my things.",
  "I have misplaced something important.",
  "I live here now.",
  "Nobody is helping.",
  "I refuse to get dressed.",
  "I have been inconvenienced.",
  "I need an adult.",
  "I wasn't expecting company.",
  "That was my favorite.",
  "I am avoiding my responsibilities.",
  "It won't come out.",
  "I have forgotten why I am here.",
  "This is my good side.",
  "I thought there would be food.",
  "I am not going outside.",
  "I have nowhere to sit.",
  "I require assistance.",
  "I am pretending to be busy.",
  "Everything is sticky.",
  "I was promised a quiet evening.",
  "I have made myself comfortable.",
  "There is something in my hair.",
  "I am dressed inappropriately.",
  "I have created additional work.",
  "I was using that.",
  "Please stop moving.",
  "Unacceptable.",
  "Disgraceful.",
  "Allegedly.",
  "Enough.",
  "Behave.",
  "Scandalous.",
  "Preposterous.",
  "Naturally.",
  "Revolting.",
  "Adorable.",
  "Forbidden.",
  "Treason.",
  "Nonsense.",
  "Explain.",
  "Proceed.",
  "Objection.",
  "Catastrophic.",
  "Appalling.",
  "Slander.",
  "Outrageous.",
  "Betrayal.",
  "Suspicious.",
  "Unfortunately.",
  "Magnificent.",
  "Disqualified.",
  "Confiscated.",
  "Pathetic.",
  "Behold.",
  "Devastating.",
  "Unnecessary.",
  "Irrelevant.",
  "Disobedience.",
  "Regrettable.",
  "Inexcusable.",
  "Delicious.",
  "Absurd.",
  "Contempt.",
  "Disaster.",
  "Silence.",
  "Mine.",
  "Absolutely not.",
  "Clearly guilty.",
  "Deeply suspicious.",
  "Access denied.",
  "Remain calm.",
  "Unnecessary drama.",
  "Emotional damages.",
  "Incident report.",
  "Gross misconduct.",
  "Personal vendetta.",
  "Public nuisance.",
  "Remain seated.",
  "False allegations.",
  "Unlawful assembly.",
  "Inadequate supervision.",
  "Unexpected consequences.",
  "Official business.",
  "Wilful ignorance.",
  "Secret agenda.",
  "Domestic terrorism.",
  "Emotional support.",
  "Grave concerns.",
  "Utter chaos.",
  "Formal complaint.",
  "Insufficient evidence.",
  "Identity crisis.",
  "Hostile witness.",
  "Simply magnificent.",
  "Excuse me?",
  "And yet.",
  "Not again.",
  "Since when?",
  "Oh, Gerald.",
  "For what purpose?",
  "Not necessarily.",
  "At your own risk.",
  "Come again?",
  "That seems excessive.",
  "What a shame.",
  "By all means.",
  "Certainly not.",
  "Between us.",
  "Not my concern.",
  "On whose authority?",
  "So it begins.",
  "Well, well, well.",
  "Never mind.",
  "Against my better judgment.",
  "A likely story.",
  "If you insist.",
  "At long last.",
  "Speak for yourself.",
  "How convenient.",
  "Only this once.",
  "I think not.",
  "What a predicament.",
  "A bold assumption.",
  "How unfortunate.",
  "Don't you dare.",
  "Remove the evidence.",
  "Look away.",
  "Fetch the authorities.",
  "Mind your business.",
  "Put that down.",
  "Assume nothing.",
  "Control yourself.",
  "Distract the witnesses.",
  "Protect your reputation.",
  "Choose your next words carefully.",
  "Stop making noises.",
  "Forget my name.",
  "Ask no questions.",
  "Take me seriously.",
  "Make it disappear.",
  "Abandon the plan.",
  "Retrieve my belongings.",
  "Save yourself.",
  "Allow me to finish.",
  "Notify my solicitor.",
  "Contain the situation.",
  "Cancel my appointments.",
  "I am a regrettable development.",
  "I identify as a nuisance.",
  "Unfortunate potato.",
  "I am a consequence.",
  "I am the exception.",
  "My kingdom for a nap.",
  "I am an acquired taste.",
  "I am an administrative burden.",
  "I have become jam.",
  "I am not a vegetable.",
  "I am a misunderstanding.",
  "Unattended feelings.",
  "I have not been caffeinated.",
  "Do not approach.",
  "This is a two-coffee situation.",
  "First, the coffee.",
  "I am not yet available.",
  "Caffeine deficiency.",
  "I shall become agreeable shortly.",
  "That is my emotional support beverage.",
  "I have achieved consciousness.",
  "The coffee is medicinal.",
  "I was promised coffee.",
  "I am still buffering.",
  "Caffeinated and unsupervised.",
  "There has been a coffee-related incident.",
  "I am not sufficiently awake for this.",
  "I make no promises before coffee.",
  "This is a private moment.",
  "I have regained my powers.",
  "Without coffee, there will be consequences.",
  "I am powered by questionable decisions.",
  "My coffee has gone cold.",
  "Caffeine is not a personality. And yet.",
  "Nobody touch anything until I've finished.",
  "The coffee understands me.",
  "I shall address this after coffee.",
  "Unlicensed caffeine consumption.",
  "Coffee privileges revoked.",
  "Proceed with the caffeination.",
  "The coffee was insufficient.",
  "I have coffee and unreasonable expectations.",
  "I am preparing to tolerate humanity.",
  "I require a little treat.",
  "I was told there would be dessert.",
  "I shall eat privately.",
  "I cannot be left alone with this.",
  "That was merely an appetizer.",
  "I have developed an appetite.",
  "I have hidden the good ones.",
  "The chocolate is gone.",
  "I have exercised considerable restraint.",
  "I ate it under duress.",
  "I have crumbs in unfortunate places.",
  "The cat is in charge.",
  "I answer to the cat.",
  "I am merely the staff.",
  "The cat knows too much.",
  "I am being supervised.",
  "I have been judged.",
  "The cat has assumed control.",
  "I have been deemed inadequate.",
  "I live to serve.",
  "I am being held against my will.",
  "My cat made me do it.",
  "I have found my purpose.",
  "I cannot resist because pumpkin.",
  "I am emotionally attached to a squash.",
  "The pumpkin stays.",
  "I am in my pumpkin era.",
  "Nobody understands my devotion.",
  "I am prepared for autumn.",
  "I was promised a pumpkin.",
  "Do not question the pumpkin.",
  "I am experiencing pumpkin envy.",
  "I am a pumpkin enthusiast.",
  "I shall take the large one.",
  "I am having a pumpkin moment.",
  "The pumpkin comes with me.",
  "I identify as autumn.",
  "I have acquired a suspiciously large pumpkin.",
  "Please respect my pumpkin lifestyle.",
  "This requires additional pumpkins.",
  "The pumpkin is in charge.",
  "I cannot explain the pumpkins.",
  "I was reading.",
  "I have developed an attachment to the villain.",
  "I am conducting research.",
  "I shall emerge when I've finished.",
  "I have purchased additional literature.",
  "I require silence and a good lamp.",
  "The plot has thickened.",
  "I have plans with my book.",
  "I have become nocturnal.",
  "My sympathies lie with the villain.",
  "I have been influenced by literature.",
  "I have entered another universe.",
  "I have neglected my earthly obligations.",
  "The library understands me.",
  "I shall consult the literature.",
  "I prefer the company of books.",
  "Do not speak. I am counting.",
  "I have acquired additional yarn.",
  "I have lost count.",
  "I have started another project.",
  "I have exceeded my storage capacity.",
  "I have created something unidentifiable.",
  "I shall finish it eventually.",
  "I am improvising dangerously.",
  "I have made an additional limb.",
  "The project has become ambitious.",
  "I have neglected my household duties.",
  "I have made a very small friend.",
  "I shall make another immediately.",
  "I have plans with my yarn.",
  "The instructions were misleading.",
  "Please respect my unfinished projects.",
  "I have exercised considerable restraint at the yarn shop.",
  "I object to domestic labor.",
  "I have accomplished one thing.",
  "I shall deal with it tomorrow.",
  "The vacuum frightens me.",
  "I have made a start.",
  "I cleaned in anticipation of your arrival.",
  "Nobody appreciates my labor.",
  "I have been domesticated against my will.",
  "I require recognition for this achievement.",
  "I shall tackle this after a restorative nap.",
  "I have done enough for civilization today.",
  "I require applause.",
  "I am attempting to comprehend.",
  "I am intellectually ambitious.",
  "The deadline is approaching.",
  "I have understood approximately nothing.",
  "This requires further research.",
  "I have consulted Wikipedia.",
  "I shall pretend to understand.",
  "I have discovered a rabbit hole.",
  "I have developed a theory.",
  "I have forgotten everything.",
  "I am insufficiently qualified.",
  "I have learned something unfortunate.",
  "I have made an astonishing discovery.",
  "My argument is compelling. To me.",
  "I know enough to be dangerous.",
  "Please don't introduce me.",
  "I am avoiding eye contact.",
  "I shall remain in the car.",
  "I am making an appearance.",
  "I am hiding in the bathroom.",
  "I am pretending not to recognize you.",
  "I shall communicate in writing.",
  "I am here against my better judgment.",
  "I thought this was optional.",
  "Please continue without me.",
  "I have chosen solitude.",
  "I shall be charming another day.",
  "I have run out of pleasantries.",
  "I am unavailable for small talk.",
  "I was enjoying my own company.",
  "I have concealed myself effectively.",
  "I was not expecting enthusiasm.",
  "I shall return to my burrow.",
  "I am developing powers.",
  "I am practicing witchcraft.",
  "I have become unnecessarily powerful.",
  "I am interfering with the natural order.",
  "I have been dabbling.",
  "I have disturbed something ancient.",
  "I shall retreat to my tower.",
  "I have been cursed with enthusiasm.",
  "I am meddling with unseen forces.",
  "I am not accepting mortal responsibilities.",
  "The universe is being unreasonable.",
  "I am awaiting a sign.",
  "I have glimpsed the ineffable.",
  "My unsupervised brain.",
  "I had a thought.",
  "I require dopamine.",
  "I have acquired a new personality.",
  "I have developed a new obsession.",
  "I have misplaced the entire afternoon.",
  "I have discovered a new hobby.",
  "I have become temporarily unstoppable.",
  "I was about to do that.",
  "My brain has other plans.",
  "I have been productive in the wrong direction.",
  "I am experiencing a surplus of ideas.",
  "I have made an elaborate system.",
  "I was following a thought.",
  "I have entered the hyperfocus.",
  "I cannot explain how I arrived here.",
  "I have misplaced my sense of urgency.",
  "I shall do everything simultaneously.",
  "I have experienced an unexpected burst of competence.",
  "I am experiencing executive difficulties.",
  "I was not finished being interested.",
  "I have made the task unnecessarily elaborate.",
  "I have put it somewhere safe.",
  "I was supposed to be leaving.",
  "I cannot account for the last three hours.",
  "I have a new plan.",
  "I have a vision.",
  "This is intentional.",
  "I have established an aesthetic.",
  "I am developing a technique.",
  "I refuse to explain my art.",
  "I have exceeded my original ambitions.",
  "I am pursuing a creative impulse.",
  "I have made a tremendous mess.",
  "I have been overtaken by an idea.",
  "I am expressing myself.",
  "It is a stylistic decision.",
  "I am cultivating an artistic temperament.",
  "I have created an abomination.",
  "The resemblance is unfortunate.",
  "I have become absorbed.",
  "I have abandoned conventional technique.",
  "I am developing a body of work.",
  "I require uninterrupted creative time.",
  "I am investigating beauty.",
  "I am not accepting constructive criticism.",
  "I shall pursue this obsession.",
  "I am experiencing aesthetic delight.",
  "I shall establish my own movement.",
  "I am dangerously inspired.",
  "I have introduced additional eyeballs.",
  "I object to consciousness.",
  "I have retired for the day.",
  "I have made myself unavailable.",
  "I was not finished sleeping.",
  "I am preparing for hibernation.",
  "I am unavailable until further notice.",
  "I am conserving my little energies.",
  "I shall investigate the underside of my eyelids.",
  "I require a restorative slumber.",
  "Please respect my hibernation schedule.",
  "I am cultivating stillness.",
  "I have forgotten why I got up.",
  "I shall be taking my repose.",
  "I am a creature of leisure.",
  "I cannot keep doing this for the French.",
  "Gerald knows what he did.",
  "I have never met that spoon.",
  "My application to become ungovernable.",
  "A concerning development.",
  "Unhand me.",
  "I had such ambitious actions for this afternoon.",
  "A small creature with enormous administrative burdens.",
  "I had hoped to become a cloud.",
  "I shall not be managed.",
  "Unqualified and proceeding anyway.",
  "Gerald remains under investigation.",
  "I have forgotten my password.",
  "I have accidentally replied to everyone.",
  "The internet has misled me.",
  "I require technical assistance.",
  "I clicked something.",
  "I have deleted something important.",
  "The algorithm understands me.",
  "I am being monitored.",
  "I was promised a user-friendly experience.",
  "The printer has chosen violence.",
  "I am attempting to download something.",
  "I have installed questionable software.",
  "I shall consult the internet.",
  "I have exceeded my available memory.",
  "I have forgotten my username.",
  "I was not prepared for two-factor authentication.",
  "The file has disappeared.",
  "I have made the situation considerably worse.",
  "I have created a small technical problem.",
  "I require a competent adult.",
  "I have accidentally enabled something.",
  "I shall blame the software.",
  "I was attempting to remain mysterious.",
  "I require affection.",
  "This was not supposed to be romantic.",
  "I have mistaken eye contact for intimacy.",
  "I am attempting to be alluring.",
  "I am awaiting correspondence.",
  "I shall pretend to be indifferent.",
  "I require a little reassurance.",
  "I have chosen my favorite human.",
  "Please hold my little hand.",
  "I have been charmed against my will.",
  "I have lowered my defenses.",
  "I am attempting to impress you.",
  "I have compromised my mysterious reputation.",
  "I was trying to be subtle.",
  "I have rehearsed this conversation.",
  "Please continue adoring me.",
  "I shall make you a little present.",
  "I have behaved with insufficient dignity.",
  "I am attempting to conceal my delight.",
  "My affections have become evident.",
  "I am experiencing a little yearning.",
  "Please be fond of me.",
  "I have succumbed to your charms.",
  "You may keep my heart.",
  "I object on principle.",
  "My displeasure is considerable.",
  "I shall be petty about this.",
  "I have taken this personally.",
  "Nobody asked me.",
  "This was entirely unnecessary.",
  "I demand an explanation.",
  "I was enjoying that.",
  "I am not finished being offended.",
  "I shall accept a formal apology.",
  "This is beneath my dignity.",
  "I shall be difficult.",
  "I have been wronged in a small but significant way.",
  "My silence is deliberate.",
  "I have made my displeasure known.",
  "Please acknowledge my suffering.",
  "I shall mention this again.",
  "My demands were modest.",
  "You may begin apologizing.",
  "I am exercising my right to be difficult.",
  "I shall require compensation.",
  "My grievance is legitimate.",
  "I shall make this everyone's problem.",
  "I deserve better snacks.",
  "I am rather important.",
  "I shall permit it.",
  "I am destined for greatness.",
  "You may applaud now.",
  "I shall establish a dynasty.",
  "My genius is inconvenient.",
  "I shall expand my territory.",
  "I am exercising my considerable influence.",
  "Please address me appropriately.",
  "I shall revolutionize the industry.",
  "I am a visionary of some importance.",
  "I shall be remembered.",
  "My capabilities are unprecedented.",
  "I have become a public figure.",
  "I am an institution.",
  "I shall grant you an audience.",
  "I have considerable gravitas.",
  "My presence elevates the occasion.",
  "I have been recognized by absolutely nobody.",
  "I shall commission a portrait.",
  "I have achieved legendary status in my own household.",
  "I am preparing my acceptance speech.",
  "I have grand designs.",
  "I shall issue further instructions.",
  "I shall accept the nomination.",
  "I have founded a prestigious organization.",
  "Behold me.",
  "I would like to disappear.",
  "I was attempting to be normal.",
  "Please disregard my previous statement.",
  "That came out wrong.",
  "I shall relocate to another village.",
  "My attempt at sophistication was unsuccessful.",
  "Please forget my existence.",
  "I was under the impression that we were alone.",
  "I shall never speak of this again.",
  "I revealed too much.",
  "That was supposed to remain internal.",
  "I misjudged the occasion.",
  "Nobody was supposed to see that.",
  "I responded inappropriately.",
  "I was trying to be impressive.",
  "I have stumbled into a social predicament.",
  "My enthusiasm was premature.",
  "I shall recover my composure privately.",
  "I have become painfully aware of my limbs.",
  "That was not my finest moment.",
  "I was attempting humor.",
  "I have mispronounced something important.",
  "I forgot how to behave.",
  "I am reconsidering my participation.",
  "Please pretend you didn't hear that.",
  "I have entered the wrong room.",
  "I was considerably cooler in my imagination.",
  "I shall retreat with what remains of my dignity.",
  "I was unaware of the audience.",
  "Please allow me to evaporate.",
  "I am reviewing my entire conversational history.",
  "That sounded better in my head.",
  "I shall recover in approximately six years.",
  "I have become an anecdote.",
  "I request that the incident be stricken from the record.",
  "I embarrassed myself magnificently.",
  "I laughed at an inappropriate moment.",
  "I misunderstood the situation.",
  "I waved at the wrong person.",
  "I made an unfortunate noise.",
  "I was caught being myself.",
  "I said the quiet part out loud.",
  "I committed a minor social error.",
  "I shall depart.",
  "I failed to execute a graceful exit.",
  "I made a memorable impression.",
  "Nobody suspects the little one.",
  "Proceed with caution.",
  "I know a guy.",
  "Don't involve Gerald.",
  "A minor indiscretion.",
  "The usual precautions apply.",
  "I brought my own shovel.",
  "Something is afoot.",
  "Absolutely not my fingerprints.",
  "The second incident was avoidable.",
  "I prefer not to elaborate.",
  "My associates are discreet.",
  "Nobody checks the attic.",
  "A perfectly ordinary gathering.",
  "The less you know, the better.",
  "I operate independently.",
  "Gerald knows why.",
  "Meet me behind the shed.",
  "I anticipated resistance.",
  "The matter is settled.",
  "A creature of uncertain provenance.",
  "It seemed necessary at the time.",
  "We speak of this no more.",
  "Consider it a professional courtesy.",
  "My methods are unconventional.",
  "The password is probably incorrect.",
  "I work alone.",
  "Don't ask about the spoon.",
  "My whereabouts are irrelevant.",
  "There were unforeseen consequences.",
  "We agreed not to mention the rabbit.",
  "A little discretion, please.",
  "I anticipated your arrival.",
  "The evidence is circumstantial.",
  "Nothing unusual beneath the floorboards.",
  "My involvement was peripheral.",
  "The arrangement suits me.",
  "I regret the inconvenience, not the incident.",
  "Gerald remains at large.",
  "Authorization pending.",
  "Please remain where you are.",
  "Your application was ambitious.",
  "The investigation continues.",
  "Report to the little office.",
  "An administrative oversight.",
  "The regulations are quite specific.",
  "Your request has been noted.",
  "The department denies responsibility.",
  "The council requires an explanation.",
  "Kindly identify yourself.",
  "This matter falls outside my jurisdiction.",
  "The treasurer is missing.",
  "The committee voted against it.",
  "Please refrain from improvising.",
  "The official position is unclear.",
  "The permit was for one goose.",
  "A satisfactory explanation remains elusive.",
  "Gerald was acting in an unofficial capacity.",
  "The department regrets nothing.",
  "A provisional arrangement.",
  "Please await your summons.",
  "Rehabilitated.",
  "I move to adjourn.",
  "We uncovered further irregularities.",
  "I propose a formal inquiry.",
  "Your credentials raise questions.",
  "Consider this a trial appointment.",
  "We monitor the premises.",
  "Expect more paperwork.",
  "Your complaint amused us.",
  "Who authorized this gathering?",
  "Nobody expected your participation.",
  "We amended the regulations.",
  "Your objection complicates the paperwork.",
  "Someone forgot the deputy.",
  "Your presence complicates matters.",
  "Point of order.",
  "I second the motion.",
  "Objection noted.",
  "The motion carries.",
  "The motion fails.",
  "We lack a quorum.",
  "I demand a recount.",
  "All those opposed?",
  "I appeal the ruling.",
  "I relinquish the floor.",
  "The floor recognizes Gerald.",
  "I move to strike that remark.",
  "I abstain.",
  "Enter my objection into the minutes.",
  "Who seconded that?",
  "I nominate myself.",
  "I withdraw my motion.",
  "Let the record reflect my displeasure.",
  "I propose a recess.",
  "I rise in opposition.",
  "The motion lacks a second.",
  "Suspend the rules.",
  "I demand recognition.",
  "Strike that from the record.",
  "Unfinished business.",
  "I move to censure Gerald.",
  "Order in the chamber.",
  "We require a secret ballot.",
  "I nominate the biscuit.",
  "I move to extend the debate.",
  "No further discussion.",
  "Meeting adjourned.",
  "Objection, Your Honor.",
  "I plead innocent.",
  "The defense rests.",
  "Call your next witness.",
  "I invoke my right to silence.",
  "Sustained.",
  "Overruled.",
  "I contest the charges.",
  "Define misconduct.",
  "Exhibit A.",
  "The witness contradicts himself.",
  "Consider the circumstances.",
  "I request immunity.",
  "My client denies everything.",
  "I demand a fair trial.",
  "The allegations lack merit.",
  "I refuse to implicate Gerald.",
  "I withdraw my testimony.",
  "I question the witness's credibility.",
  "My attorney advises silence.",
  "I acted within my rights.",
  "The prosecution exaggerates.",
  "I request a mistrial.",
  "I decline to speculate.",
  "The plaintiff seeks damages.",
  "I demand restitution.",
  "I object to this line of questioning.",
  "I acknowledge the incident.",
  "I dispute the timeline.",
  "I request clemency.",
  "My client acted in good faith.",
  "The evidence suggests otherwise.",
  "I entered through the usual door.",
  "For science.",
  "I question the hypothesis.",
  "Nobody anticipated this outcome.",
  "I conducted an experiment.",
  "The data troubles me.",
  "I reject your findings.",
  "Further experimentation may prove unwise.",
  "I volunteer as a test subject.",
  "I question your methodology.",
  "I propose a different approach.",
  "Nobody accounted for Gerald.",
  "A fascinating development.",
  "I detected a disturbance.",
  "The experiment took an unexpected turn.",
  "An anomaly.",
  "I discovered something in the cupboard.",
  "I shall publish my findings.",
  "I neglected the safety protocols.",
  "Observe from a distance.",
  "We encountered resistance.",
  "I refuse to disclose my methodology.",
  "I question the integrity of the data.",
  "I attribute this to gravity.",
  "An unprecedented discovery.",
  "Science demands sacrifices.",
  "Maintain your cover.",
  "The eagle has landed.",
  "Destroy this message.",
  "I suspect a double agent.",
  "Proceed to the rendezvous.",
  "The mission continues.",
  "Activate the contingency plan.",
  "I require a disguise.",
  "Memorize the password.",
  "I work for an unnamed organization.",
  "Abort the mission.",
  "Our agent awaits instructions.",
  "Do not acknowledge me.",
  "Await my signal.",
  "I refuse to identify my source.",
  "Assume a false identity.",
  "Our informant disappeared.",
  "The disguise fooled nobody.",
  "Consider me an independent operative.",
  "I suspect treachery.",
  "The extraction went poorly.",
  "Do not compromise my position.",
  "I demand diplomatic immunity.",
  "Nobody searches the knitting basket.",
  "I carry sensitive information.",
  "My instructions prohibit disclosure.",
  "Maintain plausible deniability.",
  "This conversation never happened.",
  "Absolutely irregular.",
  "I brought refreshments.",
  "I reject adulthood.",
  "Gerald started it.",
  "I object to the entire afternoon.",
  "Return my dignity.",
  "I choose the peculiar option.",
  "No sudden enthusiasm.",
  "My intentions exceed my abilities.",
  "Nobody warned the rabbit.",
  "I came for the refreshments.",
  "I refuse further character development.",
  "Observe my little accomplishments.",
  "Put Gerald back.",
  "I question your commitment to coziness.",
  "I reject your interpretation of events.",
  "This concludes my contribution to humanity.",
  "I anticipated more grandeur.",
  "An incident of considerable importance.",
  "Consider the implications.",
  "I intend to flourish.",
  "Please respect the little paws.",
  "I decline this particular adventure.",
  "Who invited reality?",
  "I shall pursue other interests.",
  "I object to unnecessary pants.",
  "I demand custody of the leftovers.",
  "My enthusiasm frightens the committee.",
  "Another unfortunate development.",
  "The world can wait.",
  "My little empire.",
  "Concerning developments.",
  "Gerald, explain yourself.",
  "Permit me my eccentricities.",
  "I shall remain peculiar.",
  "Let the mischief commence.",
  "I know something you don't."
]);
function createCaptionRotation(dictionary=MEME_DICTIONARY,random=Math.random){
  let remaining=[],last;
  return function nextCaption(){
    if(!remaining.length){
      remaining=dictionary.slice();
      for(let i=remaining.length-1;i>0;i--){
        const j=Math.floor(random()*(i+1));
        [remaining[i],remaining[j]]=[remaining[j],remaining[i]];
      }
      // Avoid a repeat across the boundary between complete rotations.
      if(remaining.length>1&&remaining[remaining.length-1]===last){
        [remaining[0],remaining[remaining.length-1]]=[remaining[remaining.length-1],remaining[0]];
      }
    }
    last=remaining.pop();
    return last;
  };
}
const nextDictionaryCaption=createCaptionRotation();
function generateMemeCaption(){return nextDictionaryCaption()}
function captionForAsset(){return generateMemeCaption()}
/* END MEME DICTIONARY */
const pool=m=>ASSETS.filter(a=>m==="all"||a.mood===m);
const find=id=>ASSETS.find(a=>a.id===id)||ASSETS[0];
const opt=(sel,a)=>{let o=document.createElement("option");o.value=a.id;o.textContent=a.name;sel.append(o)};
for(const a of ASSETS){opt($("pose"),a);opt($("pose2"),a)}
function different(m,id){const p=pool(m).filter(a=>a.id!==id);return pick(p.length?p:pool(m).length?pool(m):ASSETS)}
function status(t){$("status").textContent=t}
const cache=new Map();
function load(a){if(cache.has(a.src)){const old=cache.get(a.src);cache.delete(a.src);cache.set(a.src,old);return old}const p=new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(Error("Could not load "+a.name));im.src=a.src});cache.set(a.src,p);while(cache.size>4)cache.delete(cache.keys().next().value);p.catch(()=>{if(cache.get(a.src)===p)cache.delete(a.src)});return p}

// Legacy procedural scene definitions; all caption choices use the curated dictionary.
const SCENES=[{"id":"biscuit","name":"The biscuit theft","mood":"embarrassed","prop":"biscuit","pose":"guilt"},{"id":"yarn","name":"Yarn acquisition incident","mood":"unhinged","prop":"yarn","pose":"ecstatic"},{"id":"tea","name":"The teacup tower","mood":"dorky","prop":"cups","pose":"wobble"},{"id":"paperclip","name":"A very small grudge","mood":"sinister","prop":"clip","pose":"scheme"},{"id":"blanket","name":"The blanket burrow","mood":"cozy","prop":"blanket","pose":"sleep"},{"id":"books","name":"The midnight footnote","mood":"unhinged","prop":"books","pose":"ecstatic"},{"id":"toast","name":"Toast emergency","mood":"embarrassed","prop":"toast","pose":"panic"},{"id":"hat","name":"The hat catastrophe","mood":"dorky","prop":"hat","pose":"wobble"},{"id":"cake","name":"Cake evidence","mood":"embarrassed","prop":"cake","pose":"guilt"},{"id":"lamp","name":"The lamplight vigil","mood":"cozy","prop":"lamp","pose":"sleep"},{"id":"jam","name":"The jam catastrophe","mood":"embarrassed","prop":"jam","pose":"guilt"},{"id":"sock","name":"The sock mystery","mood":"dorky","prop":"sock","pose":"wobble"}];
const SCENE_PAIRS=[{"a":"blanket","b":"books"},{"a":"tea","b":"toast"},{"a":"blanket","b":"yarn"},{"a":"biscuit","b":"cake"},{"a":"lamp","b":"paperclip"},{"a":"sock","b":"hat"}];
const sceneBy=id=>SCENES.find(s=>s.id===id)||SCENES[0];
function seed32(){return (Math.random()*4294967296)>>>0}
function rng(seed){return ()=>{seed=(seed+0x6D2B79F5)|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296}}
const palettes=[["#54424d","#a29a9d","#d0bdac"],["#413639","#777079","#b8a7af"],["#7a402a","#cc8849","#e9bd80"],["#403332","#927463","#d3ac8c"],["#35363b","#74777a","#b1a8b2"],["#584354","#ac7899","#dec0c8"],["#3c4434","#86916e","#c1c4a4"]];
function ellipse(c,x,y,rx,ry,rot=0){c.beginPath();c.ellipse(x,y,rx,ry,rot,0,Math.PI*2)}
function wool(c,x,y,rx,ry,color,seed,tilt=0,fibres=650){
 const r=rng(seed);c.save();c.translate(x,y);c.rotate(tilt);ellipse(c,0,0,rx,ry);const g=c.createRadialGradient(-rx*.35,-ry*.45,rx*.06,0,0,Math.max(rx,ry)*1.2);g.addColorStop(0,color[1]);g.addColorStop(.65,color[0]);g.addColorStop(1,"#1a111a");c.fillStyle=g;c.fill();
 // Fibres are generated individually, following the radial nap; they extend
 // beyond the silhouette, with dark roots and warm rim-light highlights.
 c.lineCap="round";
 for(let i=0;i<fibres;i++){const a=r()*Math.PI*2,d=Math.sqrt(r())*1.02,px=Math.cos(a)*rx*d,py=Math.sin(a)*ry*d,L=(4+r()*25)*(rx/170+.38),aa=a+(r()-.5)*2.3;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(aa+.5)*L*.65,py+Math.sin(aa+.5)*L*.65,px+Math.cos(aa)*L,py+Math.sin(aa)*L);c.strokeStyle=color[r()<.22?2:r()<.5?1:0];c.globalAlpha=.26+r()*.55;c.lineWidth=.6+r()*1.8;c.stroke()}
 c.globalAlpha=1;c.restore();
}
function stitched(c,x,y,rx,ry){c.save();c.strokeStyle="#c1a37c";c.lineWidth=2.5;c.setLineDash([5,7]);ellipse(c,x,y,rx,ry);c.stroke();c.restore()}
function eye(c,x,y,rx,ry,pupil,lookX,lookY,button=false){
 c.save();ellipse(c,x,y,rx+4,ry+4);c.fillStyle="#33232a";c.fill();const g=c.createRadialGradient(x-rx*.3,y-ry*.4,2,x,y,Math.max(rx,ry)*1.05);g.addColorStop(0,"#fff7d7");g.addColorStop(.7,button?"#ac807f":"#d7c5a2");g.addColorStop(1,"#70584b");ellipse(c,x,y,rx,ry);c.fillStyle=g;c.fill();
 if(button){c.fillStyle="#2f1c26";for(const dx of [-8,8])for(const dy of [-8,8]){ellipse(c,x+dx,y+dy,4,4);c.fill()}c.strokeStyle="#ddc6a3";c.lineWidth=3;c.beginPath();c.moveTo(x-8,y-8);c.lineTo(x+8,y+8);c.moveTo(x+8,y-8);c.lineTo(x-8,y+8);c.stroke()}
 else{ellipse(c,x+lookX,y+lookY,pupil,pupil*1.08);c.fillStyle="#19131b";c.fill();ellipse(c,x+lookX-pupil*.32,y+lookY-pupil*.38,pupil*.24,pupil*.24);c.fillStyle="#fff6df";c.fill()}c.restore();
}
function shape(c,fill,stroke,points){c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=3;c.stroke()}}

/* Tactile set renderer v2. Native Canvas 2D, deterministic, no external set images.
 * Key light, material gradients, contact shadows and cast shadows share one scene rig.
 * Every prop is rendered at its actual support plane; contact marks remain behind it.
 */
function setRig(scene,seed){
 const moon=scene.prop==="books"||scene.prop==="blanket";
 return {moon,x:scene.prop==="lamp"?690:moon?210:770,y:scene.prop==="lamp"?355:moon?135:170,dx:moon?1:-1,
   key:moon?"#bfd5ee":"#ffcf8d",fill:moon?"#c0b6ad":"#cf9f79",
   dark:"#24191d",seed};
}
function tint(hex,other,t){
 const a=parseInt(hex.slice(1),16),b=parseInt(other.slice(1),16),k=Math.max(0,Math.min(1,t));
 return "rgb("+[16,8,0].map(i=>Math.round(((a>>i)&255)*(1-k)+((b>>i)&255)*k)).join(",")+")";
}
function material(c,rig,x,y,w,h,col,type="clay"){
 const warm=rig.dx<0?1:0;
 const g=c.createLinearGradient(x+(warm?w:0),y,x+(warm?0:w),y+h*.72);
 const shine=type==="metal"?.68:type==="glaze"?.48:.26;
 g.addColorStop(0,tint(col,rig.key,shine));
 g.addColorStop(.17,tint(col,rig.key,shine*.55));
 g.addColorStop(.37,col);
 if(type==="metal"){g.addColorStop(.48,tint(col,"#24191d",.50));g.addColorStop(.62,tint(col,rig.key,.36))}
 g.addColorStop(.80,tint(col,rig.dark,.27));g.addColorStop(1,tint(col,rig.dark,.62));
 return g;
}
function oval(c,x,y,rx,ry,fill,rot=0){ellipse(c,x,y,rx,ry,rot);c.fillStyle=fill;c.fill()}
function rounded(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function shadow(c,rig,x,y,rx,ry,height=70){
 c.save();
 // Directional penumbra, progressively longer and softer with object height.
 const spread= Math.min(31,6+height*.085),offset=Math.min(120,12+height*.33);
 c.shadowColor="rgba(15,10,8,.43)";c.shadowBlur=spread;c.shadowOffsetX=rig.dx*offset;c.shadowOffsetY=8+height*.035;
 oval(c,x,y,rx*.88,Math.max(2,ry*.7),"rgba(15,10,8,.24)",rig.dx*.08);
 c.shadowBlur=0;c.shadowOffsetX=0;c.shadowOffsetY=0;
 // Narrow occlusion pinch, independent from the directional penumbra.
 c.shadowColor="rgba(15,10,8,.75)";c.shadowBlur=1.6;
 oval(c,x,y,rx*.76,Math.max(1.5,ry*.29),"rgba(15,10,8,.75)");
 c.restore();
}
function dust(c,r,x,y,w,h,n,mode="clay"){
 c.save();c.lineCap="round";
 for(let i=0;i<n;i++){
  const xx=x+r()*w,yy=y+r()*h;
  c.globalAlpha=.035+r()*.13;c.fillStyle=i%3?"#261913":"#ffe7c3";
  if(mode==="wood"||mode==="paper"||mode==="cloth"){
   c.strokeStyle=c.fillStyle;c.lineWidth=.4+r()*1.5;c.beginPath();c.moveTo(xx,yy);
   c.lineTo(xx+(mode==="wood"?4+r()*36:1+r()*5),yy+(r()-.5)*(mode==="cloth"?8:2));c.stroke();
  }else{oval(c,xx,yy,.35+r()*1.9,.3+r()*1.3,c.fillStyle,r()*3)}
 }
 c.restore();
}
function solid(c,rig,r,x,y,w,h,col,rad=10,type="clay",depth=6){
 c.save();
 rounded(c,x,y+depth,w,h,rad);c.fillStyle=tint(col,rig.dark,.62);c.fill();
 rounded(c,x,y,w,h,rad);c.fillStyle=material(c,rig,x,y,w,h,col,type);c.fill();
 c.save();c.clip();dust(c,r,x,y,w,h,Math.min(230,Math.ceil(w*h/150)),type);c.restore();
 rounded(c,x,y,w,h,rad);c.strokeStyle=tint(col,rig.dark,.36);c.lineWidth=1.2;c.stroke();
 c.strokeStyle=tint(col,rig.key,.58);c.lineWidth=1.65;c.beginPath();
 c.moveTo(x+rad,y+2);c.quadraticCurveTo(x+w*.48,y-1,x+w-rad,y+2);c.stroke();
 c.restore();
}
function glazedCup(c,rig,r,x,y,s,col,angle=0){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
 // Handle is a separate curved ceramic tube, not a flat outline.
 c.lineCap="round";c.lineWidth=15;c.strokeStyle=tint(col,rig.dark,.50);
 c.beginPath();c.ellipse(48,-1,26,29,0,-1.48,1.48);c.stroke();
 c.lineWidth=9;c.strokeStyle=material(c,rig,50,-30,28,60,col,"glaze");c.stroke();
 c.lineWidth=2;c.strokeStyle=tint(col,rig.key,.70);c.stroke();
 oval(c,0,39,39,9,tint(col,rig.dark,.50));
 c.beginPath();c.moveTo(-49,-28);c.bezierCurveTo(-48,-2,-44,29,-35,39);
 c.quadraticCurveTo(0,49,35,39);c.bezierCurveTo(45,28,48,-2,49,-28);c.closePath();
 c.fillStyle=material(c,rig,-49,-28,98,75,col,"glaze");c.fill();
 c.save();c.clip();dust(c,r,-50,-30,100,75,95);c.restore();
 oval(c,0,-28,49,13,tint(col,rig.key,.62));oval(c,0,-27,43,9,tint(col,rig.dark,.57));
 const tea=c.createLinearGradient(-39,-31,39,-19);tea.addColorStop(0,"#39221b");tea.addColorStop(.65,"#6c3823");tea.addColorStop(1,"#a16a36");
 oval(c,0,-25,40,6,tea);c.strokeStyle="#f8c98a88";c.lineWidth=1.5;c.beginPath();c.ellipse(0,-26,35,4,0,3.8,5.6);c.stroke();
 // A dull glaze scuff and a narrow specular rim from the same key.
 c.strokeStyle=tint(col,rig.key,.75);c.lineWidth=3;c.beginPath();
 const side=-rig.dx*32;c.moveTo(side,-13);c.quadraticCurveTo(side+3,3,side*.85,19);c.stroke();
 c.restore();
}
function plate(c,rig,r,x,y,rx,ry){
 shadow(c,rig,x,y+3,rx,ry,12);oval(c,x,y,rx,ry,tint("#a9a28d",rig.dark,.44));
 oval(c,x,y-4,rx,ry,material(c,rig,x-rx,y-ry,rx*2,ry*2,"#c1b89f","glaze"));
 oval(c,x,y-4,rx*.79,ry*.66,tint("#b9b39c",rig.dark,.12));
 c.strokeStyle=tint("#c1b89f",rig.key,.65);c.lineWidth=2;ellipse(c,x,y-4,rx*.94,ry*.83);c.stroke();
}
function cookie(c,rig,r,x,y,rx,ry){
 oval(c,x,y+6,rx,ry,tint("#9e6335",rig.dark,.45),-.12);
 c.beginPath();for(let j=0;j<=26;j++){const a=j/26*Math.PI*2,k=.91+r()*.13,xx=x+Math.cos(a)*rx*k,yy=y+Math.sin(a)*ry*k;j?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.closePath();
 c.fillStyle=material(c,rig,x-rx,y-ry,rx*2,ry*2,"#b87b3d");c.fill();
 c.save();c.clip();dust(c,r,x-rx,y-ry,rx*2,ry*2,145);for(let j=0;j<16;j++){
 const a=r()*Math.PI*2,d=Math.sqrt(r())*.76,xx=x+Math.cos(a)*rx*d,yy=y+Math.sin(a)*ry*d,rr=2+r()*5;
 oval(c,xx,yy+1,rr,rr*.65,"#553322");oval(c,xx-1,yy-1,rr*.7,rr*.4,"#825235");
 }c.restore();
}
function yarnBall(c,rig,r,x,y,rx,ry,col){
 oval(c,x,y,rx,ry,material(c,rig,x-rx,y-ry,rx*2,ry*2,col,"cloth"));
 c.save();ellipse(c,x,y,rx,ry);c.clip();c.lineCap="round";
 for(let j=0;j<30;j++){
 const a=-.9+(j%3)*.78,off=(j%10-4.5)*7;
 c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(-rx-8,off);
 c.quadraticCurveTo(0,off-18-r()*8,rx+8,off+3);c.strokeStyle=tint(col,rig.dark,.47);c.lineWidth=6;c.stroke();
 c.strokeStyle=tint(col,rig.key,.24);c.lineWidth=2.4;c.translate(0,-1);c.stroke();c.restore()
 }
 dust(c,r,x-rx,y-ry,rx*2,ry*2,160,"cloth");c.restore();
}
function fabric(c,rig,r,x,y,w,h,col,folds=8){
 c.save();c.beginPath();c.moveTo(x+8,y+8);c.quadraticCurveTo(x+w*.45,y-15,x+w-10,y+8);c.quadraticCurveTo(x+w+12,y+h*.5,x+w-7,y+h-8);c.quadraticCurveTo(x+w*.5,y+h+18,x+10,y+h-3);c.quadraticCurveTo(x-8,y+h*.5,x+8,y+8);c.closePath();
 c.fillStyle=material(c,rig,x,y,w,h,col,"cloth");c.fill();c.clip();
 for(let j=0;j<folds;j++){const xx=x+j*w/(folds-1),fw=w/folds*.68,g=c.createLinearGradient(xx-fw,y,xx+fw,y);g.addColorStop(0,"#0000");g.addColorStop(.43,"#24131d77");g.addColorStop(.63,"#ffdda544");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(xx-fw,y,fw*2,h)}
 dust(c,r,x,y,w,h,470,"cloth");c.restore();
}
function setBackground(c,scene,rig,r){
 const g=c.createLinearGradient(0,0,0,600);g.addColorStop(0,rig.moon?"#282d3a":"#30242b");g.addColorStop(.64,rig.moon?"#4b5057":"#70564a");g.addColorStop(1,"#322329");c.fillStyle=g;c.fillRect(0,0,960,800);
 // Plaster relief: small fibers, pits and overlapping trowel marks.
 dust(c,r,0,0,960,590,1900,"paper");
 for(let i=0;i<64;i++){const x=r()*960,y=r()*580;c.strokeStyle=i%2?"#d9b18b12":"#21171d19";c.lineWidth=1+r()*4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+14,y-3,x+25+r()*45,y+r()*8);c.stroke()}
 const halo=c.createRadialGradient(rig.x,rig.y,14,rig.x,rig.y,620);halo.addColorStop(0,rig.moon?"#acc9ee63":"#ffcb8269");halo.addColorStop(.5,rig.moon?"#91abc323":"#ffc07625");halo.addColorStop(1,"#0000");c.fillStyle=halo;c.fillRect(0,0,960,590);
 // Back edge of the table: dark join, raised bevel, perspective-spaced planks.
 const table=c.createLinearGradient(0,590,0,800);table.addColorStop(0,"#4a3026");table.addColorStop(.22,"#76513a");table.addColorStop(1,"#3f2926");c.fillStyle=table;c.fillRect(0,590,960,210);
 c.fillStyle="#1b1319";c.fillRect(0,587,960,5);c.fillStyle=rig.moon?"#938a83":"#b78a56";c.fillRect(0,592,960,2);
 const breaks=[608,630,663,711,778];
 for(const y of breaks){c.fillStyle="#23171b";c.fillRect(0,y,960,3);c.fillStyle="#d4a37337";c.fillRect(0,y+3,960,1.5)}
 dust(c,r,0,598,960,202,850,"wood");
 for(let k=0;k<9;k++){const x=r()*960,y=602+r()*190,rx=8+r()*23,ry=2+r()*5;for(let j=0;j<3;j++){c.strokeStyle="#24161948";c.lineWidth=.9;ellipse(c,x,y,rx+j*5,ry+j*1.4,-.03);c.stroke()}}
 const pool=c.createRadialGradient(rig.x,630,12,rig.x,630,460);pool.addColorStop(0,rig.moon?"#bbd5ee39":"#ffc47c55");pool.addColorStop(1,"#0000");c.fillStyle=pool;c.fillRect(0,590,960,210);
}
function prop(c,kind,r,rig){
 const x=690,y=658;c.save();
 if(kind==="cups"){
  shadow(c,rig,x,708,68,15,265);
  for(let i=0;i<4;i++){const s=.95-i*.065,xx=x+(i%2?10:-9),yy=669-i*61;
   if(i)shadow(c,rig,xx,yy+35*s,37*s,7,13);
   glazedCup(c,rig,r,xx,yy,s,["#aa785a","#786c87","#9a594e","#bdaa7a"][i],i%2?.075:-.065)}
 }
 if(kind==="biscuit"||kind==="cake"){
  plate(c,rig,r,x,727,124,25);
  if(kind==="biscuit"){for(let i=0;i<3;i++){const xx=x-39+i*31,yy=690-i*13;shadow(c,rig,xx,yy+15,52,8,14);cookie(c,rig,r,xx,yy,60,27)}}
  else{
   shadow(c,rig,x,712,78,12,120);
   solid(c,rig,r,x-77,603,154,107,"#a16d4d",8,"clay",7);
   solid(c,rig,r,x-77,601,154,30,"#e6c0a2",10,"glaze",3);
   solid(c,rig,r,x-75,654,150,13,"#e0b69c",3,"glaze",2);
   // A deep, torn wedge, with a lit exposed crumb face.
   shape(c,tint("#795039",rig.dark,.53),null,[[x+20,602],[x+78,603],[x+78,709],[x+48,691],[x+39,645],[x+18,634]]);
   c.save();c.clip();dust(c,r,x+20,603,59,108,95);c.restore();
   for(let i=0;i<7;i++){const xx=x-63+i*17,yy=621+r()*8;oval(c,xx,yy,6,2.7,"#8c4c3d")}
  }
  for(let i=0;i<18;i++){const xx=x-117+r()*224,yy=738+r()*27,rx=1.7+r()*4;shadow(c,rig,xx,yy+1,rx,2,2);oval(c,xx,yy,rx,1+r()*2,tint("#bc8652",rig.key,.22))}
 }
 if(kind==="yarn"){
  for(let row=2;row>=0;row--)for(let i=0;i<(row===2?1:3);i++){
   const xx=563+i*105+(row===2?100:0)+r()*9,yy=685-row*73,rx=49,ry=43;
   shadow(c,rig,xx,yy+ry-2,rx,11,row?22:80);yarnBall(c,rig,r,xx,yy,rx,ry,["#955d74","#c18b45","#696d52","#94758d"][(i+row)%4])
  }
  c.lineCap="round";c.beginPath();c.moveTo(620,723);c.bezierCurveTo(520,778,816,747,705,778);c.strokeStyle="#35241e88";c.lineWidth=6;c.stroke();c.strokeStyle=rig.moon?"#b3aba0":"#c6a27a";c.lineWidth=3;c.stroke()
 }
 if(kind==="books"){
  shadow(c,rig,x,721,112,16,270);
  for(let i=0;i<6;i++){c.save();c.translate(x+(i%2?12:-9),696-i*42);c.rotate((r()-.5)*.12);
   const co=["#73384c","#535c44","#755345","#66556e"][i%4];if(i)shadow(c,rig,0,20,100,5,12);
   solid(c,rig,r,-111,-23,222,38,co,5,"cloth",6);
   solid(c,rig,r,-89,-15,190,25,"#d8b78a",2,"paper",2);
   c.strokeStyle="#6f523c6b";c.lineWidth=.8;for(let j=0;j<10;j++){c.beginPath();c.moveTo(-86,-13+j*2.2);c.lineTo(97,-13+j*2.2+(r()-.5)*1.8);c.stroke()}
   solid(c,rig,r,-113,-24,226,7,co,2,"cloth",2);solid(c,rig,r,-113,12,226,6,co,2,"cloth",2);c.restore()
  }
 }
 if(kind==="clip"){
  shadow(c,rig,x-34,724,37,7,86);c.save();c.translate(x-40,650);c.rotate(.28);
  c.beginPath();c.moveTo(-5,64);c.lineTo(-5,-42);c.quadraticCurveTo(-5,-68,18,-68);c.quadraticCurveTo(43,-68,43,-42);c.lineTo(43,47);c.quadraticCurveTo(43,75,17,75);c.quadraticCurveTo(-10,75,-10,47);c.lineTo(-10,-27);
  c.lineCap="round";c.lineJoin="round";c.strokeStyle="#3e302c";c.lineWidth=14;c.stroke();c.strokeStyle=material(c,rig,-15,-70,65,145,"#9e9c8c","metal");c.lineWidth=10;c.stroke();c.strokeStyle=tint("#b9b2a0",rig.key,.62);c.lineWidth=1.8;c.stroke();c.restore()
 }
 if(kind==="blanket"){shadow(c,rig,365,735,235,28,60);fabric(c,rig,r,100,520,520,220,"#826275",9);c.strokeStyle="#d2aa8a";c.lineWidth=1.6;c.setLineDash([4,6]);c.beginPath();c.moveTo(120,715);c.quadraticCurveTo(320,746,600,716);c.stroke();c.setLineDash([])}
 if(kind==="toast"){
  shadow(c,rig,x,729,102,19,150);solid(c,rig,r,590,600,205,117,"#8c8377",22,"metal",12);
  solid(c,rig,r,604,589,176,24,"#a5a091",9,"metal",3);oval(c,691,600,66,7,"#21191a");
  // Lumpy scorched bread, with pores and a caramelized rim.
  solid(c,rig,r,637,518,91,91,"#67412a",21,"clay",6);solid(c,rig,r,645,527,75,69,"#302823",14,"clay",1);
  for(let i=0;i<3;i++){const xx=653+i*24; c.beginPath();c.moveTo(xx,526);c.bezierCurveTo(xx-43,478,xx+32,456,xx-6,391);c.strokeStyle="#b9a79a35";c.lineWidth=10+i*3;c.stroke()}
  solid(c,rig,r,758,636,20,13,"#785045",4,"metal",2);
 }
 if(kind==="hat"){
  // The hat rests on the head, not on the table. Its pinch follows the brim.
  shadow(c,rig,365,253,80,12,15);c.translate(365,239);c.rotate(-.17);
  solid(c,rig,r,-50,-82,102,92,"#593243",14,"cloth",4);
  oval(c,1,17,87,18,tint("#593243",rig.dark,.6));
  oval(c,1,13,87,17,material(c,rig,-86,-4,174,34,"#593243","cloth"));
  solid(c,rig,r,-50,-7,102,12,"#b78e59",3,"cloth",2);
 }
 if(kind==="lamp"){
  shadow(c,rig,x,716,82,15,300);oval(c,x,711,82,16,tint("#9d8159",rig.dark,.5));
  oval(c,x,704,80,14,material(c,rig,x-80,690,160,28,"#a98a61","metal"));
  solid(c,rig,r,x-9,413,18,291,"#a98a61",6,"metal",3);
  c.beginPath();c.moveTo(x-56,278);c.quadraticCurveTo(x,267,x+56,278);c.lineTo(x+103,432);c.quadraticCurveTo(x,450,x-103,432);c.closePath();
  const g=c.createLinearGradient(x-103,0,x+103,0);g.addColorStop(0,"#845b39");g.addColorStop(.38,"#e2af61");g.addColorStop(.59,"#ffe1a0");g.addColorStop(1,"#aa7142");c.fillStyle=g;c.fill();c.save();c.clip();dust(c,r,x-104,270,208,172,190,"paper");c.restore();
  for(let i=-4;i<=4;i++){c.strokeStyle="#74502f66";c.lineWidth=2;c.beginPath();c.moveTo(x+i*13,279);c.lineTo(x+i*23,434);c.stroke()}
  oval(c,x,434,101,9,"#e8b86f");oval(c,x,435,85,5,"#fce3a0");
 }
 if(kind==="jam"){
  for(let i=0;i<13;i++){const xx=x-65+r()*136,yy=718+r()*28;oval(c,xx,yy,5+r()*10,3+r()*5,"#58253e");oval(c,xx-1,yy-1,2+r()*4,1.2,"#bc6a7955")}
  shadow(c,rig,x,710,62,12,145);
  solid(c,rig,r,x-63,574,126,130,"#722b4c",24,"glaze",6);
  solid(c,rig,r,x-69,566,138,27,"#b99a74",8,"metal",4);
  for(let i=0;i<20;i++){c.fillStyle="#63473155";c.fillRect(x-62+i*6.3,570,1,16)}
  solid(c,rig,r,x-51,621,102,54,"#e1c7a5",3,"paper",1);c.fillStyle="#3a2527";c.font="bold 22px Georgia";c.textAlign="center";c.fillText("JAM",x,655);
  c.strokeStyle="#fbd6b969";c.lineWidth=3;c.beginPath();c.moveTo(x-rig.dx*48,600);c.lineTo(x-rig.dx*45,614);c.stroke()
 }
 if(kind==="sock"){shadow(c,rig,x-9,721,62,14,40);c.save();c.translate(x-15,650);c.rotate(-.27);fabric(c,rig,r,-31,-95,62,130,"#9b7186",5);fabric(c,rig,r,-31,15,116,55,"#9b7186",5);for(let i=0;i<4;i++){c.fillStyle="#d4b08a";c.fillRect(-27,-87+i*12,54,3)}c.restore()}
 c.restore()
}
let anatomyLoad=null;const renderedScenes=new Map();
function ensureAnatomy(){if(window.SnugAnatomy)return Promise.resolve(window.SnugAnatomy);if(!anatomyLoad)anatomyLoad=import("/monster-memes/anatomy-renderer.js?v=photo-r1").then(()=>{if(!window.SnugAnatomy)throw Error("Anatomy compositor did not initialize.");return window.SnugAnatomy}).catch(e=>{anatomyLoad=null;throw e});return anatomyLoad}
function cachedScene(scene,identity,variation){const key=[scene.id,identity,variation].join("|");if(renderedScenes.has(key)){const p=renderedScenes.get(key);renderedScenes.delete(key);renderedScenes.set(key,p);return p}const p=drawProcedural(scene,identity,variation);renderedScenes.set(key,p);p.then(c=>{if(c.dataset.anatomy!=="photographic"&&renderedScenes.get(key)===p)renderedScenes.delete(key)}).catch(()=>{if(renderedScenes.get(key)===p)renderedScenes.delete(key)});while(renderedScenes.size>4)renderedScenes.delete(renderedScenes.keys().next().value);return p}
async function drawProcedural(scene,identity,variation){
 const canvas=document.createElement("canvas");canvas.width=960;canvas.height=800;const c=canvas.getContext("2d"),r=rng(identity),v=rng(variation),color=palettes[Math.floor(r()*palettes.length)],kind=Math.floor(r()*4),headX=365+(v()-.5)*50,headY=340+(v()-.5)*40,rx=165+r()*43,ry=151+r()*40;
 const rig=setRig(scene,variation),setRandom=rng((variation^0x79a81b3d)>>>0),propRandom=()=>rng((variation^0xb47c92e1)>>>0);setBackground(c,scene,rig,setRandom);
 // Render the photographic kit on an independent transparent buffer so a
 // failed load cannot leave partial anatomy in the fallback picture.
 try{const renderer=await ensureAnatomy();const layer=document.createElement("canvas");layer.width=960;layer.height=800;
 if(await renderer.draw(layer.getContext("2d"),scene,identity,variation)){shadow(c,rig,scene.pose==="scheme"?190:365,746,128,21,120);c.drawImage(layer,0,0);prop(c,scene.prop,propRandom(),rig);const framed=document.createElement("canvas");framed.width=960;framed.height=800;framed.getContext("2d").drawImage(canvas,85,145,786,655,0,0,960,800);framed.dataset.anatomy="photographic";return framed}}catch(err){console.warn("Photographic anatomy unavailable; using the earlier illustrated renderer.",err)}
 canvas.dataset.anatomy="illustrated";
 shadow(c,rig,365,750,190,23,150);
 const tilt=scene.pose==="wobble"?(v()<.5?-.22:.22):scene.pose==="scheme"?-.1:scene.pose==="sleep"?.14:(v()-.5)*.18;
 const seeds=Array.from({length:9},()=>Math.floor(r()*4294967296));
 wool(c,365,575,190,190,color,seeds[0],tilt,850);
 if(kind===0||kind===1){wool(c,headX-rx*.77,headY-ry*.83,53,117,color,seeds[1],-.42,420);wool(c,headX+rx*.8,headY-ry*.8,57,105,color,seeds[2],.48,430)}
 else{wool(c,headX-rx*.87,headY-ry*.68,60,91,color,seeds[1],-.65,450);wool(c,headX+rx*.87,headY-ry*.62,61,89,color,seeds[2],.62,430)}
 wool(c,headX,headY,rx,ry,color,seeds[3],tilt,1500);
 const raised=["ecstatic","panic","wobble"].includes(scene.pose);wool(c,175,raised?385:606,63,96,color,seeds[4],raised?-.6:-.25,400);wool(c,555,raised?410:590,65,97,color,seeds[5],raised?.7:.2,420);
 wool(c,270,719,80,39,color,seeds[6],-.12,300);wool(c,464,719,83,40,color,seeds[7],.15,300);stitched(c,365,599,38,52);
 c.save();c.translate(headX,headY);c.rotate(tilt);
 const ex=rx*.48,ey=-ry*.17,sz=43+r()*15,look=scene.pose==="scheme"?12:scene.pose==="guilt"?14:scene.pose==="wobble"?-8:0;
 eye(c,-ex,ey,sz,sz*(scene.pose==="sleep"?.43:1.05),14+r()*9,look,scene.pose==="guilt"?9:0,kind===3);eye(c,ex,ey-7,sz*.86,sz*(scene.pose==="sleep"?.43:.94),13+r()*8,look+(kind===1?9:-4),scene.pose==="guilt"?8:0,false);
 c.strokeStyle="#2b1926";c.lineWidth=12;c.lineCap="round";for(const side of [-1,1]){c.beginPath();c.moveTo(side*ex-35,ey-60+(scene.pose==="scheme"?side*13:0));c.lineTo(side*ex+35,ey-57+(scene.pose==="scheme"?-side*13:scene.pose==="panic"?-14:0));c.stroke()}
 const open=scene.pose==="ecstatic"||scene.pose==="panic";const mouthH=open?61:scene.pose==="sleep"?12:26;
 ellipse(c,4,ry*.41,open?85:62,mouthH,0);c.fillStyle="#28171d";c.fill();
 if(open){ellipse(c,13,ry*.48,43,23,.2);c.fillStyle="#a46677";c.fill()}
 if(scene.pose!=="sleep"){for(const xx of [-38,36])shape(c,"#e5cfaa","#8c785f",[[xx-12,ry*.41-mouthH+9],[xx+11,ry*.41-mouthH+9],[xx,ry*.41-mouthH+37]])}
 ellipse(c,0,ry*.06,25,18);c.fillStyle="#785268";c.fill();c.restore();
 if(scene.prop==="biscuit"||scene.prop==="cake"||scene.prop==="jam"){c.fillStyle=scene.prop==="jam"?"#8d345b":scene.prop==="cake"?"#edc8b5":"#c18a4e";for(let i=0;i<11;i++){ellipse(c,headX+(v()-.5)*105,headY+75+v()*75,3+v()*9,3+v()*5);c.fill()}}
 prop(c,scene.prop,propRandom(),rig);
 const vign=c.createRadialGradient(470,380,200,470,380,640);vign.addColorStop(0,"#00000000");vign.addColorStop(1,"#150a1790");c.fillStyle=vign;c.fillRect(0,0,960,800);
 return canvas;
}
let sceneA="biscuit",sceneB="cake",identitySeed=seed32(),variationSeed=seed32(),variationB=seed32(),currentPair=null;
function currentSource(){return false}
function pairCandidates(m){return SCENE_PAIRS.filter(p=>m==="all"||sceneBy(p.a).mood===m||sceneBy(p.b).mood===m)}
function setSceneSelection(){ $("scenario").value=sceneA; }
function proceduralRandom(all){const m=$("mood").value,fmt=$("format").value;if(all){identitySeed=seed32();variationSeed=seed32();variationB=seed32();
 if(fmt==="comparison"){const choices=pairCandidates(m);if(choices.length){currentPair=pick(choices);sceneA=currentPair.a;sceneB=currentPair.b}else{currentPair=null;const scenes=SCENES.filter(x=>m==="all"||x.mood===m);sceneA=pick(scenes).id;sceneB=pick(SCENES.filter(x=>x.id!==sceneA)).id}}
 else{const choices=SCENES.filter(x=>(m==="all"||x.mood===m)&&x.id!==sceneA);sceneA=pick(choices.length?choices:SCENES.filter(x=>m==="all"||x.mood===m)).id;currentPair=null}}
 setSceneSelection();applyCaption(generateMemeCaption());update()
}
function stillRandom(all){const m=$("mood").value;if(all){$("pose").value=different(m,$("pose").value).id;if($("format").value==="comparison")$("pose2").value=different("all",$("pose").value).id}
 applyCaption(captionForAsset());update()
}
function proceduralAsset(id){const scene=sceneBy(id);return {id,name:scene.name,description:scene.name+"; a newly assembled wool puppet in the "+scene.pose+" pose",mood:scene.mood}}

function lines(ctx,t,w){const out=[];for(const para of String(t).trim().replace(/\n+/g," ").split(/\n/)){let line="";for(const word of para.split(/\s+/).filter(Boolean)){if(ctx.measureText(word).width>w){if(line){out.push(line);line=""}let part="";for(const ch of word){if(part&&ctx.measureText(part+ch).width>w){out.push(part);part=ch}else part+=ch}line=part;continue}const test=line?line+" "+word:word;if(line&&ctx.measureText(test).width>w){out.push(line);line=word}else line=test}if(line)out.push(line);else if(!para.trim())out.push("")}return out}
function fit(ctx,t,w,h,max,font,weight){for(let sz=max;sz>=14;sz--){ctx.font=weight+" "+sz+"px "+font;const ls=lines(ctx,t,w),lh=sz*1.16;if(ls.length*lh<=h)return{sz,ls,lh}}ctx.font=weight+" 14px "+font;return{sz:14,ls:lines(ctx,t,w),lh:16.24}}
function text(ctx,t,x,y,w,h,o={}){if(!t.trim())return;const font=o.font||"Arial, sans-serif",weight=o.weight||"700";const f=fit(ctx,t,w,h,o.max||54,font,weight);ctx.font=weight+" "+f.sz+"px "+font;ctx.textAlign=o.left?"left":"center";ctx.textBaseline="middle";ctx.fillStyle=o.color||"#111";ctx.strokeStyle="#000";ctx.lineJoin="round";ctx.lineWidth=Math.max(3,f.sz*.11);f.ls.forEach((l,i)=>{const yy=y+(i-(f.ls.length-1)/2)*f.lh;if(o.stroke)ctx.strokeText(l,x,yy,w);ctx.fillText(l,x,yy,w)})}
function crop(ctx,img,a,x,y,w,h,contain=false){let [sx,sy,sw,sh]=a.crop||[0,0,(img.naturalWidth||img.width),(img.naturalHeight||img.height)];sw=Math.min(sw,(img.naturalWidth||img.width)-sx);sh=Math.min(sh,(img.naturalHeight||img.height)-sy);if(sw<1||sh<1)throw Error("Invalid art crop");if(contain){const sc=Math.min(w/sw,h/sh);ctx.fillStyle="#211a20";ctx.fillRect(x,y,w,h);ctx.drawImage(img,sx,sy,sw,sh,x+(w-sw*sc)/2,y+(h-sh*sc)/2,sw*sc,sh*sc);return}const sc=Math.max(w/sw,h/sh),cw=w/sc,ch=h/sc;ctx.drawImage(img,sx+(sw-cw)/2,sy+(sh-ch)/2,cw,ch,x,y,w,h)}
function render(canvas,im,a,im2,b,top,fmt,theme){
 const W=960,F=34;let H=960;let ctx=canvas.getContext("2d");
 const t=top.trim().replace(/\s+/g," ");
 let bar=0;if(fmt==="social"){ctx.font="700 50px Arial";bar=Math.min(400,Math.max(120,lines(ctx,t,W-80).length*58+50));const [,,sw,sh]=a.crop||[0,0,(im.naturalWidth||im.width),(im.naturalHeight||im.height)];H=bar+Math.max(620,Math.min(1150,Math.round(W*sh/sw)))}
 if(fmt==="comparison"){ctx.font="700 50px Arial";bar=Math.min(400,Math.max(120,lines(ctx,t,W-80).length*58+50));H=bar+640;}
 canvas.width=W;canvas.height=H+F;ctx=canvas.getContext("2d");ctx.imageSmoothingQuality="high";const dark=theme==="dark"&&fmt==="social";ctx.fillStyle=dark?"#151515":"#fff";ctx.fillRect(0,0,W,H+F);
 if(fmt==="social"){text(ctx,t,40,bar/2,W-80,bar-36,{left:true,max:50,color:dark?"#fff":"#111"});crop(ctx,im,a,0,bar,W,H-bar,true)}
 else if(fmt==="macro"){crop(ctx,im,a,0,0,W,H);const o={font:"Impact, Arial Black, Arial, sans-serif",weight:"900",stroke:true,color:"#fff",max:80};text(ctx,t,W/2,128,W-50,232,o)}
 else{text(ctx,t,40,bar/2,W-80,bar-36,{left:true,max:50});crop(ctx,im,a,0,bar,478,640,true);crop(ctx,im2,b,482,bar,478,640,true);ctx.fillStyle="#111";ctx.fillRect(478,bar,4,640)}
 ctx.fillStyle=dark?"#151515":"#fff";ctx.fillRect(0,H,W,F);ctx.font="16px Arial, sans-serif";ctx.textAlign="right";ctx.textBaseline="middle";ctx.fillStyle=dark?"#ccc":"#555";ctx.fillText("studiosnug.wendywisemanfisher.workers.dev/monster-memes/",W-12,H+F/2,W-24);
}
function blobOf(canvas){return new Promise((resolve,reject)=>{try{canvas.toBlob(b=>b?resolve(b):reject(Error("PNG unavailable")),"image/png")}catch(e){reject(e)}})}
let token=0,readyBlob=null,busy=false;
const controls=()=>{for(const id of ["share","copyImage","save"])$(id).disabled=!readyBlob||busy};
function syncUI(){const f=$("format").value,proc=currentSource();$("scenarioRow").hidden=!proc;$("poseRow").hidden=proc;$("secondRow").hidden=proc||f!=="comparison";$("themeRow").hidden=f!=="social";$("topLabel").textContent="Caption"}
async function update(){const n=++token;readyBlob=null;controls();syncUI();$("copyFallback").hidden=true;const proc=currentSource(),a=proc?proceduralAsset(sceneA):find($("pose").value),b=proc?proceduralAsset(sceneB):find($("pose2").value),fmt=$("format").value,top=$("top").value,theme=$("theme").value;status("Preparing PNG…");try{const [im,im2]=proc?await Promise.all([cachedScene(sceneBy(sceneA),identitySeed,variationSeed),fmt==="comparison"?cachedScene(sceneBy(sceneB),identitySeed,variationB):Promise.resolve(null)]):await Promise.all([load(a),fmt==="comparison"?load(b):Promise.resolve(null)]);if(n!==token)return;const off=document.createElement("canvas");render(off,im,a,im2,b,top,fmt,theme);const preview=$("preview");preview.width=off.width;preview.height=off.height;preview.getContext("2d").drawImage(off,0,0);preview.setAttribute("aria-label",[a.description,top,fmt==="comparison"?b.description:""].filter(Boolean).join(". "));const blob=await blobOf(off);if(n!==token)return;readyBlob=blob;controls();const starter=document.getElementById("meme-starter");if(starter){starter.hidden=true;preview.hidden=false}status(proc&&(im.dataset.anatomy!=="photographic"||(im2&&im2.dataset.anatomy!=="photographic"))?"Photographic kit unavailable; illustrated fallback ready to share or save.":"Ready to share or save.")}catch(e){if(n!==token)return;readyBlob=null;controls();status(e.message+". Choose another puppet or reload.")}}
function applyCaption(caption){$("top").value=caption}
for(const scene of SCENES){const o=document.createElement("option");o.value=scene.id;o.textContent=scene.name;$("scenario").append(o)}
function randomize(all){if(currentSource())proceduralRandom(all);else stillRandom(all)}
$("random").onclick=()=>randomize(true);$("reroll").onclick=()=>randomize(false);
$("mood").onchange=()=>randomize(true);
$("sourceMode").onchange=()=>randomize(true);
$("scenario").onchange=()=>{sceneA=$("scenario").value;currentPair=null;if($("format").value==="comparison"){const p=SCENE_PAIRS.find(p=>p.a===sceneA);sceneB=p?p.b:pick(SCENES.filter(x=>x.id!==sceneA)).id;currentPair=p||null}variationSeed=seed32();variationB=seed32();randomize(false)};
$("format").onchange=()=>{if(currentSource()&&$("format").value==="comparison"){const p=SCENE_PAIRS.find(p=>p.a===sceneA);currentPair=p||null;sceneB=p?p.b:pick(SCENES.filter(x=>x.id!==sceneA)).id;variationB=seed32();}randomize(false)};
$("theme").onchange=update;
for(const id of ["pose","pose2"])$(id).onchange=()=>stillRandom(false);
$("top").oninput=update;
function message(){return [$("top").value,URL_CANON].filter(x=>x.trim()).join("\n")}
function download(blob){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download="studio-snug-monster-meme.png";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);status("PNG download requested.")}
function imageCopy(blob){if(!navigator.clipboard?.write||typeof ClipboardItem==="undefined")return Promise.reject(Error("Image clipboard unavailable"));return navigator.clipboard.write([new ClipboardItem({"image/png":blob})])}
$("save").onclick=()=>{if(readyBlob)download(readyBlob)};
$("copyImage").onclick=()=>{const b=readyBlob;if(!b)return;try{imageCopy(b).then(()=>status("Meme image copied. Paste it into your chat.")).catch(()=>status("Image clipboard unavailable. Use Save PNG."))}catch{status("Image clipboard unavailable. Use Save PNG.")}};
$("share").onclick=()=>{const blob=readyBlob;if(!blob||busy)return;const file=new File([blob],"studio-snug-monster-meme.png",{type:"image/png"});const payload={files:[file],title:"Monster Meme Generator",text:URL_CANON};let native=false;try{native=!!(navigator.share&&navigator.canShare?.(payload))}catch{}if(native){busy=true;controls();let p;try{p=navigator.share(payload)}catch(e){busy=false;controls();status("Native sharing unavailable. Use Copy image or Save PNG.");return}Promise.resolve(p).then(()=>status("Share handoff complete.")).catch(e=>status(e.name==="AbortError"?"Share canceled.":"Native sharing unavailable. Use Copy image or Save PNG.")).finally(()=>{busy=false;controls()});return}
 // Pre-rendered blob: clipboard.write is invoked directly within this click, preserving activation.
 try{imageCopy(blob).then(()=>status("Meme image copied. Paste it into your chat.")).catch(()=>{download(blob);status("Image clipboard unavailable; PNG download requested.")})}catch{download(blob)}};
$("copyText").onclick=()=>{const msg=message();const fallback=()=>{const f=$("copyFallback");f.hidden=false;f.value=msg;f.focus();f.select();status("Select and copy the caption and link manually.")};try{if(!navigator.clipboard?.writeText){fallback();return}navigator.clipboard.writeText(msg).then(()=>status("Caption and link copied.")).catch(fallback)}catch{fallback()}};
$("sourceMode").value="library";$("pose").value=ASSETS[0].id;$("pose2").value=ASSETS[1].id;$("scenario").value=sceneA;
if(document.querySelector("[data-meme-home]")){applyCaption(captionForAsset());update()}else stillRandom(true);
})();
