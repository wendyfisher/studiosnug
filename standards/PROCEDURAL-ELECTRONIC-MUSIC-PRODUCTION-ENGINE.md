# Studio Snug · Procedural Electronic Music Production Engine
## Engineering specification for Groove Goblin and future browser games
**Version 1.0 · December 6, 2026 · Research-backed design, not a completed DSP implementation**

### 0. Executive directive

Build a deterministic, score-conditioned electronic production engine, not a random tune generator. The artistic target is original, high-energy club music combining hypnotic progressive development, psychedelic acid sequencing, and the physical impact of big beat and industrial electronica. The player should hear a convincing band that becomes rhythmically complete when they play their assigned percussion. No acoustic-instrument emulation, copyrighted recordings, copied riffs, external audio assets, or runtime dependencies are required. The cited artists are production references, not templates to duplicate.

The current Night Circuit engine in Groove Goblin already has deterministic 32-bar scores, an audio-output clock, electronic patches, and an accompaniment bus. Its key limitation is that it restricts most answering phrases to a few unoccupied eighth-note slots, with only one to three lead attacks per bar and long, fairly static pads. This is a plausible engineering explanation of the sedate result, not a listening-test diagnosis. Preserve its educational code, but replace its sparse composition logic and static timbres. Do not create a separate public game or music laboratory. Use short internal offline test renders and a private soundtrack-preview option within the existing development workflow.

**Non-negotiable priorities, in order:** (1) exact score/transport synchronization; (2) readable player percussion and audible instant hits; (3) compelling core groove; (4) excellent synth timbres and production; (5) evolving arrangement; (6) uniqueness; (7) efficient delivery. Never change the difficulty of the sheet music merely to make the music more exciting. Preserve the 66-level microstep curriculum, grade logic, practice controls, optional fills, replay, and tempo changes.

## 1. Research findings and their engineering implications

- **Groove requires an intelligible pulse plus interesting deviations.** Witek et al. found intermediate syncopation maximized reported movement desire and pleasure in their drum-break stimuli [1]. A house-music study found especially strong groove ratings in clips combining higher bass amplitude and higher syncopation [2]. Do not assume either result supplies a universal numeric optimum: use a candidate groove score and validate by listening. Give the bass a clear relationship to the prescribed kick, and use syncopated answering voices.
- **Physical bass matters, but extreme volume is not the goal.** A live-concert experiment found increased dancing when very-low-frequency stimulation was present [3]. Ordinary laptop speakers cannot reproduce that setup. Provide audible upper bass harmonics, conservative output headroom, and a user volume control; do not try to reproduce subaudible stimulation or drive playback louder.
- **A drop is a structural contrast, not simply a loud chord.** Research on EDM break routines describes tension and release, including removal and restoration of low end, density, and spectral changes [4–6]. Automate arrangement, bandwidth, bass presence, stereo width, and rhythmic subdivision separately; preserve a metric guide even during breakdowns in this teaching game.
- **Core hook first.** In an interview, deadmau5 describes finding a central synth hook then developing the track around it [7]. Orbital describes fluid acid sequences and live pattern muting [8]. The Chemical Brothers describe experimental juxtaposition and making unusual sounds work together [9]. Convert those practices into a motif-first composer, a parameterized acid voice, and arrangement-level muting and contrast. These sources do not provide the artists' proprietary patches or algorithms.
- **Digital sound design should be intentional.** FM/phase modulation, bandlimited oscillators, phaseshaping, and windowed granular synthesis have documented mathematical foundations [10–13]. Use aggressive but controlled spectra, suppress unintended aliasing, and reserve experimental textures for a musical purpose.

The following engineering parameter values, groove objectives, and acceptance thresholds are proposed Studio Snug design defaults. They are not experimentally established genre laws or measurements of any named artist.

## 2. Architecture and data contract

```text
Immutable percussion score + seed + style + tempo map
                        |
            Chart parser / pulse lattice
                        |
         Groove architect (candidate search)
                        |
       Riff composer / harmonic voice leader
                        |
        Arrangement + automation compiler
                        |
     Sorted events: musical ticks, not milliseconds
                        |
  Transport (game's authoritative AudioContext clock)
                        |
  Native Web Audio / optional AudioWorklet voice pool
                        |
   Sub | Midbass | Hook | Chords | Texture | FX buses
                        |                   ^
                  Chart sidechain          | actual F/J/Space hits
                        |                   |
          Mix, safety limiter, user master volume
                        |
                 Output + offline render
```

Use a worker for symbolic generation when it materially improves responsiveness; use AudioWorklet for sample-level DSP, not for expensive searches. Native oscillator/filter/envelope nodes are a valid compatibility backend. AudioWorklet requires secure-context support; shared memory requires cross-origin isolation [14–16]. Do not make SharedArrayBuffer mandatory for a downloadable single-file game. For hosted mode, use a module URL or tested Blob module; for incompatible preview/file contexts, use the native backend. No additional downloads of sound assets. Optional WASM only if profiling establishes a bottleneck.

```ts
// ticks per quarter note; divisible by 2, 3, 4, 6 and 8
const PPQ = 96;
type DrumHit = { tick:number; voice:'KICK'|'SNARE'|'HAT';
  key:'SPACE'|'F'|'J'; accent:boolean; ghost:boolean };
type TempoEpoch = { tick:number; seconds:number; bpm:number };
type Note = { tick:number; duration:number; midi:number;
  velocity:number; patch:string; bus:string; accent?:boolean;
  glideTicks?:number; pan?:number; cutoffMul?:number };
type Automation = { tick:number; target:string; value:number;
  curve:'step'|'linear'|'exponential'|'target' };
type Arrangement = { version:string; seed:number; chartHash:string;
  profile:string; ppq:96; endTick:number; notes:Note[];
  automation:Automation[]; intendedKickTicks:number[] };
```

All ticks are absolute from the level's downbeat. Convert existing 16th steps to 24 ticks each; a 32nd equals 12 ticks and an eighth-note triplet equals 32. Existing 4/4 bars contain 384 ticks. Future 6/8 bars contain 288 quarter-based ticks; if BPM is dotted-quarter based, convert it to quarter BPM by multiplying by 1.5. Do not confuse changes of playback speed with changes of meter. Note onset and end both map through the same tempo map, including notes crossing a boundary. Tied continuations must not create new percussion onsets. Freestyle bars remove prescribed hits from the active chart, and the backing should keep a clear pulse.

