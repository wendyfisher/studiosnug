# Technical Design Manual: Zero-Download Algorithmic Audio Architecture for Studio-Grade Web Game Soundtracks

**Document Purpose**: This technical specification provides the complete algorithmic, harmonic, psychoacoustic, and system architecture required to procedurally generate album-quality, vibrant, and computationally efficient video game music directly within client web browsers [126–127, 157].

---

## 1. System Topology & Architectural Principles

Traditional browser music systems rely on either downloading static compressed audio files (which inflates initial bundle sizes and limits adaptability) or basic, unmodulated waveform generators that sound thin and mechanical [126–127]. This engine achieves studio-grade audio fidelity with zero asset downloads by programmatically rendering sound in client memory using mathematical synthesis, voice-leading optimization, and hardware-accelerated Web Audio processing [126–127, 157].

```
+-----------------------------------------------------------------------------------+
|                        ZERO-DEPENDENCY AUDIO ENGINE TOPOLOGY                      |
+-----------------------------------------------------------------------------------+
|  Game / UI Event Layer (State Engine)                                             |
|         │                                                                         |
|         ▼                                                                         |
|  Composition / Markov Engine (Web Worker)                                         |
|         │                                                                         |
|         ▼                                                                         |
|  Voice Allocator & Pool Manager (Pre-allocated TypedArrays)                       |
|         │                                                                         |
|         ▼                                                                         |
|  AudioWorklet DSP & SPSC Ring Buffer (Real-Time Audio Thread)                     |
|         │                                                                         |
|         ▼                                                                         |
|  Stem Mixing & Audio Routing Graph (Subtractive Filter & Ducking)                 |
|         │                                                                         |
|         ▼                                                                         |
|  Master Studio Processing Chain (EQ -> Saturation -> Reverb -> Compression)       |
|         │                                                                         |
|         ▼                                                                         |
|  AudioContext.destination Output Node                                             |
+-----------------------------------------------------------------------------------+
```

### 1.1 Decoupled Multi-Threaded Execution
To prevent audio crackling and dropouts caused by main-thread DOM reflows, CSS styling, or JavaScript garbage collection, the architecture is isolated across three distinct execution layers:
1. **Main UI Thread**: Tracks user interaction, initializes the browser `AudioContext`, and communicates game intensity state without executing audio math [76, 154–155].
2. **Web Worker Thread**: Runs symbolic musical calculations—evaluating Markov chains, generating chord progressions, and executing voice-leading algorithms ahead of playback time.
3. **Dedicated Real-Time Audio Thread (`AudioWorkletProcessor`)**: Executes low-latency synthesis and digital signal processing (DSP) synchronously within the mandatory 128-sample render quantum (\\(2.67\text{ ms}\\) at \\(48\text{ kHz}\\)) [66, 68–69, 151, 350]. Communication from the worker thread is handled via a wait-free Single-Producer Single-Consumer (SPSC) ring buffer backed by `SharedArrayBuffer` and `Atomics`.

---

## 2. Procedural Timbral Design & Zero-Download Synthesis

```
+-----------------------------------------------------------------------------------+
|                        TIMBRAL SYNTHESIS SIGNAL FLOW                              |
+-----------------------------------------------------------------------------------+
|  [ Modulator Osc ] ───> ( Gain / Mod Index )                                      |
|                                │                                                  |
|                                ▼                                                  |
|  [ Carrier Osc   ] ───> [ BiquadFilter ] ───> [ WaveShaper ] ───> [ Master Gain ] |
|  (PeriodicWave)         (Subtractive LP)     (tanh Saturation)    (Envelope ADSR) |
+-----------------------------------------------------------------------------------+
```

### 2.1 Multi-Operator Frequency Modulation (FM) Synthesis
Frequency modulation generates complex, evolving harmonic spectra with zero sample memory by routing the audio output of a modulator oscillator directly into the frequency parameter of a carrier oscillator [21–22, 128–129]:
\\[y(t) = A(t) \cdot \sin\left(2\pi f_c t + I(t) \cdot \sin(2\pi f_m t + \phi_m) + \phi_c\right)\\]
where \\(f_c\\) is the carrier frequency, \\(f_m\\) is the modulator frequency, \\(A(t)\\) is the primary amplitude envelope, and \\(I(t)\\) is the dynamic modulation index.

