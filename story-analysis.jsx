import { useState, useEffect, useRef } from "react";

const RUBRIC = {
  language: {
    label: "Language",
    score: "L5",
    points: "0.9 / 0.9",
    summary: "The language is inviting and effective throughout, with exceptional accuracy in grammar, vocabulary, and variety of sentence structures. Register shifts fluidly between domestic realism, mythic register, and lyrical interiority. Style is distinctive and consistently appropriate.",
    detail: "Ipinmoye's prose moves between registers with unusual confidence: the domestic Yoruba-English of Aunty Fatima's dialogue, the dreamlike cadence of the river passage, the raw sensory precision of the boarding school flashback. Vocabulary is precise and evocative without straining — 'exigent,' 'braided stream,' 'benign absurdity.' Sentence structures range from single-word fragments ('How?') to flowing 80+ word constructions that mirror the river imagery. The few long sentences in the flashback section risk losing the reader but serve a clear purpose: mimicking the suffocating, breathless quality of Mama's monologue."
  },
  voice: {
    label: "Voice & Originality",
    score: "L5",
    points: "0.9 / 0.9",
    summary: "The text is free of clichés, generalizations, or technical jargon. The story sounds fresh and different, offering a genuinely distinctive perspective on grief, magical realism, and the aftermath of abuse.",
    detail: "Every image in this story is earned and original. There are zero borrowed metaphors — from 'coin-sized lenses sitting in a pool of tar' to 'the melody of the late thrush that had just settled on a branch after getting the worm anyway.' The voice is unmistakably particular: a young narrator whose intellectual sharpness is filtered through emotional numbness. The magical realist elements (ghost garbagemen, table-hawking deaders, bean-water mopping) never lapse into genre convention. They feel lived-in, domestic, irritating — which is exactly what makes them work."
  },
  storytelling: {
    label: "Storytelling",
    score: "L4–L5",
    points: "0.81 / 0.9",
    summary: "Vivid scenes centering a relatable protagonist, written mostly in real-time with a strong balance of detail and summary. Contains all major elements of effective narrative storytelling. One minor issue: the river/water-woman parable slightly interrupts forward momentum.",
    detail: "The story excels at scene-level craft: the kitchen confrontation, the balcony exchange with Benji, the boarding school flashback, the encounter with the wingless bat — each is a fully realized dramatic unit. The protagonist is relatable precisely because his confusion is our confusion; we piece together the abuse alongside him. The inverted pyramid is avoided throughout — the story opens with beans, not trauma. One slight weakness: the embedded myth of the water woman (page 9), while thematically resonant, reads more like an authorial aside than something Tolu would narrate at that emotional pitch. It doesn't break the story, but it pauses it."
  }
};