## 3. Groove architect: design around the drummer

### 3.1 A finer rhythmic lattice

At 80 BPM, quarter notes last 750 ms, eighths 375 ms, sixteenths 187.5 ms, thirty-seconds 93.75 ms. The accompaniment can produce a double-time feel without making the learner play faster. Use 32-slot candidate grids per 4/4 measure; prefer 16th subdivisions for primary bass sequences, reserve 32nds for short ornamental bursts. Beat subdivisions are exact; do not secretly swing a written straight percussion chart. If the score supports swing, encode it explicitly in the transport or a declared groove transform applied to both scoring and sound.

For each bar build K(t), S(t), H(t), A(t) (written kick, snare, hat, accent) and W(t) (metrical weights, e.g. 4 on downbeat, 3 on beat, 2 on eighth offbeat, 1 on sixteenth, 0.5 on thirty-second). Also derive next/previous drum event and the time available for a short attack. Use the actual supplied chart, not an inferred stock beat.

### 3.2 Distinct rhythmic roles

| Part | Typical attack placement | Register / role |
|---|---|---|
| Sub anchor | Selected written kicks or strong metric anchors when no kick exists | MIDI 28–43, mono, controlled tail |
| Midbass riff | Kick reinforcement plus offbeat replies | MIDI 36–60, filtered and saturated |
| Acid counterline | Sixteenth syncopations, slides over gaps | MIDI 43–67 |
| Chord stabs | Gaps after snare or between kick attacks | MIDI 55–79, short rhythmic gates |
| Hook/arpeggio | Motif-specific subdivision pattern, complementary accents | MIDI 60–88 |
| Texture | Long noncompeting tones, sparse grain bursts | High-passed, soft |
| FX | Section boundaries or scheduled gaps | Noise, pitch sweeps, reversed synthetic sound |

Never require every pitched attack to avoid every percussion onset: that creates overly empty grooves. Bass/kick reinforcement is intentional; an upper synth can overlap a hat if its attack is soft and spectrally separate. Reserve room near strong snare transients and in kick's low-frequency tail. When a novice chart has few hits, increase accompaniment density. When a chart is busy, favor sustained or quieter high-frequency parts and reduce attack count. Do not automatically fill all rests: intentional silence matters for rhythmic learning.

### 3.3 Candidate selection

Use 16–64 deterministic candidates per two-bar cell. Generate a base motif from a rhythm grammar, rotate only weak accents, add one reply or remove one onset, then score. Reject candidates violating register, per-bus limits or chart preservation. Define normalized metrics in [0,1]:

- `anchor`: fraction of weighted strong kick/beat targets supported by an anchor or deliberately sustained sub, excluding breakdowns.
- `reply`: fraction of short non-anchor attacks in useful gaps, typically 1–4 thirty-second slots after a written hit.
- `sync`: weighted count of offbeat events sustained across stronger silent subdivisions, divided by a configured maximum; penalize excess, not merely offbeat counts.
- `collision`: weighted simultaneous attacks in the same spectral region; kick plus low sub is allowed if sidechain/envelope supports it.
- `density`: normalized distance from style's target attack count; no onset quota when silence is intended.
- `continuity`: proportion of motif accent positions or interval contours retained relative to previous cell.
- `novelty`: bounded difference from previous cell; zero if identical and low if completely unrelated.

Example objective (tune by listening): `3*anchor + 2.2*reply - 2*abs(sync-targetSync) - 3*collision - 1.6*density + 1.5*continuity + .7*novelty`. Start targetSync .35–.60. Evaluate across two bars, not independently per track. Favor candidates with one clearly foregrounded hook rather than all parts competing.

```js
// Executable reference for a local two-bar candidate search. Input events
// already have explicit role and tick. Scores are engineering heuristics.
function chooseCell(candidates, drumTicks, kickTicks, previousTicks, ticksPerCell=768) {
  const wrap = x => ((x % ticksPerCell)+ticksPerCell)%ticksPerCell;
  const dist = (a,b) => Math.min(Math.abs(a-b),ticksPerCell-Math.abs(a-b));
  const near = (t,arr,r=0) => arr.some(x=>dist(wrap(t),wrap(x))<=r);
  const ratio=(a,b)=>a/Math.max(1,b);
  let best=null, bestScore=-Infinity;
  for (const c of candidates) {
    if (!c.length || c.some(n=>n.tick<0 || n.tick>=ticksPerCell)) continue;
    const sub=c.filter(n=>n.role==='sub');
    const short=c.filter(n=>n.role==='hook'||n.role==='stab'||n.role==='acid');
    const anchor=kickTicks.length ? ratio(kickTicks.filter(k=>sub.some(n=>near(n.tick,[k],0))).length,kickTicks.length):.7;
    const reply=ratio(short.filter(n=>!near(n.tick,drumTicks,0)&&drumTicks.some(d=>{let q=wrap(n.tick-d);return q>=12&&q<=48})).length,short.length);
    const collide=ratio(short.filter(n=>near(n.tick,drumTicks,0)&&n.role==='stab').length,short.length);
    const sync=ratio(short.filter(n=>n.tick%96!==0 && n.tick%96+(n.duration??12)>96).length,short.length);
    const continuity=ratio(short.filter(n=>near(n.tick,previousTicks,0)).length,short.length);
    const novelty=previousTicks.length ? 1-Math.min(1,Math.abs(continuity-.65)/.65):.7;
    const density=Math.abs(short.length-18)/32;
    const score=3*anchor+2.2*reply-2*Math.abs(sync-.40)-3*collide-1.6*density+1.5*continuity+.7*novelty;
    if(score>bestScore){best=c;bestScore=score;}
  }
  return best;
}
```

This is a simplified search kernel, not the full perceptual syncopation model. Extend collision costs with spectral overlap and duration; a weighted stronger-metric-rest model is preferable for production. Precompute with seeded randomness. Use independent seed streams for rhythm, pitch, patch and arrangement so changing the mix never unexpectedly rewrites the chart.

### 3.4 Example original composite rhythm (one bar, 16 slots)

`X` is an onset; `.` is silence or continuation, not a rest symbol. Demonstration only, not a prescription to change the learner's score.

