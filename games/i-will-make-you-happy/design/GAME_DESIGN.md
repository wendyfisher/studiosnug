````
# ROLE & GOAL
Act as a Principal Frontend Engineer, Creative Web Technologist, and Game Designer. Build **"I Will Make You Happy"**, a complete, lightweight, zero-dependency, browser-native web game ready to deploy directly to GitHub Pages.

- **Zero Bloat:** Use only vanilla HTML5, CSS3, ES6+ JavaScript, HTML5 Canvas, inline SVG, and the Web Audio API. Do NOT use React, TypeScript, npm, bundlers, external CSS/JS CDNs, external audio/image assets, backend servers, or external API keys.
- **Tone:** Playful, delightfully weird, warm, observant, and occasionally funny—like a *cozy indie game* meets a *clever friend*. Never preachy, clinical, or structured like a sterile self-help checklist.

---

# 1. EXACT FILE & ARCHITECTURE BLUEPRINT
Create a clean, modular 4-file build:
1. `index.html` — Semantic shell with the ambient Canvas layer, Constellation header, main interactive stage, Keepsake modal/drawer, Cabinet of Small Wonders archive view, and audio mute toggle.
2. `styles.css` — Full **Bioluminescent Pocket Observatory** styling using `oklch()` colors, CSS relative color syntax, compositor-only animations (`transform`, `opacity`), and responsive mobile/desktop layout.
3. `app.js` — Application state machine, prompt dealer with cooldown weights, Notice+Riff+Pivot comedy/feedback engine, HTML5 Canvas firefly & Polaroid keepsake renderer, Web Audio synthesizer, URL hash router, and `localStorage` persistence.
4. `prompts.json` — Starter library of 15–20 diverse, high-craft prompts (supporting seamless drop-in replacement with a 1,000+ item library).

### Core State Machine
Implement an explicit state machine (`STATE`) with clean transitions:
- **`BATON_ENTRY`** (if `window.location.hash` contains `#p=<id>`): Bypasses onboarding, displays a warm banner (*"[Name] passed you this prompt"*), and jumps directly into that prompt.
- **`CALIBRATE`**: Breathing ambient observatory. Player picks their current energy via three tactile mood pills: `"Low Battery"`, `"Curious"`, or `"Restless"` (zero login).
- **`DRAW`**: Deals a 3-card hand from `prompts.json` filtered by mood and cooldowns—1 **Talk to the Game** (`"talk"`), 1 **Real-World Micro-Quest** (`"quest"`), and 1 **Wildcard** (`"wildcard"`).
- **`INTERACT_TALK`** (Mode A): Player types a response (or uses optional Web Speech API dictation if supported). Canvas fireflies react to typing cadence.
- **`INTERACT_QUEST`** (Mode B): Card flips into a brass-framed "Mission Ticket" with a gentle visual timer/step cue. Player completes the tiny real-world action and reports back what happened.
- **`FEEDBACK`**: Displays the game's specific, witty reply, lights a permanent star in the session's background Constellation, and saves a Specimen Card to `localStorage`.
- **`KEEPSAKE`**: Opens the **Pocket Keepsake Polaroid** preview with one-click **Copy Image to Clipboard** (plus PNG download fallback) and **Pass the Baton** URL hash generator.
- **`CABINET`**: View-only "Cabinet of Small Wonders" shelf showing collected Specimen Cards grouped by category—no streak counters, no guilt, no points.

---

