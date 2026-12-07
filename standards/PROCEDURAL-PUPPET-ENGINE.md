# Studio Snug Technical Design Manual
## The Procedural Photographic Puppet Engine

Version 1.0 — owner-approved architectural direction, 2026-12-06.
Application: Monster Meme Generator and future Studio Snug games.
Architecture: client-side photographic compositing, procedural puppet anatomy, semantic comedy generation and lightweight image export.

This is the repository Markdown edition of the design manual approved in conversation. Interactive sketches, illustrative image-search examples and checklists have been translated into textual engineering specifications. Numerical budgets, asset counts and artistic thresholds are proposed targets, not measured results. The [Puppet Gothic Visual Bible](PUPPET-GOTHIC-VISUAL-BIBLE.md), [Handmade World](HANDMADE-WORLD.md), [character guide](../assets/characters/character-guide.md), [Voice](../VOICE.md), [Physical Scale](PHYSICAL-SCALE.md), [Sharing](SHARING.md) and [Discovery](DISCOVERY.md) remain binding companion standards.

## 1. Executive design directive

Build a procedural art engine capable of assembling original, highly expressive, photographic-looking handmade monster puppets from reusable anatomical components, material textures, miniature environments and physical props. Behave like a talented puppeteer, miniature set designer, photographer and comedy writer working together.

Do not simply randomize a collection of eyes, mouths and captions. Every image needs coherent physical structure, believable material construction, a deliberate emotional performance and an intelligible comic premise.

**Photographic realism belongs to the materials. Procedural variation belongs to the anatomy. Comedy belongs to the performance.**

Ordinary use runs entirely in the browser without external image-generation APIs, paid services or server-side rendering. Image generation may be used during development to manufacture reusable assets.

## 2. Architectural overview

Eight independently testable subsystems operate on one authoritative scene description:

1. Semantic comedy director: situation, emotional collapse, visual gag.
2. Creature genetics engine: anatomy, materials, proportions, identity.
3. Photographic asset library: transparent components and environmental props.
4. Puppet performance rig: joints, gaze, expressions, physical poses.
5. Virtual cinematographer: framing, perspective, lighting, occlusion.
6. Photographic compositor: layer assembly, texture integration, shadows.
7. Meme composition engine: caption placement, typography, layout.
8. PNG export, clipboard and native sharing.

Improving the artwork must not require rewriting the humor engine, and adding a puppet type must not require modifying sharing. The image renderer and caption engine must never independently invent the subject of a meme.

## 3. Photographic material acquisition

### 3.1 Replace synthetic illustrations with photographic components

The previous renderer approximates material appearance using lines, ellipses and gradients. Real faux fur has directional fibers, color variations, clumping, tangles, scattering and irregular silhouettes; glass eyes have meaningful reflections; fabric stretches, bunches and wrinkles at joints. Capture these properties in reusable photographic-style assets instead of trying to calculate everything at runtime.

Generate or derive original components from approved references during development. Preserve the masters and export optimized transparent derivatives. Inspect actual approved reaction photographs before manufacturing new assets; do not substitute generic cartoon art.

### 3.2 Component acquisition standards

| Property | Requirement |
|---|---|
| Background | Transparent alpha |
| Projection | Consistent camera angle within asset family |
| Illumination | Soft primary light from upper left |
| Material detail | Visible fibers, seams and imperfections |
| Resolution | Generally 256–1024 px according to component size |
| Color space | sRGB |
| Master | Lossless PNG |
| Runtime | Optimized transparent WebP |
| Framing | Entire component, including stray fibers |
| Embedded text | None |
| Provenance | Original generated art or approved derivatives |

WebP supports compressed color and alpha. Keep individual fur wisps rather than simplifying them away.

### 3.3 Alpha preparation

Inspect against white, black, oatmeal, burgundy and dusty teal. Reject background-removal halos, abruptly truncated fibers, rectangular boundaries, shadows inherited from unrelated environments, background fragments between fingers or ears, and excessive compression around eyes, teeth and stitching. Preserve semitransparent fringe pixels. Do not threshold the entire edge to opaque or transparent.

## 4. Anatomical component library

Proposed mature inventory (not a prerequisite for first release):