```text
Step         0123456789012345
Player kick  X.......X.......
Player snare ....X.......X...
Sub anchor   X.......X.......
Acid reply   ..XX..XX..X...XX
Chord stabs  .X...X...X...X..
Hook         X..X..X..X..X..X
```

The sixteenth-note hook's repeated three-step accent grouping crosses the quarter-note pulse, resetting at the bar. If the learner plays eighth notes throughout, keep the acid sequence's strong accents in odd sixteenth slots. A dense hook and chord-stab track should not both dominate the mix. Use one as foreground, the other as subordinate response. Sidechain is clocked from the score and can receive a small actual-hit accent, but an early/late keypress must not shift the song.

## 4. Riff composition and harmony

Choose a central tonal pitch class and a style-specific mode. Work with short motifs (3–8 pitches, 1–2 bars), not unconstrained melodies. Generate rhythm before pitch. Use 55–80% tonic/fifth repetitions in acid/industrial riffs; use neighbor semitones, octave jumps and a short turnaround. Progressive motifs use chord tones on accents and a small number of diatonic passing tones. Keep bass fundamental in an audible useful range (roughly 40–100 Hz; avoid anchoring all tracks below 35 Hz).

| Mode | Pitch classes from tonic | Application |
|---|---|---|
| Aeolian | 0 2 3 5 7 8 10 | Dark progressive |
| Dorian | 0 2 3 5 7 9 10 | Grooving electro-funk |
| Phrygian | 0 1 3 5 7 8 10 | Acid and industrial tension |
| Harmonic minor | 0 2 3 5 7 8 11 | Dramatic dominant resolution |
| Lydian | 0 2 4 6 7 9 11 | Euphoric contrast |

Original harmonic templates (Roman numerals refer to conventional chord qualities): i–VI–III–VII; i–iv–VI–V; i pedal with bII upper structure; i–IV (Dorian); i–bII–i–bVII; i–VI–iv–V. For acid, keep harmony nearly static for 4–8 bars and develop the filter and pitch pattern. For progressive, use 4–8 chord changes across 8 bars, suspended/add9 voices and a contrasting harmonic section. Industrial can use a tonic pedal and tritone tension as deliberate dissonance, resolving or withholding resolution at section changes. Avoid rapid random chord changes.

Voice-leading: build candidate inversions of triads and 7th/add9 chords within MIDI 53–82. Minimize squared voice movement plus penalties for crossings and excessive spacing. Allow common tones to continue; preserve chord quality and choose bass separately. Select chord tones near the previous melodic pitch, not independent random pitches. Avoid always arpeggiating 1-3-5 in ascending order. For example, take a two-bar pattern of scale degrees `[0,0,4,0,1,0,3,0]`, then alter one ending or octave placement; at the climax introduce a transformed counterline. A recurring motif is desirable; exact repeated eight-bar event sequences are not.

Song uniqueness: choose 6–10 arrangement profiles, not just transpositions. For each of 66 songs independently vary rhythmic grammar, motif contour, chord function, patch topology, macro-form and automation trajectory. Check transposition-invariant interval sequences and onset signatures, not names or keys. Require no identical full tracks and no exact repeated eight-bar accompaniment sections in performance mode. Use explicit contrast rather than compulsory randomness in every bar. Rehearsal is the sole intentional exact-loop mode.

## 5. DSP building blocks

All sources are mathematical or generated noise/oscillator buffers. No actual acoustic samples. Use normalized signals, finite parameter bounds, and continuous modulation smoothing.

### 5.1 Oscillators and nonlinear processing

`f(midi)=440*2**((midi-69)/12)`. At sample rate Fs advance phase `p=(p+f/Fs)%1`. For custom saw/pulse oscillators, use bandlimited additive tables or PolyBLEP; naïve discontinuous waves alias [12]. Generate wavetable banks at initialization: table size 2048; harmonic ceiling `floor(0.45*Fs/fmax)` for the highest fundamental in each bank. Use 16–64 harmonics where allowed. Normalize by peak, interpolate samples and morph adjacent tables with constant-power or linear interpolation (depending on correlation). Crossfade changes of bank over 5–20 ms. Prefer native `OscillatorNode` plus `PeriodicWave` for simple fallback voices.

```js
function polyBlep(t, dt) {
  if (t<dt) { const x=t/dt; return x+x-x*x-1; }
  if (t>1-dt) { const x=(t-1)/dt; return x*x+x+x+1; }
  return 0;
}
function saw(phase, frequency, sampleRate) {
  const dt=frequency/sampleRate;
  return 2*phase-1-polyBlep(phase,dt);
}
function saturate(x,drive=2) { return Math.tanh(drive*x)/Math.tanh(drive); }
```

For harsh distortions use 2x–4x oversampling with anti-alias low-pass filtering and decimation, not naive hard clipping. Web Audio `WaveShaperNode.oversample` provides an easy native option. Drive should be gain-compensated. For bass, split clean sub and high-passed distortion (roughly 100–150 Hz crossover); do not distort the only sub source. Beware filter phase at crossover and verify mono compatibility.

### 5.2 FM, phaseshaping, and granular

- Phase modulation: `x=sin(phaseCarrier + I(t)*sin(phaseModulator))`; index I is radians. In native FM frequency-input routing, modulation amplitude in Hz is `I*fm`, not `I*fc` except at equal frequencies [10]. Start I=0.3–4, envelope decay 50–350 ms. Use integer ratios for coherent harmonics, 1.4/2.73 etc. for metallic timbres. Reduce I at high pitches or oversample to keep sidebands within Nyquist.
- Phase distortion: map normalized phase p using break point d: `q=p<d ? .5*p/d : .5+.5*(p-d)/(1-d)`, then `cos(2πq)`. Sweep d within .15–.85, smooth 5–15 ms, oversample or use bandlimited tables; sharper shapes add harmonics [13].
- Granular: generate a 0.5–2 s internal FM/noise texture buffer, then take 30–100 ms grains, Hann-window each (`0.5-0.5*cos(2πn/(N-1))`), randomly select start offsets within valid buffer range, pitch ±12 semitones, use 8–25 grains/sec, cap concurrent grains to 8–12. Normalize overlapping gain and high-pass >250 Hz. Reverse grains by reversing source indices. Use a seeded RNG; no allocation in audio callback. See [11].