# 2. PROMPT & FEEDBACK DATA SCHEMA (`prompts.json`)
Structure `prompts.json` as an array of prompt objects using this exact schema:
```json
[
  {
    "id": "obs-001",
    "mode": "talk",
    "category": "notice",
    "energy": ["low", "curious"],
    "tone": "observational",
    "prompt": "Tell me about something weirdly beautiful you can see right where you are.",
    "questAction": null,
    "replyHooks": {
      "riffPool": [
        "Honestly, {detail} is the universe showing off for free.",
        "I love that you clocked {detail}. Most people walk right past that kind of quiet magic.",
        "Ten out of ten eye for detail. {detail} deserves its own tiny museum plaque."
      ]
    }
  },
  {
    "id": "qst-002",
    "mode": "quest",
    "category": "connect",
    "energy": ["curious", "restless"],
    "tone": "playful",
    "prompt": "Take a photo of something oddly nice nearby and text it to a friend with zero explanation.",
    "questAction": "Go snap the photo, send it, and come back to tell me what you sent.",
    "replyHooks": {
      "riffPool": [
        "Sending {detail} with zero context is peak chaotic good friendship.",
        "They are going to stare at {detail} for four seconds and smile. Mission accomplished."
      ]
    }
  }
]
```
- **Categories:** `"notice"`, `"connect"`, `"savor"`, `"move"`, `"laugh"`.
- **Modes:** `"talk"`, `"quest"`, `"wildcard"`.
- **Energy:** array containing any of `"low"`, `"curious"`, `"restless"`.

### Client-Side Feedback & Comedy Engine ("Notice + Riff + Pivot")
Build a deterministic, offline-capable response engine in `app.js` that proves the game actually listened—never sounding generic or preachy:
1. **Detail Extraction (`extractDetail`):** Strip filler stopwords and extract the richest concrete noun phrase, sensory adjective + noun, or quoted fragment from the player's input (e.g., `"rainbow light on the leaves"` or `"dented Honda Civic"`) to inject into `{detail}`.
2. **Edge-Case Input Classifier:** Before using standard templates, classify the input:
   - **Grumpy / Cynical** (matches words like *nothing, hate, tired, annoyed, bad, sucks, ugh, meh*): Validate without toxic positivity (e.g., *"Fair. Surviving an annoying day out of pure spite counts as an extreme sport. Want a ridiculously tiny quest, or just permission to sit there?"*).
   - **One-Word / Ultra-Short** (1–2 words): Deadpan appreciation (e.g., *"'{raw}.' Short, blunt, and straight to the point. Respect."*).
   - **Silly / Absurd** (matches exclamation marks, all-caps, or playful keywords like *cat, potato, goblin, wizard, cheese, chaos*): Yes-And escalation.
   - **Literal / Overthinking** (long, hyper-specific input > 18 words): Celebrate the specificity and find the strange poetry in it.
3. **Zero Preachiness Rule:** Never output phrases like *"Gratitude is important for mental health"* or *"Good job practicing mindfulness!"*.

---

# 3. VISUALS, TACTILE "JUICE" & SYNTHESIZED AUDIO
### Visual Direction: Bioluminescent Pocket Observatory
- **Oklch Palette:**
  - Deep twilight indigo background: `oklch(0.18 0.03 265)`
  - Elevated glass-lens card surface: `oklch(0.23 0.035 265 / 0.82)` with `backdrop-filter: blur(12px)` and brass hairline borders (`oklch(0.75 0.12 75 / 0.35)`)
  - Soft seafoam accent: `oklch(0.78 0.14 185)`
  - Warm lantern amber highlight: `oklch(0.80 0.15 70)`
  - Use CSS relative color syntax (`oklch(from var(--accent) calc(l + 0.1) c h)`) for hover/focus glow states.
- **HTML5 Canvas Firefly & Constellation Layer:**
  - Full-viewport background `<canvas>` rendering 25 slow-drifting bioluminescent firefly motes.
  - As the player types in Mode A, increase nearby mote velocity and glow radius in real time based on keystroke cadence.
  - Completing a prompt animates a golden lantern star into the upper Constellation sky and persists it for the session.
- **Tactile Physics & Transitions:**
  - Card deals, hovers, and 3D card flips (`rotateY(180deg)` for Mode B Mission Tickets) must use compositor-only `transform` and `opacity` with spring-like easing: `cubic-bezier(0.16, 1, 0.3, 1)`.
  - On prompt completion, trigger a subtle SVG particle bloom around the submit button.