| Category | Target |
|---|---:|
| Head silhouettes | 24 |
| Torso silhouettes | 18 |
| Fur fringe and tuft overlays | 48 |
| Fur and textile surface materials | 32 |
| Glass eyeball assemblies | 24 |
| Button eyes | 20 |
| Pupils and iris assemblies | 24 |
| Clay and fabric eyelids | 36 |
| Eyebrows | 24 |
| Noses and snouts | 24 |
| Mouth cavities | 24 |
| Felt lips | 20 |
| Teeth, fangs and buckteeth | 32 |
| Tongues | 24 |
| Ears | 36 |
| Horns and antennae | 24 |
| Upper and lower limbs | 40 |
| Paws and hand gestures | 36 |
| Feet | 18 |
| Tails | 18 |
| Clothing and accessories | 48 |
| Seams, repairs and imperfections | 40 |
| Total | 654 |

Never download the entire library simultaneously. Resolve and load only the components needed for a scene.

### 4.1 Creature families

- Lanky beasts: long limbs, narrow torsos, floppy ears, pendulous tongues, unstable posture.
- Spherical menaces: nearly round bodies, abbreviated limbs, oversized eyes, concentrated indignation.
- Rag beasts: asymmetric textile bodies, seams, patchwork repairs, button eyes, uneven stuffing.
- Feral creatures: predatory silhouettes, bristling fur, crooked fangs, ragged ears, exaggerated expressions.
- Ocular oddities: one enormous eye, three eyes, irregular placements, nonhumanoid anatomy.
- Weary antiquities: matted fibers, drooping eyelids, frayed clothing, slumped posture, profound disapproval.

All components must be original Studio Snug art or approved derivatives, not copied inspiration images.

### 4.2 Named characters versus generated creatures

Canonical character mode generates new poses for Pumpkin Sprite, Librarian Monster, Jelly, Jam, Preserves, Vampire Rabbit, Iggy, Zephyr and other established residents without unrestricted anatomical mutation. Zephyr is a nonanthropomorphic moth with no visible face; Iggy remains a one-eyed lowercase felt letter; Pumpkin Sprite does not acquire an ordinary mouth. Follow each character's current approved master, not obsolete descriptions.

Uncatalogued beast mode creates entirely new unnamed creatures from compatible anatomy and can be more adventurous.

## 5. Asset metadata and attachment system

Every component has machine-readable metadata. Coordinates are normalized to its own dimensions. Example:

~~~json
{
  "id": "head-scraggly-plum-004",
  "category": "head",
  "family": ["feral", "lanky"],
  "material": "long-pile-faux-fur",
  "view": "front",
  "file": "head-scraggly-plum-004.webp",
  "width": 640,
  "height": 580,
  "pivot": [0.5, 0.79],
  "anchors": {
    "leftEye": [0.32, 0.38],
    "rightEye": [0.68, 0.36],
    "nose": [0.51, 0.53],
    "mouth": [0.52, 0.69],
    "leftEar": [0.14, 0.16],
    "rightEar": [0.87, 0.18],
    "neck": [0.5, 0.88]
  },
  "lighting": "upper-left-soft",
  "palette": "dusty-plum",
  "approved": true
}
~~~

Each part defines its pivot: ear at root, paw at wrist, tongue at attachment inside mouth. Torso anchors include shoulders and hips. The parent attachment and child pivot must coincide under the composed affine transform. Account for the asset's padded transparent bounds, not merely the visible silhouette. Keep the complete part in the source image.

### 5.1 Compatibility

Define camera angle, scale range, species, material family, lighting, attachment type and allowed deformation. Use weighted selection only from eligible components. Do not paste a profile mouth onto a frontal head or a limb onto a torso lacking its corresponding attachment.

## 6. Procedural creature genetics

A persistent digital genome defines physical identity separately from current emotional expression:

~~~javascript
const genome = {
  seed: 824193,
  family: "lanky",
  body: "body-lanky-003",
  head: "head-scraggly-plum-004",
  proportions: {
    headScale: 1.16, bodyWidth: 0.83,
    armLength: 1.24, earAsymmetry: 0.31
  },
  materials: {
    fur: "plum-grey-mohair",
    skin: "dusty-mauve-felt",
    stitching: "mustard-thread"
  },
  face: {
    leftEye: "glass-eye-amber-007",
    rightEye: "button-eye-cream-003",
    nose: "clay-nose-crooked-002",
    teeth: "fang-set-uneven-005"
  },
  imperfections: [
    "loose-thread-left-ear",
    "repaired-belly-seam",
    "matted-fur-right-cheek"
  ]
};
~~~