* **Modulation Index Control**: The modulation index is scaled by a dedicated envelope generator through a `GainNode`: \\(I(t) = \frac{\Delta f}{f_m} = \beta \cdot E_{\text{mod}}(t)\\).
* **Harmonic vs. Dissonant Spectra**: Setting modulator frequencies to integer multiples of the carrier (e.g., \\(1:1\\), \\(2:1\\), \\(3:1\\)) yields warm harmonic overtones suitable for electric pianos, bells, and brass. Non-integer ratios generate complex, inharmonic sidebands ideal for metallic percussion, cymbals, and futuristic soundscapes.
* **Acoustic Beating**: Introducing slight frequency detuning (\\(\Delta f_{\text{detune}} \in\text{ Hz}\\)) between layered operators creates natural acoustic phase beating, preventing digital sterility [28, 130, 303–304].

### 2.2 Custom Fourier Wavetables via `createPeriodicWave()`
To escape standard primitive waveforms (sine, square, sawtooth), the engine generates custom Fourier tables by supplying discrete arrays of cosine coefficients (\\(a_n\\)) and sine coefficients (\\(b_n\\)) into the inverse Discrete Fourier Transform [130–131, 203]:
\\[x(t) = \sum_{n=1}^{N} \left( a_n \cos(n \omega_0 t) + b_n \sin(n \omega_0 t) \right)\\]
* **Anti-Aliasing Roll-Off**: Higher-frequency harmonics are attenuated exponentially (\\(\text{attenuation} = e^{-n \cdot 0.08}\\)) to prevent harsh aliasing distortion above the Nyquist frequency [130–131].
* **Analog Warmth Profile**: Emphasizing odd harmonics while tapering even harmonics produces lush, warm string pads and vintage analog leads with an in-memory footprint under 1 KB [130–131, 134].

### 2.3 Subtractive Filtering & Acoustic Modeling
* **Dynamic Cutoff Sweeps**: Complex waveforms pass through a `BiquadFilterNode` (configured as low-pass or band-pass) with resonance (\\(Q \in\\)) [132–133, 208–209]. Exponential cutoff sweeps emulate natural acoustic damping: \\(f_{\text{cutoff}}(t) = f_{\text{base}} \cdot \left(\frac{f_{\text{peak}}}{f_{\text{base}}}\right)^{E_{\text{filter}}(t)}\\) [132–133].
* **Karplus-Strong Plucked String Synthesis**: A short burst of procedurally generated white noise (5 to 20 ms) is fed into a feedback loop consisting of a `DelayNode` and a low-pass `BiquadFilterNode`. The delay length dictates fundamental pitch while the low-pass filter simulates string damping, synthesizing guitars, harps, and kotos client-side [133–134].
* **Procedural Percussion Noise**: High-Q band-pass filters applied to noise buffers generate snappy snares, hi-hats, and atmospheric sweeps on demand without audio sample downloads [133–134, 323–324].

---

## 3. Genre-Specific Algorithmic Composition & Voice-Leading

```
+------------------------------------------------------------------------------------+
|                       GENRE HARMONIC FLOW COMPARISON                               |
+------------------------------------------------------------------------------------+
|  French Touch:      [ Kick (100Hz) ] ===(Sidechain Ducking)===> [ Compressed Bus ] |
|  Japanese City Pop: [ IVmaj7 ] ───> [ V7 ] ───> [ iii7 ] ───> [ vi7 ] (Royal Road)|
|  Neo-Classical:     [ Polyphonic Voices ] ───(Cost Minimization)───> [ Clean ]     |
+------------------------------------------------------------------------------------+
```

### 3.1 Genre Harmonic Frameworks
To sound commercially polished and catchy, the composition engine enforces authentic musical syntax:

1. **French Touch / Nu-Disco**:
   * *Harmonic Language*: Root-position minor 7th and dominant 9th parallel chord progressions.
   * *Rhythmic Mechanism*: Heavy four-on-the-floor kick alignment with a pronounced sidechain pump. On each kick onset, non-percussive bus gains duck by \\(-6\text{ dB}\\) to \\(-18\text{ dB}\\) over \\(10\text{ to }12\text{ ms}\\), followed by an exponential release over \\(150\text{ to }250\text{ ms}\\) [136, 147–148].
   * *Dynamic Filtering*: Master low-pass filter cutoff frequencies modulate synchronously across 8-bar or 16-bar phrase blocks.