const sections = [
  {
    id: "bean-water",
    title: "I. The Bean Water",
    subtitle: "Kitchen — Dusk",
    paragraphs: [
      {
        id: "p1",
        text: `I first realised that things had gone quite dim when, at dusk, I watched Aunty Fatima rinse four derica of beans in a sky blue plastic tub, then empty the mud brown water into the paint-turned-mopping bucket.`,
        annotations: [
          {
            start: 0,
            end: 48,
            text: "I first realised that things had gone quite dim",
            type: "structure",
            title: "Opening Line — Thesis in Disguise",
            analysis: "This opening sentence does extraordinary double work. On the surface, 'dim' appears to describe the evening light — it's dusk. But 'dim' is also the story's central metaphor: the narrator's world has lost its brightness. The word 'realised' is past tense, retrospective — this is a narrator looking back and pinpointing the moment awareness crystallized. The phrase 'quite dim' is deliberately understated, almost British in register, which establishes the narrator's intellectual distance from his own pain. A weaker writer might have opened with the trauma directly. Instead, we open with beans."
          },
          {
            start: 80,
            end: 112,
            text: "four derica of beans",
            type: "language",
            title: "Cultural Specificity as Worldbuilding",
            analysis: "'Derica' — a Nigerian unit of measurement, roughly a tin cup used in markets. This is not translated or glossed for an outside reader. The story trusts its audience. This specificity does three things: (1) it roots us in a particular Nigerian domestic world, (2) it signals the writer's refusal to flatten culture for legibility, (3) it establishes a textural richness that distinguishes this prose from generic literary fiction. The detail of 'four' derica — not 'some' — matters. It's precise. This narrator notices quantities, counts things, pays attention. That attentiveness will become thematically significant."
          },
          {
            start: 118,
            end: 203,
            text: "sky blue plastic tub, then empty the mud brown water into the paint-turned-mopping bucket",
            type: "imagery",
            title: "Color as Emotional Register",
            analysis: "Notice the color palette: sky blue, mud brown. The blue is a manufactured domestic object; the brown is organic, earthy, what seeps out of the beans. This blue-to-brown movement — from clarity to murk — mirrors the story's trajectory. The compound noun 'paint-turned-mopping bucket' is a tiny masterclass in Nigerian domestic economy: nothing is single-use, everything is repurposed. The bucket's history (paint → mop water) embeds class and resourcefulness in a single phrase."
          }
        ]
      },
      {
        id: "p2",
        text: `She hummed to herself as she did this. The tune had a slight jaunt to it: it was the melody of the late thrush that had just settled on a branch after getting the worm anyway.`,
        annotations: [
          {
            start: 60,
            end: 168,
            text: "it was the melody of the late thrush that had just settled on a branch after getting the worm anyway",
            type: "voice",
            title: "Original Simile — Earned Surprise",
            analysis: "This is a virtuoso simile. Rather than comparing the hum to any expected thing (a song, a lullaby), the narrator reaches for an image from nature that carries embedded narrative: a bird that arrived late but still got the worm. The word 'anyway' at the end is doing all the heavy lifting — it encodes Aunty Fatima's personality. She's unbothered. She's the kind of person who will get what she wants regardless. This single simile achieves character work, tone-setting, and thematic resonance (the indifference of survival) simultaneously. L5 voice — zero cliché, entirely fresh."
          }
        ]
      },
      {
        id: "p3",
        text: `From the kitchen door, I watched as she would slip her open palms into the tub, silky smooth stroking surface tension, and very gently stir the beans, freeing dry husk and sickly bean and dirt alike to float to the top, before then lifting the tub off the lip of the sink and swinging her hips, so she could carefully tip the water off the top, letting it fall as braided stream, into the old Dulux paint bucket that she'd brought nearer with her foot.`,
        annotations: [
          {
            start: 0,
            end: 455,
            text: "From the kitchen door, I watched as she would slip...",
            type: "technique",
            title: "The Long Sentence as Ritual",
            analysis: "This is a single sentence, 80+ words, and it works. Why? Because the length mimics the action: a slow, repetitive, almost ceremonial domestic task. The rhythm is lulling — 'silky smooth stroking surface tension' uses sibilance and internal rhyme to create a sensory wash. 'Braided stream' is a gorgeous compression: water falling in intertwined strands. The sentence is also choreographic — it tracks body movement ('slip,' 'stir,' 'lifting,' 'swinging,' 'tip') like a camera following a dancer. The word 'would' signals habitual action — she does this regularly. For the rubric: this is L5 sentence variety, using structure as meaning."
          },
          {
            start: 68,
            end: 111,
            text: "silky smooth stroking surface tension",
            type: "language",
            title: "Alliterative Chain — Sound as Texture",
            analysis: "Five s-sounds in succession. This isn't showing off — the sibilance literally sounds like water and skin. The phrase 'stroking surface tension' personifies the physical interaction between hand and water: Aunty Fatima isn't just washing beans, she's caressing the water's skin. This tiny detail elevates a mundane task into something almost sacred, which prepares us for the revelation that she's performing a spiritual ritual, not just cooking."
          }
        ]
      },
      {
        id: "p4",
        text: `The fourth time she did this, I cleared my throat. She looked up at me and smiled. The flush of water stirring water in the bucket quietened as she swung back to place the tub on the lip of the sink once more.`,
        annotations: [
          {
            start: 89,
            end: 139,
            text: "The flush of water stirring water in the bucket quietened",
            type: "imagery",
            title: "Water's Agency",
            analysis: "Water is the central motif of this story, and here it begins to acquire its own agency. 'Water stirring water' — the bean water entering the bucket water — is given sound and then silence. The water 'quietened' as if it were a living thing choosing to listen. This prepares us for the later passage where the narrator identifies as 'part river,' and for Mama's refrain about being 'transient and shifting, like water.' Every mention of water in this story is a thread that, pulled together, forms the story's philosophical spine."
          }
        ]
      },
      {
        id: "p5",
        text: `"What are you doing?"`,
        annotations: [
          {
            start: 0,
            end: 22,
            text: `"What are you doing?"`,
            type: "structure",
            title: "Dialogue as Scene Architecture",
            analysis: "After two long, flowing descriptive paragraphs, this four-word question hits like a drumbeat. The story's rhythm shifts from lyrical observation to scene tension. This is excellent pacing — the writer knows when to compress. The question is also the narrator's fundamental posture throughout the story: observing something that seems wrong but being unable to articulate why. He will ask versions of this question (implicitly or explicitly) in every section."
          }
        ]
      },
      {
        id: "p6",
        text: `She raised her eyebrows as though the question was inane.\n"I'm washing beans."`,
        annotations: [
          {
            start: 0,
            end: 56,
            text: "She raised her eyebrows as though the question was inane.",
            type: "character",
            title: "Aunty Fatima's Deflection Pattern",
            analysis: "Aunty Fatima's mode throughout this story is to make the strange seem obvious and the questioner feel foolish. 'As though the question was inane' — the narrator recognizes this is a performance, a power move. She doesn't say the question IS inane; she acts AS THOUGH it is. This distinction matters. It establishes the family dynamic: Aunty Fatima holds domestic authority through the assertion that her way of doing things is self-evident and beyond question. This mirrors, in a lighter register, Mama's control."
          }
        ]
      },
      {
        id: "p7",
        text: `I nodded, and stepped into the kitchen. Her eyes followed me without much travel. This was a skill for which she showed exceptional talent. Her eyes were small, pinched at the middle to form a tight oval. This gave the impression that she could never be startled, certainly not into wide-eyed surprise. In contrast, her irises were massive. Black and massive like polished obsidian. They swallowed so much space that you had to tilt your head side to side to catch any of the white. That's if they were white. Her eyes were often so hooded and her irises so exigent, that Duntan and I were convinced those coin-sized lenses could be sitting in a pool of tar and we wouldn't notice.`,
        annotations: [
          {
            start: 62,
            end: 126,
            text: "Her eyes followed me without much travel. This was a skill for which she showed exceptional talent.",
            type: "voice",
            title: "Dry Wit as Characterization",
            analysis: "The narrator's voice — drily funny, observational, a little arch — is fully formed here. 'Without much travel' is a beautifully economical way to describe small eyes that don't need to move much to track someone. And 'exceptional talent' applied to eye-tracking is comic understatement. This dryness is key to the narrator's coping mechanism: he intellectualizes, describes, categorizes. He turns people into specimens. It's a way of maintaining distance from emotional reality, and it makes the moments where that distance collapses (the climactic scream) all the more devastating."
          },
          {
            start: 231,
            end: 286,
            text: "Black and massive like polished obsidian.",
            type: "imagery",
            title: "The Obsidian Eyes — Foreshadowing Through Image",
            analysis: "'Polished obsidian' is volcanic glass — black, reflective, formed by catastrophic heat, and sharp enough to cut. This is not just a pretty description of dark eyes. Obsidian carries connotations of seeing (scrying mirrors), danger (obsidian blades), and geological violence. The eyes, in being compared to obsidian, become portals and weapons simultaneously. The word 'polished' adds intention — someone (or something) has refined these into instruments. It foreshadows Aunty Fatima's spiritual awareness and her possible role as guardian against the 'dim.'"
          },
          {
            start: 412,
            end: 488,
            text: "her irises so exigent",
            type: "language",
            title: "Vocabulary as Precision Tool",
            analysis: "'Exigent' means urgently demanding. Applied to irises, it's startling — eyes that demand space, that insist on being seen (even as they see everything). This is the kind of word choice that earns an L5 on the language rubric. The writer doesn't reach for 'large' or 'dominant' or 'commanding' — all of which would be adequate. 'Exigent' carries an emotional urgency that those words lack. It makes the irises almost aggressive, which amplifies Mama's discomfort with Aunty Fatima's gaze."
          }
        ]
      },
      {
        id: "p8",
        text: `It was a curiosity for sure, to have little black holes for eyes, but we didn't mind it much. Mama did though. She often said it made her feel as though Aunty Fatima could see the top of her scalp and the soles of her feet in one look. Something about how holding that much of someone in your vision was insolent. Your father's side of the family, I tell you, she would eventually mutter before going elsewhere to busy herself.`,
        annotations: [
          {
            start: 96,
            end: 210,
            text: "She often said it made her feel as though Aunty Fatima could see the top of her scalp and the soles of her feet in one look.",
            type: "theme",
            title: "Mama's Fear of Being Fully Seen",
            analysis: "This passage carries enormous thematic weight. Mama is uncomfortable with being fully seen — 'top of her scalp and the soles of her feet.' If Aunty Fatima can see all of someone, she can see what Mama hides. What does Mama hide? The story slowly reveals it: her possessiveness, her inappropriate boundaries with Tolu, her controlling nature. Mama calls this visibility 'insolent' — but the word reveals her own guilt. To the person with secrets, a witness is always insolent. This line quietly sets up the central conflict between Mama (concealment/control) and Aunty Fatima (sight/protection)."
          },
          {
            start: 211,
            end: 280,
            text: "Something about how holding that much of someone in your vision was insolent.",
            type: "theme",
            title: "Power, Vision, and Vulnerability",
            analysis: "The idea that seeing someone fully is an act of power — even aggression — threads through the story. Tolu will later describe feeling as though he is moving within Aunty Fatima's vision 'rather than she moving to keep me within her view.' This reversal of subject and object, seer and seen, is the story's philosophical engine. Who has the right to see you entirely? For Mama, nobody. For Tolu, being seen becomes the path to recovery (the scream that finds him at the river is something that 'sees' what he's lost and returns it to him)."
          }
        ]
      },
      {
        id: "p9",
        text: `Now, as I stepped towards the bucket, to peer inside, I felt her as though I was the one moving within her vision rather than she moving to keep me within her view. It was a bit like falling; it made my tummy tickle in the same way as slipping fast down a steep hill. I suddenly understood why Mama didn't like it.`,
        annotations: [
          {
            start: 47,
            end: 155,
            text: "I felt her as though I was the one moving within her vision rather than she moving to keep me within her view.",
            type: "technique",
            title: "Ontological Reversal — A Sentence That Rewires Perception",
            analysis: "This is one of the story's most sophisticated sentences. The normal relationship is: I move, her eyes follow me. What Tolu describes is the inverse: her vision is a space, and he is moving through it. She doesn't track him — he orbits her. This inverts the power dynamic completely and establishes Aunty Fatima as a gravitational center. The sentence also mimics the vertigo it describes — you have to read it twice to feel the flip. This is writing that performs what it says."
          }
        ]
      },
      {
        id: "p10",
        text: `The surface of the bean water held my face, her face, and the ceiling — all in sepia.`,
        annotations: [
          {
            start: 0,
            end: 82,
            text: "The surface of the bean water held my face, her face, and the ceiling — all in sepia.",
            type: "imagery",
            title: "Reflection as Unified Vision",
            analysis: "A single sentence that functions as a visual poem. The bean water becomes a mirror that holds three things: Tolu, Aunty Fatima, and the ceiling (the house, the domestic space). 'All in sepia' — the brown tint of bean water also means 'the color of old photographs,' of memory, of the past. This is the story in miniature: two people and a house, suspended in something between the present and the past, both literally and chromatically. It's also a moment of intimacy — their faces coexist in the same surface. The word 'held' personifies the water as a keeper of images, which foreshadows the River of Lost Things."
          }
        ]
      },
      {
        id: "p11",
        text: `"And what's this for?"\nHer reply was droll, if not a little irritated.\n"What does it look like it's for?"`,
        annotations: [
          {
            start: 21,
            end: 65,
            text: "Her reply was droll, if not a little irritated.",
            type: "character",
            title: "Narration of Tone Over Content",
            analysis: "Instead of just giving us the dialogue, the narrator describes the emotional texture of the reply before we hear it. 'Droll, if not a little irritated' — this hedging ('if not') is pure Tolu: he's careful, precise, always qualifying. He doesn't want to assume hostility where there might only be humor. This caution is central to his character — a child trained to read moods carefully, to not overstep. It's a survival behavior, and though the prose style makes it seem charming, it's also a symptom of the 'dazed' condition the title names."
          }
        ]
      },
      {
        id: "p12",
        text: `She pointed at the mop laying on the floor a foot or two away. It was a rather short wooden stem affixed to a large and bushy squirrel's tail. I began to feel quite mad.`,
        annotations: [
          {
            start: 62,
            end: 130,
            text: "It was a rather short wooden stem affixed to a large and bushy squirrel's tail.",
            type: "worldbuilding",
            title: "Magical Realism Through Domestic Objects",
            analysis: "The mop is a squirrel's tail on a stick. The story doesn't pause to marvel at this — it's presented with the same observational precision as the 'sky blue plastic tub.' This is how this story's magical realism works: the uncanny is embedded in the mundane, described with the same register, and treated as simply another fact of the world. The narrator's reaction isn't 'that's impossible' but 'I began to feel quite mad' — the strangeness isn't in the object but in his growing uncertainty about his own perception. This is a textbook-level execution of magical realism as a narrative mode."
          }
        ]
      },
      {
        id: "p13",
        text: `"But why use this?"\n"Why would I use water? To mop?"`,
        annotations: []
      },
      {
        id: "p14",
        text: `I looked back down at the water. Little tan husks bobbed around at the top of the brown swill. Then I looked at the mop. And then finally at her. Her face was small and round; so was her nose. It twitched whenever she coughed, and she did so now — two soft breaths. I knew it was a polite way of telling me to get on with it or get out of her way, as the air she gently expelled never touched her diaphragm.`,
        annotations: [
          {
            start: 268,
            end: 399,
            text: "I knew it was a polite way of telling me to get on with it or get out of her way, as the air she gently expelled never touched her diaphragm.",
            type: "character",
            title: "Reading the Body as Text",
            analysis: "Tolu can diagnose the depth of a cough — he knows whether it engaged her diaphragm. This is hypervigilance disguised as observation. Children in controlling households develop this ability: reading micro-expressions, interpreting every breath and gesture for signals of displeasure. The prose makes it seem like a charming character study, but structurally it reveals how carefully Tolu monitors the adults around him. This dual function — surface charm, underlying damage — is the story's signature technique."
          }
        ]
      },
      {
        id: "p15",
        text: `I was trying to get on with it, but things were getting quite foolish and I just wanted to be sure I hadn't left my sense at the kitchen doorway. This was a thing that Mama said happened often when you walked places without paying attention. Doorways are unsuspecting thieves like that: they enjoy being used, and so will rob you of a little common sense each time, just to drive you in and out of rooms. If you aren't mindful, you'll stumble from room to room, dying on your feet, while always reaching back for something that was just on your mind.`,
        annotations: [
          {
            start: 139,
            end: 371,
            text: "Doorways are unsuspecting thieves like that: they enjoy being used, and so will rob you of a little common sense each time, just to drive you in and out of rooms.",
            type: "theme",
            title: "Mama's Philosophy — Beautiful Poison",
            analysis: "This is one of Mama's teachings, and it's beautiful, whimsical, and deeply controlling. The idea that doorways steal sense — that moving between spaces costs you something — is a philosophy designed to discourage leaving. If every transition robs you, the safest place is to stay put. This is how the story encodes Mama's abuse: through folk wisdom that is poetic on its surface and imprisoning at its core. The narrator quotes her uncritically here, which shows he has internalized this worldview. Only later (when he finally leaves to search for her) does he begin to move against it."
          },
          {
            start: 372,
            end: 498,
            text: "If you aren't mindful, you'll stumble from room to room, dying on your feet, while always reaching back for something that was just on your mind.",
            type: "theme",
            title: "Dying on Your Feet — Zombification Through Control",
            analysis: "This phrase — 'dying on your feet' — connects to the story's title: 'DAZED.' The state of being dazed is a living death, a stumbling from room to room without purpose. Mama has described, with eerie accuracy, the very condition she has imposed on her children. She has taught them to fear movement, to distrust transitions, to stay close — and then named the resulting paralysis as something that happens to careless people, not something she has caused. This is the mechanics of gaslighting rendered as folklore."
          }
        ]
      },
      {
        id: "p16",
        text: `But I had come into the kitchen specifically to ask Aunty Fatima if she'd seen Mama, so I knew all my wits were about me. I decided to try again.`,
        annotations: [
          {
            start: 0,
            end: 146,
            text: "But I had come into the kitchen specifically to ask Aunty Fatima if she'd seen Mama...",
            type: "structure",
            title: "The Buried Mission — Delayed Reveal as Technique",
            analysis: "We are deep into the first section before the narrator reveals why he entered the kitchen. He was looking for Mama. This delay is masterful structurally: the reader has been immersed in the world, the characters, the atmosphere, and only now learns the narrative engine. It mirrors the narrator's own psychology — he circles around the point, observes everything peripheral, before arriving at the thing that matters. This is how avoidance works in real life, and the story's structure embodies it."
          }
        ]
      },
      {
        id: "p17",
        text: `"No, Aunty. I meant why are you using the bean water to mop? And what kind of mop is that?"\nShe giggled.\n"Ah. Okay. Well it's evening."\nI began to feel like she was doing this on purpose.\n"And?"\n"And, this is to ward off evil."\n"How?"\nShe let out a gentle sigh, followed by a mutter under her breath.\nYour mother's people, I swear. Weirdos.\n"Well, no spirits will enter the house if it smells like beans."`,
        annotations: [
          {
            start: 259,
            end: 310,
            text: "Your mother's people, I swear. Weirdos.",
            type: "character",
            title: "Family Fault Lines — The Matrilineal Divide",
            analysis: "Aunty Fatima (Papa's side) mutters about Mama's people. Earlier, Mama mocked Papa's side — 'Your father's side of the family, I tell you.' This symmetrical insult establishes the family as divided along parental lines, with Tolu and Duntan caught between two cosmologies. The humor ('Weirdos') deflects from something deeper: these two women represent competing worldviews. Mama's worldview is about control and fear; Aunty Fatima's is about spiritual pragmatism (bean water mops, incense, protection rituals). The story gradually reveals which worldview was more dangerous."
          }
        ]
      },
      {
        id: "p18",
        text: `I blinked. She blinked. We watched each other very carefully, scanning the natural rippling and dimpling in each of our faces for a swell or slack that might have served as a tell. When it became apparent that we were both very serious, she tucked her mouth to the side, lips pulled into a tight pucker. I leaned back, and decided once and for all to establish that I was not the insane one here.`,
        annotations: [
          {
            start: 0,
            end: 26,
            text: "I blinked. She blinked.",
            type: "technique",
            title: "Rhythmic Mirroring — Syntax as Choreography",
            analysis: "After all the long, flowing sentences, these two identical three-word sentences land like a pair of heartbeats. The syntactic mirroring forces the reader to pause and watch the standoff. This is excellent prose rhythm — the writer controls the reader's pace. The parallel structure also makes the two characters equals in this moment: neither flinches, neither backs down. It's a domestic version of a Western showdown."
          }
        ]
      },
      {
        id: "p19",
        text: `"But then, it'll smell like beans."\n"Yes. And so no spirits or malevolent energy. They don't like the smell."\n"But, WE will be smelling the beans."`,
        annotations: [
          {
            start: 104,
            end: 148,
            text: `"But, WE will be smelling the beans."`,
            type: "voice",
            title: "Comedy as Philosophical Argument",
            analysis: "The capitalized 'WE' carries the narrator's exasperation. His objection is logical: if the beans repel spirits, they'll also repel humans. This is funny, but it's also the narrator's way of asserting that the living matter too — that human comfort shouldn't be sacrificed for spiritual hygiene. It's a child's logic challenging an adult's mysticism, and both sides are right. The story doesn't mock either position. This evenhandedness is a mark of mature storytelling."
          }
        ]
      },
      {
        id: "p20",
        text: `She blinked again. I decided at that moment that this conversation was some manner of joke, a benign absurdity, as Mama would put it, common to Papa's side of the family, and he had simply died before he ever got to teach us the punchlines. So instead, I reached for my original mission in entering the kitchen.\n"Have you seen Mama?"`,
        annotations: [
          {
            start: 57,
            end: 102,
            text: "a benign absurdity, as Mama would put it",
            type: "theme",
            title: "Borrowed Language — The Colonized Mind",
            analysis: "'Benign absurdity' is Mama's phrase, not Tolu's. He borrows her vocabulary to categorize experiences he can't process on his own. This is one of the story's subtlest indicators of the abuse's reach: Tolu doesn't just obey Mama; he thinks in her language. Her framework of categorization (what's 'benign,' what's dangerous, what's 'absurd' vs. what's serious) has been installed in his mind. The work of the story is the slow dismantling of this inherited vocabulary."
          },
          {
            start: 103,
            end: 193,
            text: "common to Papa's side of the family, and he had simply died before he ever got to teach us the punchlines.",
            type: "theme",
            title: "Papa's Absence — The Missing Decoder Ring",
            analysis: "Papa died before explaining his side of the family to his children. This is devastating in its casualness — 'simply died.' The idea that family culture requires a translator (punchlines need to be taught) implies that Tolu lives in a world where half of his heritage is indecipherable. He's inherited the setup but not the punchline. This line also quietly establishes that Papa's death left the children entirely under Mama's interpretive authority — she is the only translator left, and she translates everything as threat."
          }
        ]
      }
    ]
  },
  {
    id: "benji",
    title: "II. Benji the Ghost",
    subtitle: "Balcony — Saturday Morning",
    paragraphs: [
      {
        id: "p21",
        text: `On Saturday morning's, I like to sit on the first floor balcony and watch the dark blue and translucent ZoomLion truck slowly creep up the street.`,
        annotations: [
          {
            start: 0,
            end: 24,
            text: "On Saturday morning's,",
            type: "weakness",
            title: "Apostrophe Error — Minor Grammar Issue",
            analysis: "'Morning's' should be 'mornings' — no apostrophe. This is a possessive/plural error. In the context of the rubric, this is the kind of minor error that doesn't drop the score significantly (L5 allows for 'high accuracy,' not perfection) but is worth noting. It's the only clear grammatical error in the story."
          },
          {
            start: 34,
            end: 146,
            text: "I like to sit on the first floor balcony and watch the dark blue and translucent ZoomLion truck slowly creep up the street.",
            type: "structure",
            title: "New Section, New Vantage — Elevated Perspective",
            analysis: "The narrator moves from the kitchen (ground level, enclosed) to the balcony (elevated, open). This spatial shift corresponds to a shift in narrative mode: Section I was intimate domestic dialogue; Section II is broader, more communal, looking outward at the street. The 'translucent' truck immediately signals we're in the supernatural register — these are ghost trucks. But the narrator introduces this casually, as Saturday routine. The ghost is normalized. That normalization IS the worldbuilding."
          }
        ]
      },
      {
        id: "p22",
        text: `Ahead of them, Benji floats up the street, calling out SANITATION! Slowly, the street responds by sometimes: peeking a head out the gate to greet the energetic ghost, or locking their doors and refreshing the sign of the cross they have drawn in anointing oil on the doorframe, or handing the spectre a trash bag to watch it fall through his pale hands.`,
        annotations: [
          {
            start: 0,
            end: 355,
            text: "Ahead of them, Benji floats up the street...",
            type: "worldbuilding",
            title: "The Social Ecology of Ghosts",
            analysis: "Three different responses to ghosts: greeting, religious warding, and attempted interaction. This range establishes that this world has a spectrum of belief — not everyone reacts to the supernatural the same way. Some are friendly, some are afraid, some are practical. The detail of 'refreshing the sign of the cross' is perfect — it implies the oil fades, that spiritual maintenance is ongoing domestic labor. The trash bag falling through Benji's hands is both sad and comic. This paragraph builds an entire social ecology in four lines."
          }
        ]
      },
      {
        id: "p23",
        text: `Mama warned us that this was the danger of a life lived under the bell of duty. As people, we ought to be transient and shifting, like water. The sin of these ghosts then was then that they were so singularly committed to the driving and tipping and sorting and smelling of trash worse than shit, that even in death, there was no greater purpose, no heaven or hell, more meaningful than to abide.`,
        annotations: [
          {
            start: 72,
            end: 119,
            text: "we ought to be transient and shifting, like water.",
            type: "theme",
            title: "Mama's Refrain — The Philosophy of Detachment",
            analysis: "This is the story's central philosophical statement, and it comes from Mama. On its surface, it's beautiful: be like water, adaptable, flowing. But in context, it's sinister. 'Transient' means impermanent — no roots, no tables, no commitments. If duty is dangerous and attachment is sin, then the only safe state is... numb. Floating. Dazed. Mama's philosophy, repackaged as wisdom, is actually a prescription for dissociation. The ghosts' sin, according to Mama, is caring too much. The story quietly asks: isn't the real sin caring too little?"
          },
          {
            start: 120,
            end: 393,
            text: "The sin of these ghosts then was then that they were so singularly committed to the driving and tipping and sorting and smelling of trash worse than shit...",
            type: "technique",
            title: "The Polysyndeton of Devotion",
            analysis: "The chain of 'and' — 'driving and tipping and sorting and smelling' — is polysyndeton, a rhetorical device that makes a list feel exhausting and relentless. It mimics the never-ending cycle of the garbagemen's work. The irony is that Mama describes their devotion as a 'sin,' but the prose itself — in its rhythmic accumulation — makes that devotion sound like a liturgy. The form undermines Mama's argument. This is sophisticated writing: the sentence argues against its own content."
          }
        ]
      },
      {
        id: "p24",
        text: `ZoomLion Sanitation Ltd burned down, from two stories and five garbage trucks, to upright exposed spurs and carcassed brick walls. The newspapers speculated that it was caused by a gas leak. A ratty reporter twitched his nose and shared the fact that the Inspector General of Police believed the fire to be the result of competition: apparently, the sanitation industry could be cold blooded.`,
        annotations: [
          {
            start: 0,
            end: 108,
            text: "ZoomLion Sanitation Ltd burned down, from two stories and five garbage trucks, to upright exposed spurs and carcassed brick walls.",
            type: "language",
            title: "Inventory of Destruction",
            analysis: "'Carcassed brick walls' — the building is an animal carcass. The verb 'carcassed' is either a neologism or a very rare usage, and it's perfect: it implies the building was alive and is now a skeleton. 'Upright exposed spurs' is architectural precision applied to ruin. The sentence inventories what was lost ('two stories and five garbage trucks') and what remains ('spurs and carcassed brick walls') — this accounting of before/after mirrors how grief works: we catalog what was and what's left."
          }
        ]
      },
      {
        id: "p25",
        text: `However the fire came to be, it toiled, sweating concrete and wood and bone and flesh and plastic and plaster until they dried and crumbled into ash that could not be separated from ash. Communities gawked and then mourned, until the next Saturday when the garbagemen rose, shook the grey dust off their bodies, and climbed into the translucent projection of their truck, before diving back into the street, calling for all who cared to bring their waste.`,
        annotations: [
          {
            start: 0,
            end: 155,
            text: "However the fire came to be, it toiled, sweating concrete and wood and bone and flesh and plastic and plaster until they dried and crumbled into ash that could not be separated from ash.",
            type: "technique",
            title: "Another Polysyndeton — Fire as Equalizer",
            analysis: "The second polysyndeton in this section: 'concrete and wood and bone and flesh and plastic and plaster.' But notice the ordering: it interleaves building materials (concrete, wood, plastic, plaster) with human materials (bone, flesh). The fire doesn't distinguish between structure and body. 'Ash that could not be separated from ash' — this is the ultimate dissolution of categories, of meaning. It echoes the story's concern with things that slip between cracks, that become indistinguishable, that are lost."
          },
          {
            start: 156,
            end: 461,
            text: "Communities gawked and then mourned, until the next Saturday when the garbagemen rose...",
            type: "theme",
            title: "Resurrection as Stubbornness",
            analysis: "The garbagemen don't ascend to heaven. They get back to work. This is resurrection without redemption — or rather, it's resurrection where the purpose IS the redemption. They 'rose' and 'shook the grey dust off their bodies' — biblical language applied to sanitation workers. The story dignifies labor by granting it the ultimate power: persistence beyond death. This directly contradicts Mama's philosophy that such devotion is sinful. The narrative sympathy lies with the ghosts, not with Mama's detachment doctrine."
          }
        ]
      },
      {
        id: "p26",
        text: `This particular Saturday, I watch Benji drift up the street, working his tenor up a grating scale. He is incredibly proud of his call: he'd learned from years of being an ignored last child, whining for a pitying gaze tossed his way.`,
        annotations: [
          {
            start: 0,
            end: 32,
            text: "This particular Saturday, I watch",
            type: "technique",
            title: "Tense Shift — Past to Present",
            analysis: "The narration shifts from past tense ('I first realised') to present tense ('I watch'). This signals a move from retrospective narration to lived experience — we're now in the scene as it happens. The present tense makes the encounter with Benji feel immediate and real, even though Benji is a ghost. This is a deliberate technical choice: the most alive-feeling scene so far is with a dead person."
          }
        ]
      },
      {
        id: "p27",
        text: `"Ah, Tolu! How far!"\nI throw him a small wave and he smiles in return. I see through his teeth to the tar underneath his form.`,
        annotations: [
          {
            start: 0,
            end: 21,
            text: `"Ah, Tolu! How far!"`,
            type: "language",
            title: "Nigerian English — Register Authenticity",
            analysis: "'How far!' is Nigerian pidgin/slang for 'How are you?' / 'What's up?' It's warm, casual, street-level. Benji speaks in a completely different register from Aunty Fatima or the narrator. His dialogue is peppered with Nigerian English markers ('oh,' 'ehn,' 'old boy'). This is L5-level register work: every character sounds distinct, and the distinctions carry social and cultural information. Benji sounds like Lagos — specifically, like the kind of person who grew up in the street, whose social intelligence was forged in being overlooked."
          },
          {
            start: 76,
            end: 123,
            text: "I see through his teeth to the tar underneath his form.",
            type: "imagery",
            title: "Transparency as Condition",
            analysis: "Tolu can see through Benji. The image is specific — through the teeth (a smile) to the tar (the road). Death has made Benji transparent but not absent. He's still smiling. This is the story's most direct image of grief: the dead are still present but you can see through them to the hard surface beneath. Tar is black, like Aunty Fatima's irises, like obsidian. The story's color palette keeps returning to darkness viewed through or contained within."
          }
        ]
      },
      {
        id: "p28",
        text: `"Oh, small gist for you: I heard they killed Barney in Ibadan."\nI raise my eyebrows. Benji was a big fan of small talk. If given a yard, he would seize Miles 4 through 12.\n"Yes oh. You know Barney now? The purple dinosaur? That one. They killed him dead."\n"Who?"\n"Some small children. He went to a birthday party and they tore him apart. Something about him being bad vibes. A weirdo. Children pick up on that shit, you know?"`,
        annotations: [
          {
            start: 0,
            end: 466,
            text: "The Barney anecdote",
            type: "theme",
            title: "The Barney Parable — Children Destroying What Disturbs Them",
            analysis: "This seemingly random anecdote is the story's most compressed thematic statement. Children at a birthday party tore Barney apart because he was 'bad vibes. A weirdo.' Read allegorically: innocence (children) can recognize and destroy what is wrong (a weirdo), even if adults can't or won't. 'Children pick up on that shit' is Benji's thesis — children sense danger that adults normalize. This is the story's argument about Tolu: he picked up on Mama's wrongness ('things had gone quite dim') even if he couldn't name it. The Barney figure — beloved, purple, ostensibly harmless — is the cheerful surface that conceals something the body recognizes as wrong."
          },
          {
            start: 115,
            end: 171,
            text: "If given a yard, he would seize Miles 4 through 12.",
            type: "voice",
            title: "Idiom Subversion — Comic Specificity",
            analysis: "The saying is 'give an inch, take a mile.' Tolu reinvents it: Benji doesn't take a mile, he seizes 'Miles 4 through 12' — skipping the first three because he's already talking. This is pure Tolu: the over-precise reformulation of a common expression, the mathematical pedantry applied to casual speech. It's funny, it's original (L5 voice — zero cliché), and it characterizes both Benji (relentlessly chatty) and Tolu (relentlessly analytical)."
          }
        ]
      },
      {
        id: "p29",
        text: `I allow a small laugh. Benji cocks his head.\n"Ah, Tolu, are you okay? You seem a bit down today."`,
        annotations: [
          {
            start: 0,
            end: 23,
            text: "I allow a small laugh.",
            type: "character",
            title: "'Allow' — Emotion as Permission",
            analysis: "Tolu doesn't laugh. He 'allows' one. The verb choice reveals someone who rations his emotional responses, who decides what to release and what to keep. This is a person in a controlled state — laughter doesn't erupt from him, it's permitted. This tiny word does more characterization work than a paragraph of interiority could. It also foreshadows the later revelation that he has 'misplaced' his laugh entirely."
          }
        ]
      },
      {
        id: "p30",
        text: `"It's nothing. We're just looking for Mama."\nBenji pauses. He shimmers in breaking dawn; the light bounces around him, scattering in shifting rainbows that dances on the tar. He seems to be considering this statement very seriously. Then he whistles.\n"She loss? That's pretty serious. Have you gone to find her?"`,
        annotations: [
          {
            start: 50,
            end: 162,
            text: "He shimmers in breaking dawn; the light bounces around him, scattering in shifting rainbows that dances on the tar.",
            type: "imagery",
            title: "Ghost as Prism — Beauty in Death",
            analysis: "The dead garbageman becomes a prism, scattering rainbows. This is one of the story's most beautiful images, and it's given to a character of the lowest social class: a trash collector. The story consistently dignifies the overlooked. Note 'dances' should be 'dance' (subject-verb agreement with 'rainbows') — a minor error. But the image itself is stunning: death doesn't diminish Benji, it makes him luminous. Light that passed through him unchanged in life now refracts through his ghost-body into color. Absence creates spectrum."
          },
          {
            start: 198,
            end: 245,
            text: `"She loss? That's pretty serious. Have you gone to find her?"`,
            type: "structure",
            title: "The Inciting Question",
            analysis: "Benji — a ghost, an outsider, someone who persists beyond death — is the one who reframes the situation. The family has been passively waiting (washing beans, sleeping in the living room, burning incense). Benji asks the obvious question: have you actually looked? This is the story's inciting moment. A dead man tells a living boy to start searching. The implication: it takes someone outside Mama's sphere of influence to recognize that search is even possible."
          }
        ]
      }
    ]
  },
  {
    id: "message",
    title: "III. The Message",
    subtitle: "Duntan's Bathroom",
    paragraphs: [
      {
        id: "p31",
        text: `We found the message scratched into a tile in Duntan's bathroom, two days after Mama disappeared. In thin lines, it said:\n"One noon the sun stood still and would not move. The night came and met it, the night came and left it. And so it remained: night with a bead bright, day with a tired lamp, and nothing was ever quite as bright again."`,
        annotations: [
          {
            start: 116,
            end: 328,
            text: `"One noon the sun stood still and would not move..."`,
            type: "theme",
            title: "Mama's Riddle — Depression Encoded as Cosmology",
            analysis: "This inscribed poem is the story's Rosetta Stone. Read literally: the sun stopped, day and night merged, brightness dimmed permanently. Read as metaphor for depression: a moment when the light went out and never came back. 'Night with a bead bright' — the stars are all that remain; 'day with a tired lamp' — the sun is exhausted, barely functional. 'Nothing was ever quite as bright again' — this echoes the opening: 'things had gone quite dim.' Mama has left her diagnosis of the household etched into a bathroom tile. Whether she wrote it as confession, warning, or curse is deliberately ambiguous."
          }
        ]
      },
      {
        id: "p32",
        text: `Duntan, Aunty Fatima, and I stood over it for several minutes, studying how each word met the other. We took different approaches. Duntan rolled it round and round in her mouth, soundlessly, twisting her mouth into different shapes. I bit my lip, and bounced between night and day, before swallowing the eternal noon, with its bright bead and endless drink of milky sky. It was sour and familiar. Aunty Fatima's eyes drifted once over the tile before floating up towards the ceiling. It appeared she was studying a cobweb in the corner of the room.`,
        annotations: [
          {
            start: 0,
            end: 554,
            text: "Three characters reading the same text differently",
            type: "technique",
            title: "Three Modes of Reading — A Pedagogy Embedded in Fiction",
            analysis: "This is a paragraph about how people read, making it particularly relevant as a teaching text. Duntan reads physically — she 'rolls it in her mouth,' processing language as sound and shape. Tolu reads analytically — he 'bounces between night and day,' parsing the poem's structure. Aunty Fatima reads once and looks away — she already understands. Her gaze drifts to a cobweb, as if the message is old news. Three interpretive modes: embodied, intellectual, intuitive. The story doesn't rank them, but the fact that Aunty Fatima is the least disturbed suggests her understanding runs deepest."
          },
          {
            start: 264,
            end: 389,
            text: "I bit my lip, and bounced between night and day, before swallowing the eternal noon, with its bright bead and endless drink of milky sky. It was sour and familiar.",
            type: "imagery",
            title: "Synesthesia — Reading as Tasting",
            analysis: "Tolu 'swallows' the poem. Reading becomes eating becomes knowing. 'Sour and familiar' — he recognizes the taste of this message even if he can't name it. The sourness is the truth of the household; the familiarity is the fact that he's been living inside this poem his whole life. The metaphor of ingestion recurs later with Mama Misturat's stew. This story constantly figures knowledge as something consumed — a thing that enters the body through the mouth, which links back to Mama's warnings about eating food from other households."
          }
        ]
      },
      {
        id: "p33",
        text: `"Aunty, do you think Mama wrote it?"\nHer eyes drifted back downwards.\n"I don't know. Duntan, have you seen these words before?"\nDuntan paused mouthing the words to shake her head. Aunty Fatima shrugged and turned to leave the bathroom. Her graceful turn on the heel shifted the air and the soggy stench of mildew and beans returned to my senses like a warm hug.\n"Well then. It would appear it was your mother. Not much we can do about it now."\nThen she walked out of the bathroom, whispering underneath her breath as she left.\nGood riddance.`,
        annotations: [
          {
            start: 235,
            end: 352,
            text: "Her graceful turn on the heel shifted the air and the soggy stench of mildew and beans returned to my senses like a warm hug.",
            type: "imagery",
            title: "Stench as Comfort — The Inverted Sensory World",
            analysis: "Mildew and beans as a 'warm hug.' This is an inverted world where stench equals comfort. The bean smell (from Aunty Fatima's protective mopping) has become associated with safety. This is how the story builds its magical-realist logic: bean water repels evil, so the smell of beans means evil is being kept at bay. Tolu doesn't analyze this consciously — he experiences it bodily. His senses have learned what his mind hasn't yet accepted: Aunty Fatima is protecting them."
          },
          {
            start: 477,
            end: 492,
            text: "Good riddance.",
            type: "character",
            title: "Aunty Fatima's Verdict — The Quiet Counter-Narrative",
            analysis: "'Good riddance' — whispered under her breath after Mama's disappearance. This is the story's most direct indictment of Mama, and it comes not from the narrator but from the one character positioned as a spiritual guardian. Aunty Fatima knows something about Mama that the children don't fully grasp. Her relief is the reader's first clear signal that Mama's absence might be liberation, not loss. The whisper is important — she doesn't say it to the children. She protects them even from the truth."
          }
        ]
      }
    ]
  },
  {
    id: "search",
    title: "IV. The Search",
    subtitle: "Ojodu — Before Dawn",
    paragraphs: [
      {
        id: "p34",
        text: `I leave before sun-up, while masked women are still hawking tables. I was careful to not wake Duntan, who had taken to sleeping in the Living Room since Mama left, or Aunty Fatima, who'd fallen asleep by the loft, at the foot of a censer. As I snuck by, I caught a dim spark still burning, throwing up silky fine smoke that curled like a gnarled finger after me. Aunty Fatima said the incense was to ensure bad energy left and never returned. It was difficult to tell, from her placid smile, whether she meant Mama or me.`,
        annotations: [
          {
            start: 200,
            end: 284,
            text: "I caught a dim spark still burning, throwing up silky fine smoke that curled like a gnarled finger after me.",
            type: "imagery",
            title: "The Beckoning Smoke — Guilt or Warning?",
            analysis: "Smoke that 'curled like a gnarled finger after me' — the incense reaches for him. A gnarled finger is old, arthritic, witch-like. Is the incense warning him not to go? Trying to pull him back? Or pointing the way? The ambiguity is deliberate. The image also connects to the doorway-theft motif: he's crossing a threshold (leaving the house), and something reaches for him as he goes."
          },
          {
            start: 375,
            end: 537,
            text: "It was difficult to tell, from her placid smile, whether she meant Mama or me.",
            type: "voice",
            title: "Devastating Ambiguity in a Single Line",
            analysis: "This is one of the story's most quietly devastating sentences. If the incense repels 'bad energy,' and Aunty Fatima might mean it for Mama OR Tolu... then Tolu suspects he might be the bad energy. This is the internalized shame of an abused child: the belief that they are the contamination, not the victim. The 'placid smile' makes it worse — Aunty Fatima isn't hostile, she's serene, which means Tolu can't read her intention. He's left to project his own worst fears onto her ambiguity."
          }
        ]
      },
      {
        id: "p35",
        text: `It is a dim early morning. The roads are just beginning to grumble as cars trample tired morning forward towards various places of employment. Shadows appear from disappearing night, carrying tables on their heads. These hooded figures carry school desks and solid oak office desks with the same grace.\nFine boy, do you want a table?`,
        annotations: [
          {
            start: 23,
            end: 119,
            text: "The roads are just beginning to grumble as cars trample tired morning forward towards various places of employment.",
            type: "language",
            title: "Personification Chain — The Living City",
            analysis: "Roads grumble, cars trample, morning is tired. Three personifications in one sentence, each building on the last. Lagos wakes up grudgingly — even the city itself is reluctant. 'Various places of employment' is deliberately bureaucratic in register, a dry phrase embedded in lyrical prose. It deflates the poetry just enough to keep it grounded. This modulation between the poetic and the mundane is the story's tonal signature."
          }
        ]
      },
      {
        id: "p36",
        text: `I walk past them keeping my head down. Aunty Fatima had once said to be careful not to respond to the deaders. They erupt from the boils that fester in concrete intrusions from the earth, and immediately try to sell you something. The rub is that it is always something you do not need. Aunty Fatima swears they once sold her a used baby bib just a month after her little Baby Timi died.`,
        annotations: [
          {
            start: 126,
            end: 178,
            text: "They erupt from the boils that fester in concrete intrusions from the earth",
            type: "worldbuilding",
            title: "Urban Geography as Body Horror",
            analysis: "The dead emerge from 'boils that fester in concrete intrusions' — potholes and cracks in Lagos infrastructure become infected wounds from which ghosts erupt. This is infrastructure-as-body: the city has skin (concrete), and where the skin is broken, the dead leak through. This metaphor connects urbanization to spiritual rupture — the concrete covers the earth but cannot contain what lies beneath. It's a distinctly West African magical-realist image: modernity is a thin crust over something older and more persistent."
          },
          {
            start: 268,
            end: 388,
            text: "Aunty Fatima swears they once sold her a used baby bib just a month after her little Baby Timi died.",
            type: "character",
            title: "Baby Timi — Hidden Grief in Backstory",
            analysis: "Dropped casually: Aunty Fatima lost a child. The deaders sold her back an echo of that loss. This one sentence contains an entire tragedy and explains so much about Aunty Fatima — her spiritual vigilance, her protectiveness of Tolu and Duntan, her knowledge of the supernatural. She's been through grief that the children can't comprehend. The 'used' bib is heartbreaking — it was Baby Timi's, returned to her as commerce. The dead profit from the living's sorrow. This is grief as economy."
          }
        ]
      },
      {
        id: "p37",
        text: `I kept walking, careful not to allow any attention slip into their grasp, lest I lug a table around for the rest of my search. I wondered why a table would be something they sensed as a burden. Logically, it would be too heavy to lug around — I need to be fast and nimble if I was going to find Mama and bring her back home. Otherwise, a table needs a room and things to bring into the room and put on it. However, a room has always been a liminal space for me, a place I enter and exit empty. Of what use was a table if I was never going to sit, to study, to lead, to start and end wars. A table is a root, and as Mama said: we ought to be transient and shifting, like water.\nBesides: to rest your arms on something so solid is to assume yourself of great importance.\nAnd, I, myself, have mattered very little.`,
        annotations: [
          {
            start: 257,
            end: 449,
            text: "However, a room has always been a liminal space for me, a place I enter and exit empty. Of what use was a table if I was never going to sit, to study, to lead, to start and end wars. A table is a root...",
            type: "theme",
            title: "The Table Meditation — Rootlessness as Damage",
            analysis: "This extended meditation on tables is the story's philosophical center. A table represents: permanence, domestic life, authority ('start and end wars'), study, productivity. Tolu rejects all of these — because Mama taught him to reject them. 'We ought to be transient and shifting, like water.' But the narrator's own logic betrays him: he lists everything a table enables (sitting, studying, leading) and then dismisses them, revealing that what he really lacks is permission to occupy space. He hasn't chosen rootlessness — it's been imposed on him as ideology."
          },
          {
            start: 501,
            end: 583,
            text: "to rest your arms on something so solid is to assume yourself of great importance.",
            type: "theme",
            title: "Self-Erasure as Learned Behavior",
            analysis: "To lean on a table is arrogant. To rest is to claim importance. This is the logic of a child taught to take up no space, to need nothing, to float rather than land. The sentence is elegant, almost aphoristic — it sounds wise. But it's the wisdom of self-destruction. The story's great achievement is making the reader admire these sentences at first, then slowly realize they're the bars of a cage."
          },
          {
            start: 584,
            end: 631,
            text: "And, I, myself, have mattered very little.",
            type: "theme",
            title: "The Confession — Flattest Sentence in the Story",
            analysis: "After all the ornate prose, this sentence is stark. 'And, I, myself, have mattered very little.' The commas isolate each word: And. I. Myself. Each one a pause, a breath, a small defeat. This is the flattest, simplest sentence in the entire story, and it carries the most weight. It's the narrator finally saying what the whole story has been circling: I don't matter. The style drops away. The ornament drops away. What's left is a boy who was taught he was nothing."
          }
        ]
      }
    ]
  },
  {
    id: "chopbar",
    title: "V. Mama Misturat's & The Flashback",
    subtitle: "Bosude Close — Noon / Tolu's Bedroom — Past",
    paragraphs: [
      {
        id: "p38",
        text: `Mama Misturat's Chop Bar is, in essence, three walls of open air, a tin roof held up-front by uncertain stems, and a back room, hidden behind a curtain, from which she would emerge to greet her customers. Her customers: we are two. Mr. Dolapo, the Pastor from the Redeemed Christian Church of God on Ogunjirin St, Gbagada and I are the only two who bear witness daily to the miracle of Mama Misturat's stew.`,
        annotations: [
          {
            start: 37,
            end: 134,
            text: "three walls of open air, a tin roof held up-front by uncertain stems",
            type: "language",
            title: "'Uncertain Stems' — Structural Anxiety in Architecture",
            analysis: "'Uncertain stems' — the poles holding up the roof aren't just thin or weak, they're uncertain. They doubt themselves. This personification of architecture mirrors the story's world: nothing is structurally sound, everything is provisional. A chop bar held up by uncertainty is the perfect setting for what follows — a scene of feeding and truth-telling that is itself fragile, temporary, but sustaining."
          }
        ]
      },
      {
        id: "p39",
        text: `When I was twelve, before Papa died and Aunty Fatima moved in and I noticed how dim things really were, Mama sat me down on the bedframe in my room to talk about the dangers posed by everyone except her. It was late evening and the room smelt of piss.`,
        annotations: [
          {
            start: 0,
            end: 133,
            text: "When I was twelve, before Papa died and Aunty Fatima moved in and I noticed how dim things really were, Mama sat me down on the bedframe in my room to talk about the dangers posed by everyone except her.",
            type: "structure",
            title: "The Flashback Opens — Maximum Compression",
            analysis: "This is the story's most loaded sentence. In one line: Tolu's age (twelve), Papa's death (still coming), Aunty Fatima's arrival (after the death), the dimming (the opening image returns), and Mama's project (warning about everyone else). The phrase 'the dangers posed by everyone except her' is the sentence's sharpest turn — it tells us in seven words that Mama is the real danger, that her warnings were projections, that she excluded herself from scrutiny. This is the story's thesis, delivered as subordinate clause."
          },
          {
            start: 134,
            end: 207,
            text: "It was late evening and the room smelt of piss.",
            type: "technique",
            title: "Piss — The Unspoken Substrate",
            analysis: "The room smells of piss. This is not explained yet — it will become clearer as the passage continues (bed-wetting, mattress drying). The smell functions as: (1) realism — a twelve-year-old's room, (2) shame — the bodily evidence of distress that can't be hidden, (3) confrontation tactic — Mama chooses this room, this smell, deliberately. She makes Tolu sit in his own shame while she lectures him. This is textbook psychological manipulation: the setting is chosen to maximize the victim's vulnerability."
          }
        ]
      },
      {
        id: "p40",
        text: `My throat was dry; I imagined it to be the slowly burning sun, flame dancing along tile in my room, further inside, a match tearing even fiercer amber as it licked away at fuel. I was allowed my last drink of water at 5 PM, and now all I could think about was how water ran, cool and languid along the skin as in a shower, in narrow rivulets bound along our roof, bubbled with air and pressed in gulps as in a fresh drink.`,
        annotations: [
          {
            start: 131,
            end: 184,
            text: "I was allowed my last drink of water at 5 PM",
            type: "theme",
            title: "Water Deprivation — Abuse Disguised as Discipline",
            analysis: "Mama restricts Tolu's water intake. He's a twelve-year-old who wets the bed, so she cuts off water at 5 PM. On one level, this is a common (if debunked) parenting technique. But in this story's symbolic system — where water equals life, freedom, and identity — restricting water is restricting the child's essential nature. Mama says 'we ought to be transient and shifting, like water,' but she won't let her child drink it. The contradiction is the cruelty: she preaches water-as-philosophy while withholding actual water. The child's body is the site where the ideology collapses."
          }
        ]
      },
      {
        id: "p41",
        text: `Mama insisted on having the conversation because I was going to boarding school the following term much to her chagrin, and she insisted on having it in my room so we could sit in the smell of piss. This sort of confrontation came naturally to her.`,
        annotations: [
          {
            start: 0,
            end: 252,
            text: "Mama insisted on having it in my room so we could sit in the smell of piss. This sort of confrontation came naturally to her.",
            type: "character",
            title: "Mama's Method — Confrontation Through Shame",
            analysis: "The narrator's clarity here is remarkable. He understands Mama's strategy — she deliberately chose the site of his shame for the conversation. 'This sort of confrontation came naturally to her' — the word 'naturally' is doing quiet violence. It means: this is who she is. It's not a lapse or a bad day. It's her nature. The narrator's calm delivery of this assessment (no anger, no exclamation) is itself a sign of how deeply normalized this behavior has become."
          }
        ]
      },
      {
        id: "p42",
        text: `Earlier in the day, papa had pulled me into his study to stand crooked in front of him. He'd regarded me carefully: the first few times were with a gentle fondness, but it quickly built into a rabid fear such that by the time he could say anything at all, the words availed themselves to him as a sustained stammer. It's important you know/I want you to remember/Please, do. Sigh. I think this will be good for you.`,
        annotations: [
          {
            start: 143,
            end: 295,
            text: "the first few times were with a gentle fondness, but it quickly built into a rabid fear such that by the time he could say anything at all, the words availed themselves to him as a sustained stammer.",
            type: "character",
            title: "Papa's Failed Protection — Love Dissolving Into Fear",
            analysis: "Papa sees his son and his fondness transforms into 'rabid fear.' He knows something is wrong. He wants to say something. But he can't. The progression — fondness → fear → stammer → silence — is a cascade of failed protection. Papa sees the damage but cannot find language for it. His attempts fragment into sentence starts: 'It's important you know/I want you to remember/Please, do.' The slashes between phrases are not dialogue tags — they're interruptions, false starts, collapses. Papa is trying to warn Tolu about Mama and cannot."
          },
          {
            start: 296,
            end: 401,
            text: "It's important you know/I want you to remember/Please, do. Sigh. I think this will be good for you.",
            type: "technique",
            title: "Slash Punctuation as Emotional Collapse",
            analysis: "The forward slashes ('/') are an unusual punctuation choice. They're not em-dashes (which would indicate interruption by another speaker) or ellipses (which would indicate trailing off). Slashes indicate alternatives — as in 'and/or.' They suggest Papa is trying multiple versions of the same sentence simultaneously, each one failing. The final 'I think this will be good for you' — the boarding school — is his solution: get Tolu out. He can't name the problem but he can try to remove Tolu from it."
          }
        ]
      },
      {
        id: "p43",
        text: `Mama understood that the best way to confront an issue was to sit within it. And if she were to convince me to stay at home, with her, then this was the right way to do it. So, at dusk, just before I was to fetch my mattress from outside, we sat on my bedframe: her with a mouth full of warnings, me with an itchy dry throat and the growing suspicion that I did not mop under my bed well enough, and the gentle drying smell of urine, settling into the cracks where my floor met my wall.`,
        annotations: [
          {
            start: 0,
            end: 65,
            text: "Mama understood that the best way to confront an issue was to sit within it.",
            type: "theme",
            title: "Mama's Philosophy Weaponized",
            analysis: "This sounds profound: to confront an issue, sit within it. But 'sitting within it' means forcing a child to sit in the smell of his own bed-wetting while she tells him the world is dangerous and only she is safe. The 'issue' she's confronting isn't his bed-wetting — it's his potential escape to boarding school. She weaponizes the shame of his body to argue against his freedom. This is the darkest sentence in the story, and it's delivered with the same calm analytical tone as the bean-water description."
          }
        ]
      },
      {
        id: "p44",
        text: `Eventually the sun set and mother was still talking. My thoughts drifted to my mattress, laid against the wall to catch sunlight, that was certainly now amassing critters crawling into the spaces between fibre and foam. Mama had discovered a cracked spigot behind which years of pressure lay; after broaching the conversation of avoiding embarrassment amongst my mates, she found that the topic of keeping ones self holy wasn't far behind. That touch was sacred, a bond shared between Mother and Son.`,
        annotations: [
          {
            start: 317,
            end: 424,
            text: "she found that the topic of keeping ones self holy wasn't far behind. That touch was sacred, a bond shared between Mother and Son.",
            type: "theme",
            title: "The Revelation — 'Touch is Sacred, Between Mother and Son'",
            analysis: "This is the story's most disturbing passage, deliberately obscured by Mama's religious language. 'Touch was sacred, a bond shared between Mother and Son.' Read in context of everything that precedes it — the possessiveness, the restrictions, the prevention of boarding school, the later repetition — this is the disclosure of inappropriate physical contact framed as spiritual instruction. Mama calls it 'holy.' She calls it a 'bond.' The capital letters on 'Mother and Son' make it doctrinal, as though it's scripture. The narrator records this without commentary — which is itself the most devastating commentary. He was twelve and had no framework to name what was happening."
          }
        ]
      },
      {
        id: "p45",
        text: `Then came the warning of eating food from different households – it is impossible for one to know what people do in their kitchens. And then, finally, a return to the allure of the temptations of young women, skanks with curving fresh, learning for the first time that their newfound dimples were gloves for willing hands. I was to be wary of such inquisitive minds and in turn, banish curiosity, lest I end up with a soul tie. The way Mama described it, lowering her voice to scrape the top of the topic, conveyed the filth to which I was to regard this allure of the flesh. Such touch is sacred, only between Mother and Son. Accordingly, I did not go to boarding school.`,
        annotations: [
          {
            start: 385,
            end: 458,
            text: "Such touch is sacred, only between Mother and Son. Accordingly, I did not go to boarding school.",
            type: "theme",
            title: "The Second Repetition — 'Accordingly'",
            analysis: "The phrase repeats, now with 'only' added — 'ONLY between Mother and Son.' The word 'accordingly' is the most chilling word in the story. It means 'as a result.' The result of this ideology is that Tolu stays home. The word is logical, clinical, as if one naturally follows from the other. 'Mama controls my body, therefore I don't leave.' The narrator doesn't scream, doesn't cry, doesn't resist. He says 'accordingly.' This is what the title means: dazed. He is so deep inside the abuse that the connection between 'touch is sacred between us' and 'I don't leave' seems logical."
          },
          {
            start: 107,
            end: 256,
            text: "a return to the allure of the temptations of young women, skanks with curving fresh, learning for the first time that their newfound dimples were gloves for willing hands.",
            type: "language",
            title: "Mama's Language Colonizing the Narrator's Prose",
            analysis: "'Skanks with curving fresh' — this isn't Tolu's vocabulary. This is Mama's contempt filtered through Tolu's memory. 'Dimples were gloves for willing hands' — the young women's bodies are described as traps, as things designed to catch men. This misogynistic framing has been installed in Tolu by Mama, and the narrator reproduces it without critique. The story trusts the reader to recognize this as Mama's voice, not Tolu's truth. It's reported speech without quotation marks — colonized thought."
          }
        ]
      }
    ]
  },
  {
    id: "stew",
    title: "VI. Mama Misturat's Stew",
    subtitle: "Bosude Close — Present",
    paragraphs: [
      {
        id: "p46",
        text: `Mama Misturat is quiet when I ask if she knows where to find a mother that has slipped between the cracks. I wipe my mouth and put down the plate she'd handed me eagerly when I walked into the room. If soul ties truly existed the way mama described them — a thing that when pressed to the lips twisted the innermost man up and away from God and home, then it had to be Mama Misturat's stew.`,
        annotations: [
          {
            start: 38,
            end: 100,
            text: "where to find a mother that has slipped between the cracks",
            type: "language",
            title: "Phrasing the Unphrased",
            analysis: "Not 'my mother' or 'Mama' but 'a mother that has slipped between the cracks.' The indefinite article ('a mother') distances the personal into the universal. 'Slipped between the cracks' — a common phrase, but here it's literal: in this story's world, things really do slip between cracks (ghosts from boils in concrete, messages in tile grout). Mama has become one of the lost things that the world's infrastructure fails to contain."
          },
          {
            start: 139,
            end: 349,
            text: "If soul ties truly existed the way mama described them — a thing that when pressed to the lips twisted the innermost man up and away from God and home, then it had to be Mama Misturat's stew.",
            type: "theme",
            title: "Reclaiming 'Soul Tie' — Mama's Weapon Becomes Tolu's Pleasure",
            analysis: "Mama used 'soul tie' as a threat — something that pulls you away from God and home (i.e., from her). Tolu takes this concept and applies it to stew. He's reclaiming Mama's language for his own purpose: if being bound to something through the lips is a soul tie, then Mama Misturat's stew is his soul tie. And it's good. It nourishes. It 'shines into every corner.' This is the story's first act of liberation: using Mama's vocabulary against her framework."
          }
        ]
      },
      {
        id: "p47",
        text: `It was thick, with a wicked bite. It stung on its way in, but only briefly, just to shake the flesh, remind it that it lives. Then it ran downwards, holding a fire that shines into every corner, dispelling the weight of darkness, such that as it settled in the belly, the hot air left in its wake left you light on your feet.`,
        annotations: [
          {
            start: 0,
            end: 311,
            text: "The stew passage",
            type: "imagery",
            title: "The Anti-Dimness — Stew as Light",
            analysis: "This is the direct opposite of the opening's 'dim.' The stew is fire, light, life. It 'shines into every corner, dispelling the weight of darkness.' This is a literal reversal of Mama's cosmological poem ('nothing was ever quite as bright again'). Mama Misturat's stew restores brightness. It 'reminds the flesh that it lives' — a counter-theology to Mama's insistence on being transient and unattached. The stew roots you in your body. It makes the body real and good. This is the story's ethical position: the body is not dirty or dangerous (as Mama taught), but alive and worth nourishing."
          }
        ]
      },
      {
        id: "p48",
        text: `"Why are you looking for her?"\n"Well, it seems irresponsible to misplace a mother."\nMama Misturat shakes her head.\n"You can't misplace something that wanders off on its own."`,
        annotations: [
          {
            start: 82,
            end: 163,
            text: `"You can't misplace something that wanders off on its own."`,
            type: "character",
            title: "Mama Misturat's Wisdom — Correcting the Frame",
            analysis: "Tolu frames Mama's disappearance as his failure ('irresponsible to misplace a mother'). Mama Misturat corrects this: you didn't lose her, she left. This is the story's most important reframing. The abused child blames himself for the abuser's absence. The wise figure gently insists: this was not your doing. The linguistic shift from 'misplace' (accidental, implies fault) to 'wanders off on its own' (intentional, autonomous) is a therapeutic intervention disguised as dialogue."
          }
        ]
      },
      {
        id: "p49",
        text: `"All lost things slip somewhere into the thickets."`,
        annotations: [
          {
            start: 0,
            end: 51,
            text: `"All lost things slip somewhere into the thickets."`,
            type: "structure",
            title: "The Direction — Fairy Tale Gate",
            analysis: "Mama Misturat points toward the thickets. This is a fairy tale structure: the wise woman at the edge of the village directs the hero into the dark forest. The story has been realistic-magical up to this point; now it shifts into quest/myth territory. The thickets are the unconscious, the repressed, the place where lost things (laughter, voice, memory, childhood) accumulate. This line is the story's pivot from domestic drama to psychic journey."
          }
        ]
      }
    ]
  },
  {
    id: "river",
    title: "VII. The River of Lost Things",
    subtitle: "The Thickets — Timeless",
    paragraphs: [
      {
        id: "p50",
        text: `After an hour, falling into the tangle of vine and thorn, I realise I have misplaced my laugh. The cackling in the trees draws my attention. First geckos, then lizards, and then, I swear it, a large crocodile, leap from tree to tree watching me with chattering snouts.`,
        annotations: [
          {
            start: 47,
            end: 87,
            text: "I realise I have misplaced my laugh.",
            type: "theme",
            title: "The Lost Laugh — Joy as Object",
            analysis: "In this world, laughter is something you can misplace — like keys or a phone. This literalizes the psychological reality: trauma doesn't destroy joy in one dramatic moment. You just... notice one day that it's gone. The word 'misplaced' (not 'lost') is precise and important: something misplaced might still be findable. The laugh wasn't taken or destroyed — it slipped away while Tolu wasn't looking. This connects back to Mama's doorway-thieves: something was stolen from him in a transition he didn't notice."
          }
        ]
      },
      {
        id: "p51",
        text: `I wonder where I lost it. Mama Fatima noticed that she had not heard it around for many years, from even before papa died. I feel like I must have had it roaring inside me at various points? Did it quietly fall out of my throat at some point? Maybe with a cough or snide comment. Was it stolen? Who would be able to reach into my throat and twirl my mirth around their finger, to spool it out like honey? Honey can sweeten lips, grease hinges, draw out flies, and speak to bees.`,
        annotations: [
          {
            start: 176,
            end: 310,
            text: "Who would be able to reach into my throat and twirl my mirth around their finger, to spool it out like honey?",
            type: "imagery",
            title: "Mirth as Honey — Extraction as Theft",
            analysis: "Someone reached into his throat and spooled his joy out like honey from a jar. The image is intimate and violating — a finger inside his mouth, extracting something golden and vital. Given the flashback scene, this image carries unmistakable bodily overtones. The theft of joy is figured as a physical intrusion. 'Honey can sweeten lips' — the extracted mirth is useful to the thief, not the victim. Mama sweetened her own life (control, closeness, possession) by extracting his capacity for joy."
          }
        ]
      },
      {
        id: "p52",
        text: `I rumble my voice around in my throat, and find that it does not snag a laugh. Very soon, as I walk further, I find that the voice itself dwindles until it is barely a hum. The sound within me is then replaced by the gentle roar of a river that arrives from the thicket and snakes outwards, forever. Next to it a sign:\nThis way to lost things.`,
        annotations: [
          {
            start: 0,
            end: 303,
            text: "Voice dwindles to the river",
            type: "structure",
            title: "The Voice-to-River Transition — Self Dissolves Into Quest",
            analysis: "First Tolu loses his laugh, then his voice. As his individual capacity for expression diminishes, the river appears — as if the river IS his lost voice, externalized and flowing. 'The sound within me is then replaced by the gentle roar of a river' — his interior sound becomes the river's sound. This is a dissolution of self into landscape that mirrors the mythic register the story is entering. He is becoming 'transient and shifting, like water' — but not by Mama's prescription. By his own need."
          }
        ]
      },
      {
        id: "p53",
        text: `I had been following the river for three silent days, listening to endless babbling and cooing. At some point, the thicket became a forest and then the forest fell away, and it became just the river and I, twisting through otherwise arid and endless landscape. After a million footsteps, one after the other, I had come to think of myself as part river.`,
        annotations: [
          {
            start: 223,
            end: 354,
            text: "After a million footsteps, one after the other, I had come to think of myself as part river.",
            type: "theme",
            title: "Becoming Water — Mama's Prescription Fulfilled Differently",
            analysis: "Tolu becomes water. But this isn't Mama's detachment — this is communion. He's not floating above experience; he's merging with something ancient and purposeful. The river has a destination (lost things); Mama's water had none. This distinction is the story's deepest argument: being like water is not the same as being nothing. Water has force, direction, memory. Tolu's merger with the river is not self-erasure but self-expansion."
          }
        ]
      },
      {
        id: "p54",
        text: `Memories streamed in from a distant past, one where a bubble rose from the surface of the current, and then another, and then another, and soon the bubbles were a beautiful woman, who soaked light within her till it emerged as rainbow cloth. All in the nearby town marveled, watching her shimmer in the sun and water the soil, as she walked through the marketplace. The men all swore their love was real until they saw that, since her hands were water, when market women pressed gifts of cowries and pieces of glass and polished stone into her palms, they were rinsed in her flesh and clattered onto the floor in dead thuds. The men and women shook their heads. What use was a wife that could not hold a broom or a ladle or a husband tight at night.`,
        annotations: [
          {
            start: 0,
            end: 693,
            text: "The water woman parable",
            type: "technique",
            title: "Embedded Myth — Strength and Structural Risk",
            analysis: "This embedded story-within-the-story is the narrative's most ambitious passage and also its one structural weakness. The water woman parable is thematically perfect: a being rejected because she can't hold things, can't perform domestic labor, can't grip. But its mode — a folktale narrated at distance — breaks from the close-in, present-tense interiority that has driven the story. It reads more like an authorial interpolation than something Tolu would narrate while losing his voice by a river. For the Storytelling rubric, this is the passage that keeps the story at L4-L5 rather than a clean L5: it leans toward summary rather than scene. That said, the content is extraordinary."
          }
        ]
      },
      {
        id: "p55",
        text: `All let her be after that, a lonely fountain in the middle of a marketplace. Until another market woman, seeing how a river can hold a child and a boat and the sun at noon and the moon at the height of night, asked herself: what is an open palm? So she took the beautiful woman's hand and found gentle pressure, like standing underneath a waterfall. The market woman led the water woman away and now, many and many years later, I was walking by this endless river, feeling water slosh in my shoes and remembering the days when my ancestors surged like current.`,
        annotations: [
          {
            start: 104,
            end: 236,
            text: "seeing how a river can hold a child and a boat and the sun at noon and the moon at the height of night, asked herself: what is an open palm?",
            type: "theme",
            title: "What Is An Open Palm? — The Story's Counter-Philosophy",
            analysis: "The market woman doesn't ask 'how do I fix her?' She asks 'what is an open palm?' — she redefines the terms. An open palm isn't empty, it's available. It holds the way water holds: by surrounding, not gripping. This is the story's counter-philosophy to Mama's control. Mama grips — her love is possessive, restrictive, cage-like. The market woman's love is open-palmed, like water. Both are 'like water,' but one is a prison and the other is a home. The story reclaims the water motif from Mama's toxic version."
          }
        ]
      }
    ]
  },
  {
    id: "bat",
    title: "VIII. The Wingless Bat",
    subtitle: "The Riverbank — After Days",
    paragraphs: [
      {
        id: "p56",
        text: `At the bend of the river, I find a small wingless bat. It stands very still at the bank; it was only by the slight wiggle of its ears in response to the spray of rushing water that I knew it was alive.`,
        annotations: [
          {
            start: 32,
            end: 53,
            text: "a small wingless bat",
            type: "character",
            title: "The Wingless Bat — The Final Guide",
            analysis: "A bat without wings. The essential defining feature of a bat (flight) has been removed. And yet it stands, it listens, it persists. This is the story's mirror for Tolu: something that has lost what should be fundamental to its nature, yet continues to exist. The bat will later refuse the obvious reading ('I must be looking for my wings') and insist that it is 'a wingless bat. It is who I am.' This is the story's most radical philosophical move: some losses are not recoverable, and that's identity, not tragedy."
          }
        ]
      },
      {
        id: "p57",
        text: `"Hello. What are you looking at?"\nThe bat does not turn, but its ears do twitch. This gives me some comfort. My voice has gained a pleasant scratch to it. I cut my teeth nicely on it, itching at the t's.\n"Is this not boring? There's nothing to see."\nThe bat replies in a quiet flutter.\n"Not if you know what to look for."`,
        annotations: [
          {
            start: 77,
            end: 182,
            text: "My voice has gained a pleasant scratch to it. I cut my teeth nicely on it, itching at the t's.",
            type: "language",
            title: "Voice as Texture — The Sound of Recovery",
            analysis: "After days of silence, Tolu's voice returns changed — scratchy, textured. 'Cut my teeth nicely on it' makes his own voice a new surface to explore. 'Itching at the t's' — the consonant 't' requires tongue-to-palate contact, and he's savoring it. This is a person relearning embodiment. The pleasure he takes in the physical production of speech is the body reclaiming itself from numbness. This is the un-dazing."
          }
        ]
      },
      {
        id: "p58",
        text: `"How do you know I've lost something?"\nThe bat is silent. Its eyes narrow. I look into the water and find that the water has grown turbulent, thrashing around something dark within itself.\n"Everyone has lost something."`,
        annotations: [
          {
            start: 106,
            end: 187,
            text: "the water has grown turbulent, thrashing around something dark within itself.",
            type: "imagery",
            title: "The River Responds — Water as Psyche",
            analysis: "The river doesn't just contain lost things — it reacts to the conversation. As they approach the truth, the water becomes turbulent. Something dark is inside it, struggling. The river is Tolu's unconscious, and the dark thing within it is the repressed knowledge of what happened to him. 'Thrashing' — the repressed material is violent, not passive. It wants out. The water is psyche, and the story's climax will be the eruption of what lies beneath."
          }
        ]
      },
      {
        id: "p59",
        text: `"You're looking for your wings?"\nThe bat rolls its eyes.\n"It's easy to think that just because something is obviously gone, then we must have misplaced it. I am a wingless bat. It is who I am. I can not be bothered finding something I have not thrown away."`,
        annotations: [
          {
            start: 57,
            end: 263,
            text: `"It's easy to think that just because something is obviously gone, then we must have misplaced it. I am a wingless bat. It is who I am. I can not be bothered finding something I have not thrown away."`,
            type: "theme",
            title: "Identity vs. Lack — The Story's Most Important Speech",
            analysis: "This is the bat's philosophical thesis, and it applies directly to Tolu. Not everything that appears to be lost was misplaced. Some things were never there. Some absences are identity, not injury. The bat wasn't born with wings and lost them — it IS wingless. 'I have not thrown away' — you can only lose what you once possessed. This reframes Tolu's search: maybe he's not looking for Mama (who chose to leave) or even his laugh (which was stolen). Maybe he's looking for the thing he never had: the right to scream."
          }
        ]
      },
      {
        id: "p60",
        text: `I look deeper into the water, squinting harder and harder as the bat recommended. But rather than seeing a mop of hair or a stretch of skin, out of the water instead, explodes a curling scream that leaps out of the river with a full-bodied horror. In the scream, I see a blinding light, a chattering laugh, and then a slice of something dark and slick, before it reaches out for my jaw, unhinges it, and slips down into my throat to call it home.`,
        annotations: [
          {
            start: 0,
            end: 454,
            text: "The climax — the scream from the water",
            type: "structure",
            title: "The Climax — What Was Lost Returns as Scream",
            analysis: "Tolu didn't find Mama. He found a scream. The thing the river held for him was not a person but an unexpressed response to what was done to him. The scream 'explodes' — a word with connotations of violence, release, birth. It contains 'a blinding light' (the un-dimming), 'a chattering laugh' (the misplaced joy), and 'a slice of something dark and slick' (the memory of abuse, visceral and bodily). The scream reaches for his jaw, 'unhinges it' — opens his mouth wider than he ever could on his own — and 'slips down into his throat to call it home.' His lost voice isn't found outside; it re-enters him. Recovery here is not the return of the mother but the return of the capacity to feel and express horror at what she did. The story ends not with resolution but with the first sound of a boy who has been silent his whole life finally screaming. The scream is home."
          },
          {
            start: 246,
            end: 454,
            text: "it reaches out for my jaw, unhinges it, and slips down into my throat to call it home.",
            type: "technique",
            title: "The Final Sentence — Inversion of Mama's Touch",
            analysis: "Something reaches for Tolu's body — but this time, it's his own repressed scream, not Mama's hands. It 'unhinges' his jaw — violent, snake-like, the kind of opening required for something larger than speech. It 'slips down into his throat' — the same throat that lost its laugh, that lost its voice. 'To call it home' — the throat is home. The body is home. This inverts everything Mama taught: the body was dangerous, touch was sacred-between-them, the flesh was filthy. The scream says: this body is mine, and it is where I live. The final three words — 'call it home' — are the story's thesis, its resolution, and its most devastating image, all at once."
          }
        ]
      }
    ]
  }
];