### 6.1 Seeded randomness

Use a small deterministic PRNG such as Mulberry32. Separate anatomy, expression, environment, camera and cosmetic seeds. Same identity seed plus asset manifest version reproduces the same anatomy; expression seed changes pose, not creature. Comparison panels share identity. Store manifest/engine version alongside seed so future catalog changes cannot silently alter the result.

### 6.2 Intentional asymmetry

| Property | Initial experimental range |
|---|---|
| Relative eye size | 0.65–1.40 |
| Ear rotation | −35° to +35° |
| Head tilt | −25° to +25° |
| Eye vertical offset | Up to 8% of head height |
| Fang length | 0.70–1.40 of nominal |
| Left/right limb length | Up to 15% difference |
| Head-to-body ratio | Family-dependent |
| Fur clumping | Low to extreme |

Reject detached or incoherent anatomy. These are starting parameters, not permission to distort canonical characters.

## 7. Fur, felt, fabric and clay simulation

### 7.1 Base surface

Use photographic components containing real-looking material surface, highlights, wrinkles and fiber directions. Secondary adjustments include restrained color variation, localized masks, mild deformation, fringe overlays and small stains, flour, jam or loose stitching.

### 7.2 Fringe construction

Three layers: base material mass, transparent photographic edge wisps, and surface tufts/detail. SVG displacement and procedural strands supplement the photographs; they are not the primary representation of fur.

### 7.3 SVG displacement

~~~xml
<filter id="fur-edge-displacement"
        x="-15%" y="-15%" width="130%" height="130%">
  <feTurbulence type="fractalNoise"
                baseFrequency="0.04"
                numOctaves="2" seed="17" result="noise"/>
  <feDisplacementMap in="SourceGraphic" in2="noise"
                     scale="12" xChannelSelector="R"
                     yChannelSelector="G"/>
</filter>
~~~

Use selectively on flexible masks, fur edges and seams. Cache rasterized results at appropriate resolution. Do not displace the completed photograph or distort rigid eyes, teeth and material detail.

### 7.4 Material integrity

Felt bends and creases, fur compresses and spikes, glass remains rigid, clay lids deform modestly, brass rotates instead of stretching, tongues and fabric limbs bend at joints. No unrestricted warping.

## 8. Eye construction: the life of the derp

Independent assemblies: socket, eyeball, iris or button face, pupil, highlight, eyelid, brow, contact shadow. Use photographic glass/button surfaces and clay/felt lid variants.

### 8.1 Controls

Implement independent horizontal/vertical gaze, pupil dilation, eyelid droop, eye size/offset asymmetry and brow angle. Essential gaze states: inward cross-eyed, upward roll, downward, side-eye, thousand-yard stare and manic asymmetric gaze. Combine one wide eye with one heavy drooping lid. Illustrative rig controls in the original manual used 0–100% droop/asymmetry and 3–21 px pupil radius; production should use normalized geometry and per-eye bounds instead of fixed diagram pixels.

### 8.2 Eye design rules

Clamp pupils to the visible eye mask. Keep highlights coherent with the scene lamp; do not simply move highlights with pupils. Button eyes rotate as physical objects and do not have moving pupils. Each eye has independent adjustable lids. Use localized socket shading and overlap to integrate it into fur.

## 9. Skeletal performance rig

Use hierarchical 2D transforms plus limited depth/camera metadata rather than full 3D simulation initially.

~~~javascript
const rig = {
  root: { x: 480, y: 520, rotation: -8, scale: 1 },
  torso: { parent: "root", rotation: 5 },
  head: { parent: "torso", rotation: -18 },
  leftUpperArm: { parent: "torso", rotation: -65 },
  leftForearm: { parent: "leftUpperArm", rotation: 34 },
  leftPaw: { parent: "leftForearm", gesture: "splayed" }
};
~~~

Children inherit parent position, rotation and scale. Calculate final placements with affine transforms. Hide joints with overlapping photographic fur cuffs, alternate bent-limb assets, cloth folds and foreground occlusion rather than stretching photographs.