2. **Japanese City Pop**:
   * *Harmonic Language*: Driven by the **Royal Road progression** (\\(\text{IVmaj7} \rightarrow \text{V7} \rightarrow \text{iii7} \rightarrow \text{vi7}\\)) and jazz-fusion extensions (Major 9th, Minor 9th, Dominant \\(7(\flat 9)\\)).
   * *Modulations*: Secondary dominants and transient mini \\(\text{ii-V-I}\\) modulations transition between musical sections.
   * *Bassline Mechanics*: Dynamic walking basslines utilizing pentatonic scales, chromatic passing tones, and syncopated octave leaps.
3. **Neo-Classical Chiptune**:
   * *Harmonic Language*: Harmonic Minor mode utilizing leading-tone dominant resolutions (\\(\text{i} \rightarrow \text{iv} \rightarrow \text{V7} \rightarrow \text{i}\\)).
   * *Contrapuntal Rules*: High-speed 32nd-note scalar cycling and arpeggiations with contrary voice motion and strict prohibition of parallel fifths and octaves.
4. **Synthwave**:
   * *Harmonic Language*: Natural Minor (Aeolian) and Dorian modal chord structures (\\(\text{i} \rightarrow \text{VI} \rightarrow \text{VII}\\)) utilizing open shell voicings (Root-5th-10th).
   * *Rhythmic Bass*: Driving sixteenth-note running octave basslines anchored by tight amplitude gate envelopes.

### 3.2 Voice-Leading Optimization Algorithm
To prevent jarring pitch jumps when shifting chords, candidate polyphonic voicings are evaluated using a deterministic cost-minimization function:
\\[C(V_{t-1}, V_t) = w_d \sum_{i=1}^{N} (p_{i,t} - p_{i,t-1})^2 + w_c \cdot P_{\text{crossing}}(V_t) + w_p \cdot P_{\text{parallel}}(V_{t-1}, V_t)\\]
where \\(p_{i,t}\\) is the MIDI pitch of voice \\(i\\) at step \\(t\\), \\(w_d\\) penalizes total pitch travel distance, \\(P_{\text{crossing}}\\) penalizes voice crossing (e.g., alto singing below tenor), and \\(P_{\text{parallel}}\\) penalizes parallel fifths and octaves [139–140]. The engine selects the permutation minimizing \\(C\\), ensuring smooth voice leading [139–140].

---

## 4. Structural Evolution & Adaptive Macro-Form

### 4.1 Layered Vertical Stems & Dynamic Crossfading
The mixer routing splits signals into discrete vertical stem buses: **Drums**, **Bass**, **Harmony/Pads**, **Leads/Motifs**, and **Atmosphere**. Master gains scale dynamically with game intensity (\\(\gamma \in [0.0, 1.0]\\)) using equal-power crossfade curves (\\(G_{\text{wet}} = \sin(\frac{\pi}{2} x)\\), \\(G_{\text{dry}} = \cos(\frac{\pi}{2} x)\\)) to preserve constant perceived loudness [141–142].

### 4.2 Markov-Driven Section Transitions
Macro-level structural shifts (Intro, Verse, Chorus, Bridge, Outro) are governed by a finite-state Markov transition matrix \\(P\\) [142–143, 241–242]:
\\[P = \begin{pmatrix} P_{11} & P_{12} & \dots & P_{1N} \\\\ P_{21} & P_{22} & \dots & P_{2N} \\\\ \vdots & \vdots & \ddots & \vdots \\\\ P_{N1} & P_{N2} & \dots & P_{NN} \end{pmatrix}, \quad \sum_{j=1}^{N} P_{ij} = 1.0\\]
Transitions trigger strictly on 8-bar or 16-bar phrase boundaries, accompanied by automated drum fills or filter sweeps to mask state changes.