### 5.3 Envelopes, filtering, modulation

Amplitude ADSR minimum ramps 2–5 ms to prevent clicks. Filter cutoff use exponential sweeps (frequency always positive); release 30–250 ms depending on rhythmic role. For a resonant acid voice, use two cascaded low-pass stages or a tested nonlinear four-pole model, with resonance feedback clamped and output gain compensated. Native low-pass `Q` uses dB semantics in Web Audio; do not confuse it with a dimensionless resonance feedback coefficient. Proposed native acid first-stage `Q` 8–18 dB, second-stage 0–4 dB; listen for piercing peaks. Tame high resonance via gain trim and postfilter. Filter cutoff clamp 35 Hz to min(14 kHz, .42*Fs). Smooth modulation destinations at audio or control rate as appropriate.

Modulation matrix examples:

| Source | Destination | Starting depth | Rate / shape |
|---|---|---|---|
| Note accent | Acid cutoff and amp | +0.6 octave, +2 dB | Envelope decay 120 ms |
| Filter envelope | Acid cutoff | +2.5 octaves | 2 ms attack, 150 ms decay |
| LFO1 | Reese filter | ±0.8 octave | 1/2 beat, sine |
| LFO2 | FM index | ±0.9 rad | 3/4 beat, triangle |
| Section energy | Supersaw cutoff | +2 octaves | 4–8 bar automation |
| Step sequencer | Hook amplitude | 0.15–1 multiplier | 16ths, 5 ms smoothing |
| Slow phase | Wavetable morph | ±0.25 | 7-bar cycle |
| Sidechain | Harmony gain | −3 to −8 dB | Scheduled kick envelopes |

Do not map everything to a single intensity slider. In a drop, wider/open synths can coexist with fewer attacks. During build, bandwidth and modulation can rise while sub level falls.

## 6. Exact starting synthesizer recipes

These are original proposed patch specifications. A = attack, D = decay, S = sustain fraction, R = release; envelope times in milliseconds. Gains below are relative to each voice's calibrated bus reference, not full-scale master amplitudes. LP = low-pass, HP = high-pass. All filter modulation is bounded. Patch normalization is performed offline with reference pitches 36, 48, 60, 72 and a common velocity; aim for comparable perceived level rather than peak alone.

| Patch | Oscillators / routing | Envelope A/D/S/R | Filter, modulation and effects |
|---|---|---|---|
| ACID VENOM | Mono bandlimited saw/pulse, pulse width .42; mix saw .7, pulse .3 | 3/160/.48/55 | LP cascade 260 Hz base, +2.7 oct envelope, Q 12/2 dB; accent +.6 octave/+2 dB, legato glide 45–95 ms; tanh drive 2.2, 2x oversample, wet delay 9% |
| ACID GLASS | Mono saw + PD osc at −9 dB | 4/115/.37/45 | LP 420 Hz, Q 9 dB, env +2 oct; PD breakpoint .27–.52; glide 35 ms; drive 1.5 |
| BLACK MASS | Sine sub, clean mono; second harmonic at −18 dB | 6/130/.75/75 | LP 120 Hz; no reverb or width; 3–5 dB kick duck if overlapping; shorten when kick tail is long |
| REESE SWARM | Two bandlimited saws at ±14 cents plus center saw −12 dB; separate clean sub | 8/180/.7/95 | HP midbass 110 Hz, LP 900–3200 Hz; half-beat LFO ±.55 oct, shallow notches 600/1600 Hz; parallel drive 2.8, 30% wet; mono below crossover |
| NEURO VICE | FM carrier at 1f, mod at 2f, I 0.8–3.2; second mod 3f at I .35 | 5/140/.62/70 | HP 120 Hz, BP sweeps 450–1800 Hz, Q 1.4; tempo LFO at 1/2 and 3/4 beat; parallel saturation 2.5, dry sub separate |
| RAZOR WAVE | Three bandlimited morph frames: saw, odd harmonics, formant peaks; 2 oscillators ±7 cents | 4/140/.55/60 | LP 600–4200 Hz; morph .1–.9 over 2–7 bars; drive 1.9; delay 1/8 at 14% wet |
| MUTANT FM | PM 1:2.73 and 1:1 branches at .65/.35, I 2.8→.35 | 2/170/.25/80 | LP 5.2 kHz, HP 220 Hz; LFO depth .5 radians; short band-limited stereo delay, 12% wet |
| POSSESSION | Seven saw voices cents −19, −12, −6, 0, 6, 12, 19; normalize sum, center strong | 12/240/.65/130 | HP 140 Hz, LP 500–6500 Hz; low resonance; spread upper voices ±.8; detune modulation ±2 cents at .17 Hz; reverb 10–16% |
| ECSTASY GATE | Five saws −14/−7/0/7/14 cents plus triangle −12 dB | 8/180/.72/100 | LP 950–7800 Hz; sixteenth gate .18–1, 6 ms smoothing; kick duck 4–6 dB; 3/16 filtered delay 12% |
| PRISM PLUCK | Two pulse/saw morph voices ±5 cents, octave oscillator −16 dB | 3/100/.16/75 | LP cutoff 700 Hz +2.3 oct envelope, Q 4 dB; delay 3/16 with feedback .22; HP 180 Hz |
| SHARD CHORD | 3 saw/triangle voices per chord pitch, detune ±6/0 cents; limited to 3 chord tones | 3/85/.12/45 | LP 1.2–4.8 kHz, HP 160 Hz; transient saturation 1.7; offbeat pattern; velocity-dependent cutoff |
| PANIC GATE | PD oscillator with d .2–.7, pulse width modulation ±.15; octave duplicate −10 dB | 3/70/.45/35 | LP 1.5–7 kHz, HP 220 Hz; 16th/32nd amplitude gates, ring modulation at 1.5f mixed 15%; use as short burst |
| POLTERGEIST | Generated FM buffer, 55 ms Hann grains, 16/sec, pitch offsets −12/0/+7 | 100/400/.65/300 | HP 300 Hz, LP 6 kHz; slow grain position drift, spread ±.75, reverse alternate grains; max 8 concurrent grains |
| SPECTRAL VEIL | Three bandlimited harmonic tables, ±8/0 cents; harmonic coefficients decay 1/n^1.5 | 180/450/.8/350 | HP 230 Hz, LP 1.8–5 kHz; seven-bar table morph, nine-bar stereo motion; reverb 16% |
| SIGNAL TEAR | Mono noise burst and metallic PM chirp at 600–1800 Hz | 2/90/0/45 | BP 1.5–5 kHz sweep, drive 2.0; only boundary accents; no recurring drum substitution |