### Synthesized Web Audio API Engine (Zero Audio Files)
- Initialize `AudioContext` lazily on the first user click/tap (strict browser autoplay compliance) and include a persistent **Mute / Unmute** button.
- **Ambient Observatory Pad:** Optional ultra-soft, detuned dual-oscillator sine pad (`110 Hz` + `110.4 Hz`) through a low-pass `BiquadFilterNode` (`320 Hz`) at very low gain (`0.03`).
- **Keystroke / Card Hover Micro-Ticks:** Subtle filtered noise/sine clicks (`15 ms` exponential decay).
- **Card Flip Whoosh:** Filtered white noise sweeping `400 Hz -> 1800 Hz` over `120 ms`.
- **Completion Chime:** Delicate pentatonic glass-chime arpeggio (C5, E5, G5, B5, D6) using sine + triangle oscillators with staggered `90 ms` offsets and `900 ms` exponential decay.

---

# 4. ZERO-FRICTION SHAREABILITY & LOCAL PERSISTENCE
### Local Persistence (`localStorage`)
- Store state under a single namespaced key (`iwmyh_state_v1`):
  - `specimens`: array of completed prompt records (`{ id, prompt, answer, reply, category, timestamp, seed }`).
  - `cooldowns`: map of `promptId -> timestamp` so recently played prompts are deprioritized until the rest of the pool is explored.
  - `audioMuted`: boolean preference.
- **No Streak Guilt:** Never track missed days or show broken streaks. Show gentle autobiographical stats instead (e.g., *"12 small wonders noticed"*).

### Feature 1: Pocket Keepsake Polaroid (Canvas-to-Clipboard)
- Render a high-DPI (`900x1120`) offscreen `<canvas>` keepsake card styled like a dark observatory Polaroid:
  - Deep indigo-to-amber Oklch-inspired gradient frame with fine brass border.
  - Procedural geometric constellation/starburst SVG-style stamp generated deterministically from the prompt ID + timestamp.
  - Cleanly wrapped typography: the Prompt, the Player's Answer (in warm quotation styling), the Game's Witty Reply, and the Date + `"I Will Make You Happy"` watermark.
- Provide two buttons:
  1. **"Copy Polaroid"** — Converts canvas via `canvas.toBlob()` and writes to clipboard with `navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])`, showing a crisp `"Copied! Paste into any chat"` toast.
  2. **"Save PNG"** — Fallback/direct download (`keepsake-<id>.png`) if clipboard image permissions are unavailable.

### Feature 2: "Pass the Baton" URL Hash Challenges
- Add a **"Dare a Friend (Pass the Baton)"** button on both the Feedback and Keepsake screens.
- Let the player optionally enter their first name (e.g., `"Maya"`), then build a shareable URL using `window.location.origin + window.location.pathname + "#p=" + encodeURIComponent(promptId) + "&from=" + encodeURIComponent(name)`.
- One-click copies the URL to clipboard.
- When anyone opens a `#p=...&from=...` URL, `app.js` immediately loads that exact prompt in `BATON_ENTRY` mode, bypassing the mood screen, and after they answer, invites them to pass a new baton back.

---

# 5. BUILD ORDER, QA CHECKS & DELIVERY
Build and verify the app in these milestones before outputting the final code:
1. **Milestone 1:** HTML structure, Oklch Bioluminescent CSS theme, and 3-card spring layout.
2. **Milestone 2:** `prompts.json` loader, mood-filtered dealer with cooldowns, and Notice+Riff+Pivot comedy engine with all 4 edge-case handlers.
3. **Milestone 3:** HTML5 Canvas firefly/constellation engine and Web Audio API synthesizer (with first-gesture unlock and mute toggle).
4. **Milestone 4:** Offscreen Canvas Polaroid generator + Clipboard API + `#p=...&from=...` Pass-the-Baton URL hash router + `localStorage` Cabinet of Small Wonders.

### QA Verification Checklist
- Verify zero console errors when running via a local static server or `file://` (handle `fetch('prompts.json')` gracefully with an embedded fallback copy of the starter prompts in `app.js` in case the user opens `index.html` directly via `file://`!).
- Verify mobile (`375px` width) and desktop (`1280px+` width) responsiveness—no horizontal overflow, thumb-friendly tap targets.
- Verify `ClipboardItem` gracefully falls back to PNG download on unsupported browsers.

Output the **complete, runnable code** for `index.html`, `styles.css`, `app.js`, and `prompts.json` with zero placeholders or `// TODO` omissions so I can save the files and play immediately.
````