### 9.1 Five mandatory principal poses

| Pose ID | Performance and appropriate emotion |
|---|---|
| THE_MELTDOWN | Head thrown backward, gaping mouth, eyes rolled upward, arms flung away; disproportionate outrage or collapse |
| THE_GUILT_BURRITO | Body concealed in crumpled textile parcel, enormous eyes, compressed ears, possibly one regrettable paw; embarrassment or retreat |
| THE_CREEPER | Creature intrudes from edge of frame, head rotated, body obscured, gaze on object of obsession; avoidance or suspicion |
| THE_VOID_STARE | Flattened posture, frontal framing, asymmetric lids, empty gaze; exhaustion or disbelief |
| THE_PANIC_CLAW | Raised shoulders, splayed paws, wild eyes, irregular fur, unstable posture; panic or unhinged enthusiasm |

Each must be distinguishable without its caption. Pose is a full-body performance, not merely a mouth or eyelid change.

### 9.2 Additional archetypes

| Pose | Physical gag |
|---|---|
| THE_FACEPLANT | Entire creature collapsed face down |
| THE_SUSPICIOUS_SQUINT | Head withdrawn, narrowed eyes |
| THE_UNDESERVED_TRIUMPH | Heroic stance atop trivial object |
| THE_SOCIAL_FREEZE | Rigid body, awkwardly suspended hands |
| THE_SNACK_HOARDER | Paws protectively wrapped around food |
| THE_HYPERFIXATION | Face buried in a pile of materials |
| THE_DEFLATED_BEAST | Slumped torso, collapsed ears |
| THE_AFFECTIONATE_DORK | Slack jaw, enthusiastically offered gift |
| THE_UNFORTUNATE_FALL | Off-balance limbs, tilted composition |
| THE_FALSE_DIGNITY | Formal posture undermined by visible catastrophe |

## 10. Virtual cinematography

Do not always use a frontal portrait. Camera is part of the joke.

- Invasive close-up: unreasonable intensity, too-close eyes and nose.
- Wide lonely shot: tiny defeated subject, negative space.
- Dutch angle: physical catastrophe, controlled tilt.
- Obstructed view: suspicious lurking, foreground door/furniture occlusion.

### 10.1 Example camera presets

~~~javascript
const CAMERA_PRESETS = {
  invasiveCloseup: {zoom: 1.7, rotation: -5, subjectX: 0.53, subjectY: 0.48},
  patheticWideShot: {zoom: 0.52, rotation: 0, subjectX: 0.76, subjectY: 0.72},
  catastrophicTilt: {zoom: 1.15, rotation: 13, subjectX: 0.48, subjectY: 0.55},
  suspiciousIntrusion: {zoom: 1.28, rotation: -9, subjectX: 0.13, subjectY: 0.79}
};
~~~

### 10.2 Depth and perspective

2.5D background, subject and foreground planes; depth determines relative scale, occlusion and optional defocus. Rotation of a frontal photograph does not produce a genuine side view: author compatible front, three-quarter and profile families. For motion gags use restrained directional blur on moving parts while preserving legible principal expression.

## 11. Handmade environments

All environments appear made by inhabitants. Reuse approved material textures.

| Environment | Physical construction |
|---|---|
| Workshop | Craft-stick table, hot glue, cardboard, matted yarn |
| Library | Balsa shelves, stitched books, felt rugs |
| Kitchen | Putty crockery, cardboard cupboards, sculpted food |
| Office | Crooked miniature desk, clay keyboard, paper inbox |
| Bedroom | Quilted walls, rag blankets, stuffed pillows |
| Garden | Wool vegetation, painted cardboard, wire branches |
| Theatre | Velvet scraps, cardboard proscenium, paper lanterns |
| Laundry | Felt socks, folded textiles, cardboard appliances |

### 11.1 Props as narrative evidence

Burnt toast, jam on face, piles of notebooks and crumbs reveal what happened. Catalog mugs, biscuits, cake, yarn, books, paperclips, thumbtacks, envelopes, socks, computers, crooked instruments, blankets, spectacles and household objects. Each prop has dimensions, anchors, lighting and states: intact/bitten/crushed biscuit, scattered crumbs, paw grip, etc. Props must explain or reinforce the joke, not become random decoration.