**Acid sequencer:** note gate .40–.78 of subdivision duration; for slide events extend previous gate into next onset and ramp oscillator pitch instead of retriggering. 10–25% accents, 10–20% slides, 15–35% rests as initial generation probabilities. Accents and slides must form a deliberate phrase, not independent random switches. Monophonic. At 80 BPM use sixteenth slots; short bursts of thirty-seconds are optional.

**Reese/neuro control:** phase offset or slight detune produces beating; use only upper bass for stereo. Separately control sub envelope and midrange timbral motion. Avoid wide bass below 120 Hz, excessive unison, long uncontrolled tails, or maximum resonance and drive at once. Use high-pass filtering before upper-bass saturation and after it if DC/subharmonics are generated. Test crossover sum in mono.

**Psychedelic effects:** generate internally a 0.6–1.5 s filtered noise riser (HP rises 180→2500 Hz, LP opens 2→10 kHz, amplitude slowly increases); a pitch dive (FM oscillator drops 2 octaves over 300–900 ms); a reverse swelling texture (reverse generated audio buffer with smooth edges); and a stutter (repeat a 1/16 fragment as 1/32 or 1/64 gates with 3 ms ramps). Limit FX to 1–3 simultaneous voices and use on boundaries; never obscure the first beat after a transition. A sub-drop is optional, not an automatic percussion hit.

### Player drums and pulse guide

| Voice | Synthesis recipe | Starting mix constraint |
|---|---|---|
| Kick | Sine phase-integrated pitch 135→50 Hz over 45 ms exponential, amp A 2 ms/decay 150–220 ms; tiny 2–8 ms filtered click at 2–4 kHz, soft saturation | Center; distinct from sub anchor; play on actual input only except guides/demo |
| Snare | 180 Hz and 330 Hz short damped tones + two independent generated noise bands 1.8 and 5.5 kHz, 100–150 ms decay | Clear 2/4 presence; do not drown in stabs |
| Hat | Inharmonic oscillator cluster plus HP noise 6–10 kHz; 35–75 ms decay (open 160–250 ms) | Short, clear; limit sharp high end |
| Pocket metronome | Pitch-swept electronic tom 310→145 Hz over 60 ms + 15 ms bandpassed rim texture at 2.5 kHz | User-toggleable, lower than played drums, downbeat +2 dB |

Player key presses start drum envelopes promptly at the next available audio time; do not delay them to the nearest rhythmic grid. Judgment uses original input timestamp. A guide drum may sound during explicit listen/dictation mode and demonstration renders, never silently added to normal backing. Keyboard cannot sense striking force; accents and ghost-note dynamics are chart-based, not measured velocity. If a player misses, backing continues; avoid muting the player's instrument as punishment.

## 7. Arrangement director: energy and musical narrative

Build the central two-bar groove and a convincing eight-bar section before developing full songs. Choose independent automation vectors `E = {density, sub, cutoff, resonance, drive, width, tension, gate, wet}`. Values are normalized [0,1] and map onto individual patch parameters, e.g. cutoff maps logarithmically 400→6500 Hz, drive maps 1→2.5 with level compensation. Do not force them to rise together.

Example state machine (32 bars at 80 BPM = 96 s, perceived faster through subdivision):

| Bars | State | Arrangement and automation |
|---|---|---|
| 1–4 | Hook exposure | Strong identifiable riff, restrained upper textures, pulse clear from bar 1 |
| 5–8 | First core | Add answering bass or acid line; open filter 0.5–1 octave; bar 8 turnaround |
| 9–12 | Break | Sub thins or disappears selectively; keep metric anchor in midrange; reveal contrasting motif |
| 13–16 | Build | Filter opens logarithmically, subdivision accents double, riser; briefly remove accompaniment before bar 17, never remove expected player inputs |
| 17–22 | Drop | Return sub, main hook plus counterline, widened synths, controlled distortion; leave drummer's transients exposed |
| 23–24 | Fakeout | Strip hook or bass for 1–2 bars, use syncopated response; avoid confusing the metric |
| 25–30 | Finale | Strongest evolved riff, alternate register/harmony and modulation; occasional deliberate empty slots |
| 31–32 | Resolution | Resolve or intentionally suspend harmony; clear final downbeat and release tails |

Other forms must vary timing: progressive 8+8+4+4+8; acid 4+8+4+8+8; big beat 4+4+8+4+8+4; industrial 8+4+4+12+4; each totals 32. Use named section roles, not merely bar indices. Transition at phrase boundaries unless the score explicitly defines another boundary. If a section ends in a freestyle fill, let the existing fill-mix automation take precedence, and retain a minimal pulse cue. A fakeout is a musical event, not a change of the learning requirements.

```js
const smoothstep = x => { x=Math.max(0,Math.min(1,x)); return x*x*(3-2*x); };
const lerp=(a,b,u)=>a+(b-a)*u;
const expLerp=(a,b,u)=>a*(b/a)**u;
function buildAutomation(startTick,endTick,from,to) {
  const out=[];
  for(let i=0;i<=16;i++) {
    const u=smoothstep(i/16), tick=Math.round(lerp(startTick,endTick,i/16));
    out.push({tick,target:'lead.cutoffHz',value:expLerp(from.cutoff,to.cutoff,u),curve:'linear'});
    out.push({tick,target:'bass.midDrive',value:lerp(from.drive,to.drive,u),curve:'linear'});
    out.push({tick,target:'harmony.width',value:lerp(from.width,to.width,u),curve:'linear'});
  }
  return out;
}
```

Automation scheduling must interpolate only between adjacent sorted events on the same target. Native AudioParams use `setValueAtTime`, `linearRampToValueAtTime`, `exponentialRampToValueAtTime` or `setTargetAtTime`; for waveshaper drive, use input gain ahead of a fixed curve rather than allocating a new curve each frame. For custom DSP, use sample-smoothed targets. No `setInterval`-driven filter stepping.