### 4.3 Tension-Based Modal Brightness Continuum
Changes in narrative or gameplay tension dynamically alter the harmonic scale along the **tonal brightness continuum** without halting playback [143–144]:
\\[\text{Lydian} \longleftrightarrow \text{Ionian} \longleftrightarrow \text{Dorian} \longleftrightarrow \text{Aeolian} \longleftrightarrow \text{Phrygian} \longleftrightarrow \text{Locrian}\\]
Lowering tension raises modal brightness (e.g., introducing a sharp 4th for Lydian during exploration), while escalating tension shifts toward darker modes (e.g., flattening the 3rd and 7th for Dorian or adding flat 2nd/5th for high-stress encounters) [143–144].

### 4.4 Anti-Fatigue Humanization & Controlled Recurrence
Extended listening fatigue is prevented through four psychological and generative rules:
1. **The 75–95% Skeleton Rule**: 75% to 95% of the rhythmic and chordal skeleton remains stable across successive phrases, introducing variations primarily in accents, ghost notes, and fills.
2. **Gaussian Micro-Timing**: Attack times incorporate bounded Gaussian timing jitter (\\(\Delta t = \mathcal{N}(\mu=0, \sigma^2=12\text{ ms})\\)) to emulate natural human groove.
3. **Spectral Drift**: Synthesis filter cutoffs and envelope attack times undergo low-frequency random walks (\\(f \in [0.05, 0.2]\text{ Hz}\\)), ensuring consecutive notes never produce identical transient spikes.
4. **Desynchronized Macro-Cycles**: Slow variables mutate across coprime measure intervals (e.g., density shifts every 7 bars, timbre families every 11, reverb decay every 17), creating an evolving texture that runs for hours without noticeable repetition [246–247].

---

## 5. Browser-Native Mixing & Psychoacoustic Mastering

Raw synthesized waveforms lack the acoustic balance and spatial depth of professional releases. All stems sum into a master mastering chain constructed entirely from native Web Audio nodes [145–146].

```
+-----------------------------------------------------------------------------------+
|                         MASTER BUS SIGNAL PROCESSING CHAIN                        |
+-----------------------------------------------------------------------------------+
|  [ Stem Mix Sum ]                                                                 |
|         │                                                                         |
|         ▼                                                                         |
|  [ 3-Band Biquad EQ ] (Low Shelf / Peak / High Shelf)                             |
|         │                                                                         |
|         ▼                                                                         |
|  [ WaveShaper Saturation ] (tanh / arctan Curve)                                  |
|         │                                                                         |
|         ▼                                                                         |
|  [ Stereo Widener / HAAS Delay ] (15-30ms Channel Offset)                         |
|         │                                                                         |
|         ▼                                                                         |
|  [ ConvolverNode Reverb ] (Generated Decaying White Noise Buffer)                 |
|         │                                                                         |
|         ▼                                                                         |
|  [ DynamicsCompressorNode ] (Glue Compression & Safety Limiting)                  |
|         │                                                                         |
|         ▼                                                                         |
|  [ AudioContext.destination ]                                                     |
+-----------------------------------------------------------------------------------+
```

### 5.1 Three-Band Parametric Master Equalization
A cascade of three `BiquadFilterNode` instances shapes global tonal balance:
* **Low-Shelf** (\\(80\text{ Hz}\\), gain \\(-3.0\text{ dB}\\)): Cleans up sub-bass mud.
* **Peaking Filter** (\\(1.0\text{ kHz}\\), \\(Q=1.0\\), gain \\(-1.5\text{ dB}\\)): Carves out harsh mid-range clutter.
* **High-Shelf** (\\(12.0\text{ kHz}\\), gain \\(+2.5\text{ dB}\\)): Injects top-end presence and sheen.

### 5.2 Harmonic Saturation via `WaveShaperNode`
Non-linear waveshaping adds analog tape warmth and rounds off harsh digital transients. An S-curve transfer function is mapped into a `Float32Array` using a hyperbolic tangent function with `4x` oversampling to eliminate digital aliasing [146–147, 315, 347]:
\\[f(x) = \frac{\tanh(\text{drive} \cdot x)}{\tanh(\text{drive})}, \quad \text{drive} = 1.8\\]