## 12. Photographic compositing pipeline

Render in deliberate depth order, with the scene-specific occlusion graph overriding the general order where appropriate:

1. Background environment: room and distant objects.
2. Environmental shadows: floor, furniture, contact.
3. Rear anatomy: tail, rear ears, distant limbs.
4. Main anatomy: torso, head, clothing.
5. Face: eyes, lids, lips, teeth, tongue.
6. Foreground anatomy and props: paws, held objects, blankets.
7. Material integration: seams, contact shading, stray fibers.
8. Camera effects and meme typography: crop, restrained optical effects, readable captions.

Canvas 2D is primary; use drawImage() and compositing/clipping operations. Use offscreen buffers for reusable assemblies.

### 12.1 Contact shadows

A paw on a mug, an eye in a socket and a beast on a tabletop have different contact shadows. Avoid identical drop shadows on all parts, which create a sticker collage.

### 12.2 Shared illumination

~~~javascript
const lightProfile = {
  direction: [-0.6, -0.8],
  temperature: "warm", intensity: 0.85,
  ambient: 0.30, rimLight: 0.12, shadowSoftness: 0.65
};
~~~

Artistic controls, not a physically accurate light transport simulator. Prefer compatible pre-lit photographs over computationally repairing contradictory illumination.

## 13. Semantic comedy director

Start with a recognizable mundane situation, identify its emotional consequence, exaggerate it through physical performance, select props and camera, then assemble the caption.

**Hyper-specific human situation + disproportionate puppet reaction + optional vernacular punchline.**

| Human situation | Performance | Punchline |
|---|---|---|
| A five-minute meeting reaches 47 minutes | Void stare | My corporeal form is buffering in the broom closet. |
| Remembering an awkward comment from 2019 | Guilt burrito | The council of internal cringe has convened. |
| Avoiding one important email | Creeper hiding behind desk | If I do not perceive the inbox, the inbox cannot hurt the beast. |
| Discovering a hobby at 1:43 AM | Panic claw surrounded by supplies | Sleep is a social construct invented by people without wool scraps. |
| Clean laundry also needs folding | Faceplant | The task has revealed a second, more sinister task. |
| Sending a message to the wrong person | Social freeze | My soul has departed through the nearest ventilation shaft. |

### 13.1 Preset schema

~~~javascript
const preset = {
  id: "quick-meeting-004",
  theme: "work-burnout",
  situation: "meeting-running-long",
  emotion: "existential-exhaustion",
  intensity: 0.86,
  setup: "When the 'quick five-minute sync' hits the 47-minute mark:",
  punchlines: [
    "My corporeal form is buffering in the broom closet.",
    "The beast has ceased to inhabit its own face.",
    "I have aged three winters beside this mug."
  ],
  performance: {
    pose: "THE_VOID_STARE",
    gaze: "upward",
    leftEyelid: 0.68,
    rightEyelid: 0.14,
    pupilScale: 0.82,
    mouth: "slack"
  },
  environment: "office",
  requiredProps: ["half-empty-mug"],
  optionalProps: ["crooked-notebook"],
  camera: "invasiveCloseup",
  forbiddenExpressions: ["ecstatic", "triumphant"]
};
~~~

### 13.2 Constraints

Reject contradictory expressions, props and captions. Intentional contrast must be authored (e.g., triumphant beast standing on one folded sock). Captions reroll only among variants compatible with the existing scene, preserving its image and genome. A new scenario is a new generation event. A user can type custom captions freely; do not pretend they are automatically semantically matched.

### 13.3 Menagerie vernacular

Accessible contemporary setup, distinctive Puppet Gothic punchline. Use floorboards, paws, marrow, velvet, biscuits, coals and cupboards where meaningful. Prefer jokes understandable in roughly three seconds. Proper sentence case, uppercase I, intentional punctuation. Preserve custom captions verbatim. Consult VOICE.md and existing meme bank; do not invent a claim that a separately named vernacular resource was found.

### 13.4 Humor quality

Editorial scores: specificity, relatability, visual congruence, brevity, surprise. These are judgment calls, not scientifically validated virality predictions. Exclude weak combinations instead of maximizing arbitrary variation. A thousand excellent memes are worth more than a million nonsensical ones.

