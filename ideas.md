# Open Physics Lab — Design Direction

## Three possible directions

### Theme Name: Instrumented Observatory
Very Brief Intro: A dark, editorial scientific workspace that makes every force, vector, and measurement feel observable. It combines the calm of a planetarium with the precision of a laboratory instrument.
Probability: 0.06

### Theme Name: Field Notebook
Very Brief Intro: A warm paper-and-ink learning environment inspired by field journals, with tactile diagrams and generous annotation space. It would make advanced physics feel approachable and personal.
Probability: 0.03

### Theme Name: Kinetic Classroom
Very Brief Intro: A bright, modular studio where experiments unfold through bold geometric surfaces and visible cause-and-effect transitions. It would emphasize classroom clarity over cinematic immersion.
Probability: 0.08

## Selected direction: Instrumented Observatory

### Design Movement

Contemporary scientific editorial design with cues from observatory control rooms, precision instrumentation, and museum-quality visualization. The interface should feel like a serious instrument for thinking, not a generic dashboard and not a neon game HUD.

### Core Principles

1. **Make invisible forces legible.** Vectors, trails, axes, units, and error states are first-class visual objects.
2. **Let the experiment occupy the stage.** The 3D viewport receives the strongest contrast and the clearest hierarchy; controls orbit it contextually.
3. **Use measured depth.** Glass, hairline rules, soft atmospheric lighting, and restrained shadows create a sense of calibrated space.
4. **Teach through reversible action.** Every control has a visible physical consequence, and reset, pause, replay, and compare states are easy to find.

### Color Philosophy

The base is a near-black midnight blue that reduces visual noise and gives luminous vectors a meaningful contrast. Cobalt is the primary instrument color, teal marks quantities that are field- or motion-related, and amber is reserved for active measurement, energy input, and attention. Off-white typography keeps the experience editorial rather than synthetic. The ownable signature color is **Observatory Amber `#F6B84A`**.

### Layout Paradigm

An asymmetric instrument console: a slim left rail holds the experiment catalogue, the central canvas is the simulation theatre, and a right-side measurement well holds live readouts and lesson prompts. The lower edge becomes a timeline and data strip rather than a conventional footer. On mobile, the rail collapses into a top experiment switcher and measurement well becomes a bottom sheet.

### Signature Elements

The product uses fine coordinate crosshairs, amber measurement pins, and a recurring “orbit cut” motif in panels and section dividers. Cards are not uniformly rounded; most surfaces use squared instrument plates with only small calibrated corner radii. The logo is a sphere intersected by an orbit ring and vector arrow.

### Interaction Philosophy

Interactions should communicate physical causality. Sliders show the unit and the changed variable, dragging a body leaves a trace, pause freezes both the world and the readout, and reset restores the initial state without a hidden transition. Tooltips explain the physics in one sentence before exposing deeper detail.

### Animation

Entrance motion is a short instrument boot sequence: opacity and translate only, staggered by 40–70ms. Simulation animation is continuous and calm, with no decorative bouncing. Hover states use a 160ms ease-out and a subtle luminance shift. The active experiment changes through a short crossfade while preserving the viewport’s spatial anchor. Reduced-motion preferences disable non-essential transitions and keep physics controls instant.

### Typography System

Display and headings use **Space Grotesk** with strong weight contrast. Body copy and bilingual explanatory text use **IBM Plex Sans**, with **IBM Plex Mono** for quantities, units, timestamps, and equations. Headings are compact and sentence-cased; labels are uppercase only when they behave like instrument legends. Chinese text keeps the same hierarchy and uses the system CJK fallback stack for reliable rendering.

### Brand Essence

**Open Physics Lab is an open, bilingual 3D physics studio for learners and educators who want to see the equations move, not just read them.** Personality: precise, curious, generous.

### Brand Voice

Headlines are direct and observant. CTAs are verbs that describe a physical action rather than generic conversion language. Microcopy is calm, specific, and honest about what the model is showing.

Example lines:

> “把力畫出來，讓結果自己說明。”

> “Trace the force. Watch the consequence.”

### Wordmark & Logo

The mark is a solid sphere pierced by an orbit ring, with a short vector arrow breaking the ring at a precise tangent. The symbol must work alone at favicon scale and beside the wordmark; the wordmark is set in Space Grotesk with a custom clipped “O” echoing the orbit cut.

### Signature Brand Color

**Observatory Amber `#F6B84A`** — the color of an active probe, a measured energy transfer, and a question worth investigating.

## Implementation reminders

Every CSS, component, and page file should begin with a short comment that identifies the Instrumented Observatory direction and the file’s specific role. Prefer asymmetric compositions, visible measurement states, and generated visual assets over generic placeholders. Before each design decision, ask: “Does this choice make the experiment more observable?”