## 8. Genre-specific generation grammars

Styles are original families, not imitation of individual artists. Every style has an explicit drum-conditioned groove and lead identity.

| Family | Harmonic syntax | Core pattern and timbre | Development rule |
|---|---|---|---|
| Progressive house | Aeolian/add9, Dorian, occasional bright contrasting section | 1/8 or 1/16 gated chord-pluck motif, offbeat midbass, sub tied to chart anchors; PRISM/ECSTASY/POSSESSION | Add chord voicing and counter-arpeggio gradually; long filter arc and low-end return |
| Psychedelic acid techno | Phrygian or minor tonic pedal, bII inflections | 8–12 sixteenth bass attacks per bar, 10–20% slides, controlled accents; ACID VENOM and MUTANT | Mutate gate/accent positions and filter envelopes; 1–2 octave cutoff sweep, alternate sequences |
| Industrial big beat | Tonic/fifth pedal, tritone or b2 tensions | Half-time anchor with sixteenth distorted answers, punchy midbass, gated chord stab; REESE/SHARD | Chunky cutouts, two-bar call-and-response, aggressive transition FX |
| Underground techno | Dorian/Phrygian minimal chord motion | Steady pulse hints, hypnotic repeated motif, rotating 3/5-step accents over 16th grid; ACID GLASS/RAZOR | Slow parameter drift; add/remove one layer per section, do not add an automatic kick |
| Electro-funk | Dorian/minor7, i–IV and bVII | Short syncopated octave bass phrases, alternating high stabs; NEURO/SHARD | Riff variation via octave displacement and contrasting 2-bar answers |
| Rave / progressive trance | Minor with luminous major or suspended contrast | Fast arpeggio with recurring 3–8-note hook, wide gates and clean sub | Long build, shortened pre-drop gap, large spectral opening and clear resolution |
| Psychedelic breakbeat | Modal pedal or sparse minor progression | Asymmetric 16th groups; 32nd bursts; distorted FM or PD hook | Stutters, muting, call-response, contrasting breakdown with simple pulse guide |

At 80 BPM the engine may imply a faster pulse at 160, but the player-facing score and grading remain at 80. Genre labels describe the musical vocabulary, not a claim of authentic club tempo. No chart swing unless explicitly supported. For each style run multiple seed families with independent musical features; rotate keys only after ensuring groove and motif uniqueness.

## 9. Mixing and mastering specification

```text
Player drums -> transient-preserving drum bus ------------------+
Sub sine -> mono LP / duck ------------------------------------+
Midbass -> HP -> saturation -> LP -> duck ---------------------+
Chords -> HP -> stereo pan -> duck ----------------------------+--> master sum
Hook -> HP -> soft clip -> sidechain (light) ------------------+      |
Atmos/FX -> HP -> tempo delay / filtered reverb ----------------+      |
                                           master EQ -> glue comp -> safety limiter -> volume -> destination
```

Starting gain staging: leave premaster peaks below −6 dBFS in representative full-band sections, including worst-case all-three-key player attacks. Use a common reference note velocity for patch calibration. Approximate stem peak ranges before summation: drums −12 to −8 dBFS, sub −17 to −11, midbass −18 to −12, hooks −22 to −14, chords −24 to −16, atmosphere −30 to −20. These are starting points, not independent simultaneous peak guarantees. Ensure drum transients remain audible in dense sections. Mix bass and kicks at a low listening volume first; then balance melody against drums. Do not rely on limiting to correct gross gain errors.

Frequency separation: kick fundamental around 45–65 Hz; sub root typically 40–90 Hz, so sidechain or short decay handles overlap. Roll off non-bass synths around 120–300 Hz depending on patch. Make room for snare in 1.5–4 kHz with modest dynamic EQ or lower stabs. Keep strong narrow resonances and dense hats out of the harsh high-frequency band. Avoid blanket heavy EQ. Use filtered stereo delay with 1/8 or dotted-1/8 durations, feedback .15–.35, HP 350 Hz, LP 4–7 kHz; smooth retiming or crossfade delay taps at tempo changes to avoid unintentionally changing pitch. Reverb impulse can be generated with seeded stereo noise, decay 0.7–2.0 s, filtered return and 6–16% wet for active hooks. Mono sub, upper-register stereo spread; prefer decorrelated detune or panning to a fixed Haas offset that can comb-filter when summed mono.

**Sidechain design:** written kick triggers an envelope irrespective of missed player hits, so timing and groove remain stable. Actual hits may add a short, bounded gain pulse, but must not double duck or modify schedule. A chart-driven envelope is preferable to relying on a compressor's unavailable external sidechain input. Attack 3–12 ms, hold 10–30 ms, recovery 80–220 ms or ≤0.8 of next-kick interval; depth −3 to −8 dB on harmonic/midbass buses. Duck sub only if needed. Use the lowest gain of overlapping duck requests, not multiplicative accumulation. Precompute overlapping envelopes on a time grid and schedule one target curve per bus. Freestyle duck and user volume use separate gain nodes so they cannot overwrite sidechain automation.

```js
const dbToGain = db => 10**(db/20);
function duckEnvelope(t,kickTimes,depthDb=6,attack=.008,hold=.016,release=.14){
  let g=1, low=dbToGain(-depthDb);
  for(const k of kickTimes){
    const d=t-k;
    if(d < 0 || d >= attack+hold+release) continue;
    let v=d<attack ? 1+(low-1)*d/attack : d<attack+hold ? low : low**(1-(d-attack-hold)/release);
    g=Math.min(g,v);
  }
  return g;
}
```

Schedule bounded envelopes in advance; use `cancelAndHoldAtTime` when supported or a correctly reconstructed current envelope on stop/restart. Compressor as glue: threshold −20 to −14 dBFS, ratio 2:1–3:1, attack 10–30 ms, release 80–180 ms, typically 1–3 dB gain reduction. Follow with a proper lookahead peak limiter where custom DSP exists (2–5 ms lookahead and release 50–100 ms). Include its latency in transport calibration. Native compressor fallback is not a certified true-peak limiter; use extra gain headroom and offline true-peak checks. Output target for this game: around −16 to −12 LUFS integrated for complete demo mixes, not a mandate to chase commercial loudness; limit measured true peak ≤−1 dBTP. Use ITU-R BS.1770-5 for loudness/true-peak measurements [17]. Never imply dBFS predicts acoustic SPL; volume remains user-controlled.