### 5.3 Synthetic Algorithmic Impulse Reverb via `ConvolverNode`
Instead of downloading large impulse response audio files, the engine generates an impulse response buffer at startup by computing an exponentially decaying stereo noise burst [148–150, 214–215, 336]:
\\[h_L(t) = n_L(t) \cdot \left(1 - \frac{t}{T}\right)^d, \quad h_R(t) = n_R(t) \cdot \left(1 - \frac{t}{T}\right)^d\\]
where \\(n(t) \in [-1, 1]\\) is uniform white noise, \\(T\\) is duration (\\(2.5\text{ seconds}\\)), and \\(d\\) is the decay power (\\(3.5\\)) [148–149]. The resulting buffer is normalized and loaded into a `ConvolverNode`, generating rich spatial acoustics with 0 KB download overhead [149–150, 165].

### 5.4 Haas Effect Stereo Widener
A `DelayNode` offsets the right channel by \\(15\text{ to }30\text{ ms}\\) relative to the left channel. This utilizes the psychoacoustic precedence (Haas) effect to spread the perceived soundstage far beyond physical speaker boundaries without compromising phase stability.

### 5.5 Master Mix Bus Compression & Limiting
A master `DynamicsCompressorNode` acts as a final glue compressor and peak limiter to balance dynamic peaks and provide commercial loudness:
* **Threshold**: \\(-18\text{ dB}\\)
* **Knee**: \\(6.0\text{ dB}\\)
* **Ratio**: \\(3:1\\) (soft musical glue)
* **Attack**: \\(10\text{ ms}\\) (allows transients to breathe)
* **Release**: \\(100\text{ ms}\\)

---

## 6. Voice Allocation & Real-Time Performance Safeguards

### 6.1 Dynamic Voice Stealing Algorithm
To cap CPU consumption across mobile browsers, active polyphony is constrained to a static pool of 32 physical voices. When polyphony saturates, incoming notes trigger a priority scoring function:
\\[P_v = w_a \cdot A_v(t) + w_t \cdot (t - t_{\text{start}}) - w_p \cdot |\text{pitch}_v - \text{targetPitch}|\\]
where \\(A_v(t)\\) is current voice envelope amplitude and \\((t - t_{\text{start}})\\) is voice age. The voice with the lowest priority score is stolen. To prevent audible clicking during voice theft, a \\(3\text{ ms}\\) exponential volume ramp-down is scheduled immediately prior to node re-assignment.

### 6.2 Dual-Clock Lookahead Scheduling Architecture
All musical note onsets and automation changes are scheduled against `AudioContext.currentTime`. A lightweight polling timer (running every \\(20\text{ to }25\text{ ms}\\)) inspects upcoming note events and schedules any audio falling within a \\(100\text{ ms}\\) lookahead window directly onto the hardware timeline using native Web Audio automation ramps (`setValueAtTime`, `exponentialRampToValueAtTime`).

---

## 7. Implementation Checklist for ChatGPT

Direct ChatGPT to structure the engine implementation around the following modules:

1. **`AudioContextManager`**: Initializes and unlocks `AudioContext` on user interaction; sets up master output nodes and the 25 ms lookahead polling scheduler.
2. **`SynthesisVoicePool`**: Pre-allocates a static pool of 32 polyphonic voices combining FM modulator-carrier pairs, Fourier `PeriodicWave` tables, and subtractive `BiquadFilterNode` instances with voice-stealing logic [127–132, 152, 154].
3. **`CompositionEngine`**: Implements Web Worker-based Markov section transitions, scale degree modal tables (Lydian to Locrian), and the voice-leading cost optimizer [139, 142–144, 154].
4. **`StemMixer`**: Routes tracks into vertical stem channels (Drums, Bass, Harmony, Leads, Atmosphere) and executes kick drum sidechain ducking schedules [141, 147–148, 154].
5. **`MasteringRack`**: Builds the master 3-band EQ, the `tanh` `WaveShaperNode` saturation curve, the procedural noise `ConvolverNode` impulse generator, the Haas stereo delay, and the master `DynamicsCompressorNode` [146–150].

---

🎛️ Would you like to design the exact frequency ratios and envelope timings for the four-operator FM synth presets (e.g., DX7-style electric piano, slap bass, analog brass) next?