## 14. Comparisons and multiple panels

Same genome and recognizable identity, changed emotional/physical performance. Store authored transitions rather than two independently randomized captions.

~~~javascript
const comparison = {
  theme: "midnight-hyperfixation",
  preserveGenome: true,
  panels: [
    {
      caption: "Me at 9 PM: A sensible bedtime.",
      pose: "THE_GUILT_BURRITO",
      emotion: "contentment",
      props: ["blanket"]
    },
    {
      caption: "Me at 3 AM: The entire bibliography.",
      pose: "THE_PANIC_CLAW",
      emotion: "unhinged-enthusiasm",
      props: ["books", "notebooks"]
    }
  ]
};
~~~

## 15. Meme typography

Retain modern social card (white or dark header above image), classic outlined image macro (top and bottom text), and two-panel comparison. Keep sentence case from the approved caption polish; custom captions verbatim. The export resembles an ordinary internet meme, not an ornate promotional poster. Elaborate handmade styling belongs to depicted creatures, sets and editor interface. System sans-serif for social cards, bold Impact-style outline for macros. Measure canvas text, wrap long words, fit all captions within reserved bounds. Target approximately 1080 px width for export and lower-resolution preview when necessary. Preserve unobtrusive studio attribution and canonical URL.

## 16. Performance engineering

Proposed budgets, to be measured on representative inexpensive laptops and mobile devices:

| Resource | Target |
|---|---|
| Shared application JS | Under 70 KB compressed |
| Homepage static preview | Under 150 KB |
| Initial procedural asset package | Under 500 KB |
| Additional scene-specific assets | Under 250 KB where practical |
| Cached scene generation | Under 300 ms on reference devices |
| Preview | 720–960 px wide |
| Export | 1080–1200 px wide |
| Decoded image cache | Approximately 32–64 MB |
| External runtime dependencies | Zero preferred |

### 16.1 Lazy loading

Homepage shows an optimized static meme and functioning navigation first. Load renderer independently; resolve required asset IDs, fetch only missing assets, decode, composite, cache completed scene. Offscreen pre-rendering avoids repeated expensive operations.

### 16.2 Bounded caches

Separate decoded photographic components, assembled identities and completed scenes. LRU eviction; account for decoded pixel memory, not compressed transfer size. A 1024×1024 RGBA bitmap uses about 4 MiB before overhead. Release evicted ImageBitmaps and temporary object URLs. Do not retain unlimited full-resolution components.

### 16.3 Avoid unnecessary regeneration

Caption edit: preserve scene bitmap, redraw typography only. Expression edit: preserve genome and compatible components. New random meme: new creature and situation. Cancel stale asynchronous renders using revision tokens, and never export a stale image under new captions.

## 17. Sharing and export

Preserve existing infrastructure and SHARING.md. Prepare final PNG before enabling share. Invoke share directly from the user's click; feature-detect file support. Example:

~~~javascript
async function sharePreparedMeme(blob) {
  const file = new File(
    [blob], "studio-snug-monster-meme.png", {type: "image/png"}
  );
  const url = "https://studiosnug.wendywisemanfisher.workers.dev/monster-memes/";
  if (navigator.share && navigator.canShare?.({files: [file]})) {
    try {
      await navigator.share({files: [file], text: url});
      return "Share handoff complete.";
    } catch (error) {
      if (error.name === "AbortError") return "Sharing canceled.";
      return "Use Copy Image or Save PNG.";
    }
  }
  if (navigator.clipboard?.write && typeof ClipboardItem !== "undefined") {
    try {
      await navigator.clipboard.write([new ClipboardItem({"image/png": blob})]);
      return "Image copied.";
    } catch {
      return "Use Save PNG.";
    }
  }
  return "Use Save PNG.";
}
~~~

This illustrates the contract; production feature detection must also handle synchronous exceptions, denied permissions, unsupported File, and secure-context requirements. Native share handoff is not proof of delivery. Retain dedicated Save PNG, Copy Image and Copy Caption & Link (manual text selection fallback). Use same-origin assets or correctly authorized CORS to avoid a tainted canvas. User-initiated sharing only. Never expose private data by default.

## 18. Repository organization

Proposed modular development layout (not yet all implemented):