## 10. Timing, implementation and deployment

The existing game's transport is the only source of time. Native lookahead timer polls every 20–25 ms, schedules the next 100–160 ms using absolute audio times [18–20]. `getOutputTimestamp` maps performance timestamps to audible context time for judging and rendering, with calibrated fallback [21]. AudioContext.currentTime is the scheduling reference, not the same thing as audible output time.

```js
function tickTime(tick,epochs,ppq=96){
  let e=epochs[0];
  for(let i=1;i<epochs.length && epochs[i].tick<=tick;i++)e=epochs[i];
  return e.seconds+(tick-e.tick)*60/(e.bpm*ppq);
}
function compileSchedule(arr,epochs){
  return arr.notes.map(n=>({...n,time:tickTime(n.tick,epochs),
    end:tickTime(n.tick+n.duration,epochs)})).sort((a,b)=>a.time-b.time);
}
function makeScheduler(ctx,events,play,horizon=.13){
  let i=0;
  return function pump(){
    const now=ctx.currentTime;
    while(i<events.length && events[i].time<=now+horizon){
      const e=events[i++];
      if(e.time<now-.025) { /* log deadline miss; do not bunch missed notes */ continue; }
      const t=Math.max(e.time,now+.001);
      if(e.end>t+.004)play(e,t,e.end-t);
    }
  };
}
```

Integration trap: current Groove Goblin dispatches accompaniment at integer sixteenth `step` values. Merely generating fractional steps for thirty-seconds will silently omit them. Replace accompaniment dispatch with a sorted event queue of actual ticks, not equality comparisons against integer steps. Preserve the game's separate judgment queue. Map each accompaniment event's start and end through the tempo epochs, and schedule sidechain/automation events the same way. For practice, slice the relevant score segment, then rebase timestamps to each loop start; truncate/restore tails deliberately. Stop/song change invalidates pending asynchronous start tokens, fades the session bus briefly, stops tracked nodes, clears queue, cancels automation and creates a new session routing graph. Do not allow an old delay tail or queued sound to contaminate another song. Preserve spacebar start and focus handling. Use AudioContext.resume directly from a trusted player gesture [22].

### Worklet production backend

The first release may use native OscillatorNode, PeriodicWave, BiquadFilterNode, WaveShaperNode, GainNode, DelayNode, ConvolverNode and StereoPannerNode. For real-time custom DSP, create separate worklet processors for oscillator voice bank and limiter/meter. Precompute events in a worker, batch transferable ArrayBuffers in advance. If crossOriginIsolated, use SPSC ring buffer with producer/consumer indices and no blocking waits in render callback. Otherwise send batches of absolute frame indices over MessagePort. Keep a native fallback for environments that fail worklet initialization. Render process must use output array length rather than assume all browser versions always use 128 frames [14–16].

Voice budget: 32 logical simultaneous pitched voices, with actual oscillator-equivalent cap 96, plus up to 12 grains and reserved 8 drum voices. For worklet use preallocated structure-of-arrays state (phase, envelope, filter state, bus, pan, noteId, endFrame). Reuse inactive voices; if full, steal quietest releasing texture before bass/lead and fade old voice 3–5 ms. Do not steal player's active drum hit. Cheap devices: reduce unison 7→3, grains 12→4, FX sends, then counterline density; never change chart, tempo or timing windows. Do not create per-sample objects or call console logging from audio callback. Reuse delay buffers, oscillator tables, parameter arrays and generated noise. Instrument node cleanup upon end and stop is mandatory in native backend.

Offline render: use OfflineAudioContext for selected groove/whole-track renders [23]. For long tracks render one mix at a time (96 seconds at stereo float32 48 kHz ≈ 37 MB); use 20–30 second excerpts for frequent comparisons, and release buffers when done. Generate demo drum hits from chart for a full mix, but maintain a separate drumless gameplay render for inspection. No sample file shipped with game; offline rendered audio is an optional development artifact, not a required runtime asset.

## 11. Validation gates and listening-test protocol

Do not claim that technical validity establishes musical quality. Do not regenerate all levels and call the job complete until representative clips have been auditioned and approved. Internal testing does not require a separate app.

| Gate | Proposed criterion / procedure |
|---|---|
| Chart integrity | Hash before/after: identical percussion events, duration notation, difficulty, judgment windows. Confirm no automatic drums in normal mode. |
| Scheduling | Every musical event maps to correct tick; no missing fractional events; test 80→88→80 and 80→120→80 BPM, 50–100% practice, stop/restart, count-in. Expected scheduled timestamp numerical error ≤1 sample; actual output latency measured separately. |
| Alignment | Offline impulse test for kick/anchor and accompaniment, verify intended interlocking offsets; compare rendered onset positions after known DSP latency. Test chart with dense eighths, simultaneous keys, rests, ghost playback and freestyle. |
| Mix safety | Finite samples, no clipping, true peak ≤−1 dBTP on full mixes including demo drums; check loudness via BS.1770-compatible meter, not RMS proxy; no unintended DC or major low-end cancellation in mono. |
| Performance | Target initial source bundle ≤250 KB compressed or report exception; no audio network asset downloads. At 48 kHz/128-frame reference, worklet per-block processing target p95 ≤1.0 ms, never exceed 2.67 ms deadline on test devices. Measure, not guarantee. Native scheduler deadline miss target 0 during ordinary play. |
| Device matrix | Chrome/Edge desktop, Firefox, Safari/iOS if available, midrange Android; test laptop speakers, headphones, mono, reduced-motion mode, offline/local playback, embedded preview. Record actual devices and failures. |
| Uniqueness | No duplicate full event hashes; no transposition-equivalent eight-bar section repeats in performance; distinct motif/arrangement/patch profiles across catalog. |
| Educational | Test readability, ability to hear pulse without looking, drum audibility, accuracy relative to old soundtrack. No new speed or skill requirement in normal curriculum. |