const typeColors = {
  structure: { bg: "#2a1f3d", border: "#8b5cf6", label: "Structure" },
  language: { bg: "#1f2d3d", border: "#3b82f6", label: "Language" },
  imagery: { bg: "#1f3d2a", border: "#10b981", label: "Imagery" },
  theme: { bg: "#3d2a1f", border: "#f59e0b", label: "Theme" },
  character: { bg: "#3d1f2a", border: "#ec4899", label: "Character" },
  voice: { bg: "#2a3d1f", border: "#84cc16", label: "Voice" },
  technique: { bg: "#1f3d3d", border: "#06b6d4", label: "Technique" },
  worldbuilding: { bg: "#3d3d1f", border: "#eab308", label: "Worldbuilding" },
  weakness: { bg: "#3d1f1f", border: "#ef4444", label: "Area for Growth" }
};

export default function StoryAnalysis() {
  const [activeAnnotation, setActiveAnnotation] = useState(null);
  const [activeSection, setActiveSection] = useState(0);
  const [filter, setFilter] = useState("all");
  const [showRubric, setShowRubric] = useState(false);
  const panelRef = useRef(null);
  const storyRef = useRef(null);

  const allAnnotations = sections.flatMap(s => s.paragraphs.flatMap(p => p.annotations.map(a => ({...a, pId: p.id, sId: s.id}))));
  const types = [...new Set(allAnnotations.map(a => a.type))];

  const filteredCheck = (type) => filter === "all" || filter === type;

  useEffect(() => {
    if (activeAnnotation && panelRef.current) {
      panelRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeAnnotation]);

  const renderParagraph = (para) => {
    const annots = para.annotations.filter(a => filteredCheck(a.type));
    if (annots.length === 0) {
      return <p key={para.id} style={styles.paragraph}>{para.text}</p>;
    }

    // For simplicity, make the whole paragraph clickable for its first annotation
    // and show highlight spans for annotated portions
    const firstAnnot = annots[0];

    return (
      <div key={para.id} style={styles.paragraphWrap}>
        <p
          style={{
            ...styles.paragraph,
            cursor: 'pointer',
            borderLeft: `3px solid ${typeColors[firstAnnot.type]?.border || '#666'}`,
            paddingLeft: '16px',
            transition: 'all 0.2s ease',
            background: activeAnnotation?.pId === para.id ? 'rgba(255,255,255,0.04)' : 'transparent',
            borderRadius: '4px'
          }}
          onClick={() => setActiveAnnotation(activeAnnotation?.pId === para.id && activeAnnotation?.title === firstAnnot.title ? null : {...firstAnnot, pId: para.id})}
        >
          {para.text}
        </p>
        {annots.length > 1 && (
          <div style={styles.multiAnnot}>
            {annots.map((a, i) => (
              <button
                key={i}
                onClick={() => setActiveAnnotation({...a, pId: para.id})}
                style={{
                  ...styles.annotTag,
                  borderColor: typeColors[a.type]?.border || '#666',
                  background: activeAnnotation?.title === a.title ? typeColors[a.type]?.bg : 'transparent',
                  color: typeColors[a.type]?.border || '#999'
                }}
              >
                {a.title.split('—')[0].trim()}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  const totalAnnotations = allAnnotations.length;

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:ital,wght@0,400;0,500;0,700;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0a0f1a; }
        ::-webkit-scrollbar-thumb { background: #2a3040; border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: #3a4050; }
      `}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div>
            <h1 style={styles.title}>DAZED AND ABUSED IN WATERFALL OJODU</h1>
            <p style={styles.subtitle}>by jesutomisin ipinmoye — Interactive Literary Analysis</p>
          </div>
          <div style={styles.headerRight}>
            <span style={styles.annotCount}>{totalAnnotations} annotations</span>
            <button
              onClick={() => setShowRubric(!showRubric)}
              style={{...styles.rubricBtn, background: showRubric ? '#d4a373' : 'transparent', color: showRubric ? '#0a0f1a' : '#d4a373'}}
            >
              {showRubric ? '✕ Close' : '◈ Rubric Scores'}
            </button>
          </div>
        </div>
      </header>

      {/* Rubric Panel */}
      {showRubric && (
        <div style={styles.rubricPanel}>
          <div style={styles.rubricGrid}>
            {Object.values(RUBRIC).map(r => (
              <div key={r.label} style={styles.rubricCard}>
                <div style={styles.rubricHeader}>
                  <span style={styles.rubricLabel}>{r.label}</span>
                  <span style={styles.rubricScore}>{r.score} — {r.points}</span>
                </div>
                <p style={styles.rubricSummary}>{r.summary}</p>
                <p style={styles.rubricDetail}>{r.detail}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Instruction banner */}
      <div style={styles.instructionBanner}>
        <span style={{fontSize: '14px'}}>Click any highlighted paragraph to reveal its analysis. Paragraphs with multiple annotations show additional buttons below.</span>
      </div>

      {/* Filter bar */}
      <div style={styles.filterBar}>
        <button
          onClick={() => setFilter("all")}
          style={{...styles.filterBtn, background: filter === "all" ? '#d4a373' : 'transparent', color: filter === "all" ? '#0a0f1a' : '#a0a0a0'}}
        >All</button>
        {types.map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            style={{
              ...styles.filterBtn,
              background: filter === t ? typeColors[t]?.border : 'transparent',
              color: filter === t ? '#0a0f1a' : typeColors[t]?.border || '#a0a0a0',
              borderColor: typeColors[t]?.border || '#333'
            }}
          >
            {typeColors[t]?.label || t}
          </button>
        ))}
      </div>

      {/* Main content */}
      <div style={styles.main}>
        {/* Section nav */}
        <nav style={styles.sectionNav}>
          {sections.map((s, i) => (
            <button
              key={s.id}
              onClick={() => {
                setActiveSection(i);
                setActiveAnnotation(null);
                if (storyRef.current) storyRef.current.scrollTo({top: 0, behavior: 'smooth'});
              }}
              style={{
                ...styles.sectionBtn,
                background: activeSection === i ? 'rgba(212,163,115,0.15)' : 'transparent',
                borderColor: activeSection === i ? '#d4a373' : '#1a2030',
                color: activeSection === i ? '#d4a373' : '#708090'
              }}
            >
              <span style={styles.sectionNum}>{s.title.split('.')[0]}</span>
              <span style={styles.sectionTitle}>{s.title.split(' ').slice(1).join(' ')}</span>
            </button>
          ))}
        </nav>

        {/* Story text */}
        <div ref={storyRef} style={styles.storyPane}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionHeading}>{sections[activeSection].title}</h2>
            <p style={styles.sectionSub}>{sections[activeSection].subtitle}</p>
          </div>
          <div style={styles.storyContent}>
            {sections[activeSection].paragraphs.map(p => renderParagraph(p))}
          </div>
          {activeSection < sections.length - 1 && (
            <button
              onClick={() => {
                setActiveSection(activeSection + 1);
                setActiveAnnotation(null);
                if (storyRef.current) storyRef.current.scrollTo({top: 0, behavior: 'smooth'});
              }}
              style={styles.nextBtn}
            >
              Next: {sections[activeSection + 1].title} →
            </button>
          )}
        </div>

        {/* Analysis panel */}
        <div ref={panelRef} style={styles.analysisPane}>
          {activeAnnotation ? (
            <div style={styles.analysisContent}>
              <div style={{
                ...styles.analysisType,
                background: typeColors[activeAnnotation.type]?.bg,
                borderColor: typeColors[activeAnnotation.type]?.border
              }}>
                <span style={{color: typeColors[activeAnnotation.type]?.border, fontWeight: 700, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1.5px'}}>
                  {typeColors[activeAnnotation.type]?.label}
                </span>
              </div>
              <h3 style={styles.analysisTitle}>{activeAnnotation.title}</h3>
              {activeAnnotation.text && activeAnnotation.text.length < 200 && (
                <blockquote style={styles.quote}>
                  "{activeAnnotation.text}"
                </blockquote>
              )}
              <p style={styles.analysisText}>{activeAnnotation.analysis}</p>
              <button
                onClick={() => setActiveAnnotation(null)}
                style={styles.closeBtn}
              >
                Close ✕
              </button>
            </div>
          ) : (
            <div style={styles.emptyPanel}>
              <div style={styles.emptyIcon}>◇</div>
              <p style={styles.emptyText}>Select a highlighted paragraph to see its literary analysis</p>
              <p style={styles.emptyHint}>Each annotation examines technique, meaning, and craft</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'DM Sans', sans-serif",
    background: '#0a0f1a',
    color: '#e0d6c8',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column'
  },
  header: {
    background: 'linear-gradient(180deg, #0f1520 0%, #0a0f1a 100%)',
    borderBottom: '1px solid #1a2030',
    padding: '20px 24px',
    position: 'sticky',
    top: 0,
    zIndex: 100
  },
  headerInner: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1600px',
    margin: '0 auto',
    flexWrap: 'wrap',
    gap: '12px'
  },
  title: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '22px',
    fontWeight: 700,
    color: '#f0e6d3',
    letterSpacing: '2px'
  },
  subtitle: {
    fontSize: '13px',
    color: '#708090',
    marginTop: '4px',
    fontStyle: 'italic'
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px'
  },
  annotCount: {
    fontSize: '12px',
    color: '#708090',
    background: '#141a28',
    padding: '4px 10px',
    borderRadius: '12px'
  },
  rubricBtn: {
    border: '1px solid #d4a373',
    borderRadius: '6px',
    padding: '6px 14px',
    fontSize: '13px',
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'all 0.2s'
  },
  rubricPanel: {
    background: '#0f1520',
    borderBottom: '1px solid #1a2030',
    padding: '20px 24px',
    overflowX: 'auto'
  },
  rubricGrid: {
    display: 'flex',
    gap: '16px',
    maxWidth: '1600px',
    margin: '0 auto'
  },
  rubricCard: {
    flex: '1 1 300px',
    background: '#141a28',
    borderRadius: '8px',
    padding: '16px',
    border: '1px solid #1a2030'
  },
  rubricHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px'
  },
  rubricLabel: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '18px',
    fontWeight: 700,
    color: '#d4a373'
  },
  rubricScore: {
    fontSize: '13px',
    color: '#10b981',
    fontWeight: 700,
    background: 'rgba(16,185,129,0.1)',
    padding: '2px 8px',
    borderRadius: '4px'
  },
  rubricSummary: {
    fontSize: '13px',
    lineHeight: 1.6,
    color: '#b0a898',
    marginBottom: '10px'
  },
  rubricDetail: {
    fontSize: '12px',
    lineHeight: 1.6,
    color: '#708090'
  },
  instructionBanner: {
    background: 'rgba(212,163,115,0.06)',
    borderBottom: '1px solid #1a2030',
    padding: '10px 24px',
    textAlign: 'center',
    color: '#8a7a6a'
  },
  filterBar: {
    display: 'flex',
    gap: '6px',
    padding: '12px 24px',
    borderBottom: '1px solid #1a2030',
    overflowX: 'auto',
    flexWrap: 'wrap'
  },
  filterBtn: {
    border: '1px solid #2a3040',
    borderRadius: '16px',
    padding: '4px 12px',
    fontSize: '12px',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    transition: 'all 0.2s',
    whiteSpace: 'nowrap'
  },
  main: {
    display: 'flex',
    flex: 1,
    overflow: 'hidden',
    maxWidth: '1600px',
    margin: '0 auto',
    width: '100%'
  },
  sectionNav: {
    width: '180px',
    minWidth: '180px',
    borderRight: '1px solid #1a2030',
    padding: '12px 8px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  sectionBtn: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: '10px 12px',
    border: '1px solid transparent',
    borderRadius: '6px',
    cursor: 'pointer',
    background: 'transparent',
    fontFamily: "'DM Sans', sans-serif",
    transition: 'all 0.2s',
    textAlign: 'left'
  },
  sectionNum: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '12px',
    fontWeight: 700,
    opacity: 0.5,
    marginBottom: '2px'
  },
  sectionTitle: {
    fontSize: '13px',
    fontWeight: 500,
    lineHeight: 1.3
  },
  storyPane: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px 32px',
    maxHeight: 'calc(100vh - 180px)'
  },
  sectionHeader: {
    marginBottom: '28px',
    paddingBottom: '16px',
    borderBottom: '1px solid #1a2030'
  },
  sectionHeading: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '28px',
    fontWeight: 700,
    color: '#f0e6d3',
    marginBottom: '4px'
  },
  sectionSub: {
    fontSize: '14px',
    color: '#708090',
    fontStyle: 'italic'
  },
  storyContent: {
    maxWidth: '680px'
  },
  paragraph: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '17px',
    lineHeight: 1.85,
    color: '#d0c6b8',
    marginBottom: '16px'
  },
  paragraphWrap: {
    marginBottom: '20px'
  },
  multiAnnot: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
    marginTop: '6px',
    paddingLeft: '19px'
  },
  annotTag: {
    border: '1px solid',
    borderRadius: '4px',
    padding: '2px 8px',
    fontSize: '11px',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500,
    transition: 'all 0.2s'
  },
  analysisPane: {
    width: '380px',
    minWidth: '380px',
    borderLeft: '1px solid #1a2030',
    overflowY: 'auto',
    maxHeight: 'calc(100vh - 180px)',
    background: '#0c1120'
  },
  analysisContent: {
    padding: '24px'
  },
  analysisType: {
    display: 'inline-block',
    padding: '4px 12px',
    borderRadius: '4px',
    border: '1px solid',
    marginBottom: '16px'
  },
  analysisTitle: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '22px',
    fontWeight: 700,
    color: '#f0e6d3',
    lineHeight: 1.3,
    marginBottom: '16px'
  },
  quote: {
    fontFamily: "'Cormorant Garamond', serif",
    fontSize: '15px',
    fontStyle: 'italic',
    color: '#a09888',
    borderLeft: '2px solid #2a3040',
    paddingLeft: '14px',
    marginBottom: '20px',
    lineHeight: 1.7
  },
  analysisText: {
    fontSize: '14px',
    lineHeight: 1.8,
    color: '#b0a898'
  },
  closeBtn: {
    marginTop: '20px',
    background: 'transparent',
    border: '1px solid #2a3040',
    borderRadius: '6px',
    padding: '6px 14px',
    color: '#708090',
    fontSize: '12px',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif"
  },
  emptyPanel: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    minHeight: '400px',
    padding: '24px',
    textAlign: 'center'
  },
  emptyIcon: {
    fontSize: '48px',
    color: '#1a2030',
    marginBottom: '16px'
  },
  emptyText: {
    fontSize: '15px',
    color: '#4a5060',
    marginBottom: '8px',
    fontFamily: "'Cormorant Garamond', serif"
  },
  emptyHint: {
    fontSize: '12px',
    color: '#2a3040'
  },
  nextBtn: {
    marginTop: '24px',
    background: 'rgba(212,163,115,0.1)',
    border: '1px solid #d4a373',
    borderRadius: '6px',
    padding: '10px 20px',
    color: '#d4a373',
    fontSize: '14px',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 500
  }
};