~~~text
monster-memes/
  index.html
  home-loader.js
  engine.js
  src/
    genetics.js
    anatomy.js
    asset-loader.js
    pose-rig.js
    expressions.js
    camera.js
    lighting.js
    compositor.js
    comedy-director.js
    typography.js
    export.js
  data/
    creature-families.json
    poses.json
    expressions.json
    meme-presets.json
    comparisons.json
  tests/
assets/
  procedural-puppets/
    manifest.json
    heads/
    bodies/
    fur/
    eyes/
    eyelids/
    mouths/
    teeth/
    ears/
    limbs/
    paws/
    clothing/
    imperfections/
    props/
    environments/
standards/
  PROCEDURAL-PUPPET-ENGINE.md
~~~

Homepage and full editor consume one engine. Do not fork the humor, anatomy, rendering or export code between surfaces. Existing working routes and controls must survive incremental migration; keep photographic still-image mode as a functioning fallback.

## 19. Testing and visual QA

### 19.1 Automated checks

Test deterministic genomes, valid anchors, compatibility, missing-image fallbacks, all applicable pose/expression combinations, semantic associations, text overflow, PNG integrity, stale-render cancellation and sharing fallbacks. Generate fixed-seed contact sheets for visual regression. Test real mobile and desktop browsers and record which were actually tested. Simulated canvas/DOM tests cannot certify photographic realism, PNG output or actual native sharing.

### 19.2 Human artistic evaluation

Score each criterion from 0 (unacceptable) to 5 (excellent):

- Photographic material realism.
- Believable anatomical assembly.
- Wonky Puppet Gothic identity.
- Physical expressiveness.
- Camera and lighting coherence.
- Caption-image relationship.
- Relatability.
- Comedic impact.

Proposed initial pass: 32/40 and every category at least 3. Revisit threshold using approved examples. Human visual review is mandatory before presenting a new rendering mode as photorealistic.

### 19.3 Rejections

Reject floating anatomy, halos, incompatible camera angles, contradictory shadows, generic cartoons, unreadable text, semantically unrelated scenes or humor dependent on cruelty, prejudice or humiliation of vulnerable people. Express the absurdity of being alive; do not ridicule suffering.

## 20. Incremental roadmap

- [ ] Photographic anatomy starter kit: approximately 50 compatible transparent parts, two families.
- [ ] Basic photographic compositor: anchor-based placement, depth, contact shadows.
- [ ] Expressive eye assemblies: independent pupils/lids, button eyes, asymmetric gaze.
- [ ] Five principal performance rigs: meltdown, guilt burrito, creeper, void stare, panic claw.
- [ ] Photographic environment kit: workshop, library, bedroom, office and props.
- [ ] Semantic director: at least 50 carefully authored situation-performance presets.
- [ ] Camera system: close-ups, intrusion, tilt, distant compositions.
- [ ] Canonical character adapters preserving identity.
- [ ] Expanded genetics: additional families, materials, imperfections, combinations.
- [ ] Production optimization and testing: real browser tests, measured performance, export validation, human artistic review.

Prioritize visible quality over theoretical complexity. Build and review a small coherent first batch before mass-producing hundreds of assets. Treat incomplete requirements as migration work, not as already implemented.

## 21. Final directive

The finished engine should produce individually constructed, emotionally expressive, unexpectedly alive creatures. Not a computer randomly assembling a cartoon, but an eccentric puppet maker constructing a beast from workshop materials, putting it in a ridiculous situation and catching a photograph at precisely the funniest moment. Let audiences recognize themselves in the beast.

Success is not theoretical combinations. Success is how often visitors laugh, recognize a friend and voluntarily reach for Share. No guarantee of virality.

**Make the anatomy procedural. Make the materials photographic. Make the performance specific. Make the joke human.**

## Technical reference documentation

- WebP: https://developers.google.com/speed/webp
- Canvas drawImage: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage
- Canvas compositing: https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/globalCompositeOperation
- SVG displacement: https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/feDisplacementMap
- Canvas optimization: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas
- Web Share: https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API
- Clipboard image writing: https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/write
- Existing approved reaction library: ../assets/materials/memes/reaction-library/monster-puppets/

These references are implementation resources, not claims of universal browser support. Verify current support and policies when implementing. This manual does not itself change production artwork, runtime or deployment.