**Listening panel:** render 6 original 20–30 s core grooves across progressive, acid, industrial, electro-funk, techno and breakbeat families, each with demo drums and drumless versions. Match perceived loudness (roughly within 0.5 LU). Randomize order and hide labels. Compare against the current Night Circuit version. Ask the user and consenting target-age listeners to rate (1–7): desire to move; intensity; memorable hook; synth quality; sinister/euphoric balance; clarity of pulse; perceived drum integration; desire to hear the rest; annoyance/fatigue. Ask what sounds cheap, overly pleasant, or cluttered. Proposed gate: median ≥5 on groove, timbre, and integration; no serious pulse or comfort issue; at least four of six favored over old engine. This is a practical small-sample design gate, not a validated psychometric scale. Tune individual patches or groove patterns based on comments. Keep listening volume comfortable; no pressure on participants. Do not infer a universal teenage taste from a small panel.

Next render whole 32-bar arrangements for the two strongest cores; score dramatic contrast, hook development, and fatigue. A/B a version with/without sidechain, one with/without sixteenth responses, one with different bass saturation. Change only one variable per comparison; keep chart constant. Then approve patch families, generate catalog, sample songs across every family and curriculum tier, reject weak seeds, rerender. Verify no regressions in gameplay and export a standalone HTML for actual user playtesting. Maintain manifest of seeds, patch versions, profile parameters, chart hashes, render measurements and approval status.

## 12. Implementation order and acceptance criteria

1. Extract an engine module with pure `compose(chart, options)`, `compileSchedule()`, `createRenderer()`, `start()`, `stop()`, and `renderOffline()` interfaces; add versioned schema and unit tests. Keep player code independent. Convert step → tick once at boundary.
2. Implement robust native patch graph first: acid, Reese, clean sub, FM growl, supersaw, pluck, stab, and player drums; support note-level accents/glides, cutoff/gate automation and safe mixing. Add custom wavetable/PD/granular worklet implementations after native reference path is stable. No claim of exact analog hardware emulation.
3. Generate core two-bar composite grooves conditioned on actual chart; test sparse and dense charts. Implement groove scoring and candidate search; audible pulse is required even when accompaniment has no automatic drums.
4. Produce six representative internal reference renders; measure safety and request listening feedback. Do not use mere structural uniqueness as the quality gate.
5. Implement arrangement state machine and expanded automated transitions; generate two whole songs and listen. Verify meter and speed controls, phrase boundaries, no unintended rhythmic swing, and playhead alignment.
6. Compile 66 unique scores and integrate into Groove Goblin's existing HTML and scheduler. Preserve all previous game features and no external image/audio assets. Provide regression report and exact source version.
7. Optional optimize with AudioWorklet/WASM after profiling and compatibility tests. Only then publish to existing website/repository when requested, with a rollback point and live URL verification. Never claim deployment when only a local artifact exists.

**Definition of done:** the drummer's part fits the accompaniment naturally; the sound is rich, sharp, dark, propulsive and recognizably electronic; every track has a distinct compelling hook and evolving energy; no beginner skill is made harder; native audio works reliably across tested environments; the user has heard and approved representative music. Technical benchmarks alone are insufficient.

## References and further reading

The studies support the research findings; exact patch values and algorithms in this manual are engineering proposals and require experimentation. All sources accessed December 6, 2026.

1. Witek et al. (2014). *Syncopation, Body-Movement and Pleasure in Groove Music*. PLOS ONE. https://doi.org/10.1371/journal.pone.0094446
2. *Move Your Body! Low-frequency Amplitude and Syncopation Increase Groove Perception in House Music* (2024). Music Perception. https://doi.org/10.1525/mp.2024.42.2.95
3. Cameron et al. (2022). *Undetectable very-low frequency sound increases dancing at a live concert*. Current Biology. https://pubmed.ncbi.nlm.nih.gov/36347227/
4. Solberg (2014). *Waiting for the Bass to Drop*. Dancecult. https://doi.org/10.12801/1947-5403.2014.06.01.04
5. Solberg & Dibben (2019). *Peak Experiences with Electronic Dance Music*. Music Perception. https://doi.org/10.1525/mp.2019.36.4.371
6. Smith (2021). *The Functions of Continuous Processes in Contemporary Electronic Dance Music*. Music Theory Online. https://mtosmt.org/issues/mto.21.27.2/mto.21.27.2.smith.html
7. MusicRadar (2022). deadmau5 interview. https://www.musicradar.com/news/deadmau5-interview
8. MusicRadar (2021, archival 1993 interview). Orbital. https://www.musicradar.com/news/classic-interview-orbital
9. Pitchfork (2015). *Running on Instinct: How the Chemical Brothers Stay Vital*. https://pitchfork.com/features/interview/9680-running-on-instinct-how-the-chemical-brothers-stay-vital
10. Carnegie Mellon University. *FM Synthesis*, Introduction to Computer Music. https://www.cs.cmu.edu/~music/icm-online/readings/fm-synthesis/
11. Carnegie Mellon University. *Granular Synthesis*. https://www.cs.cmu.edu/~15322/book/ch10/03.html
12. Aalto University. *Virtual Analog Synthesis and Audio Effects*, bandlimited oscillator research. https://www.aalto.fi/en/department-of-signal-processing-and-acoustics/virtual-analog-synthesis-and-audio-effects
13. Kleimola et al. (2011). *Vector Phaseshaping Synthesis*. https://mural.maynoothuniversity.ie/id/eprint/4096/
14. MDN. *Background audio processing using AudioWorklet*. https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Using_AudioWorklet
15. MDN. *SharedArrayBuffer*. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer
16. MDN. *AudioWorklet*. https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet
17. ITU-R BS.1770-5 (2023). *Algorithms to measure audio programme loudness and true-peak audio level*. https://www.itu.int/rec/R-REC-BS.1770-5-202311-I/en
18. W3C. *Web Audio API 1.0*. https://www.w3.org/TR/webaudio-1.0/
19. IRCAM. *Timing and Scheduling*. https://ircam-ismm.github.io/webaudio-tutorials/scheduling/timing-and-scheduling.html
20. MDN. *AudioParam*. https://developer.mozilla.org/en-US/docs/Web/API/AudioParam
21. MDN. *AudioContext: getOutputTimestamp()*. https://developer.mozilla.org/en-US/docs/Web/API/AudioContext/getOutputTimestamp
22. MDN. *Web Audio API best practices*. https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Best_practices
23. MDN. *OfflineAudioContext*. https://developer.mozilla.org/en-US/docs/Web/API/OfflineAudioContext