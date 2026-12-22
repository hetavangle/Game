/* Fighter sounds are short recipes played through Web Audio: no files to load,
   and a whole super can be silenced at once. A cue is a list of layers. */
const cueNote = n => 440 * 2 ** ((n - 69) / 12);

// Pitch slides from f0 to f1 over `len` seconds. `at` delays it, `pan` is -1 to 1.
const tone = (wave, f0, f1, len, gain, at = 0, pan = 0, attack = .004) => [{wave, f0, f1, len, gain, at, pan, attack}];
// Noise through a filter that slides from f0 to f1.
const hiss = (filter, f0, f1, len, gain, at = 0, pan = 0, q = 1, attack = .004) => [{filter, f0, f1, len, gain, at, pan, q, attack}];
// MIDI note numbers, one every `step` seconds. A null is a rest.
const notes = (wave, list, step, len, gain, at = 0, spread = .3) => list.flatMap((n, i) => n === null ? [] :
  tone(wave, cueNote(n), cueNote(n), len, gain, at + i * step, spread * (list.length > 1 ? i / (list.length - 1) * 2 - 1 : 0)));
const cueAt = (layers, at) => layers.map(l => ({...l, at: l.at + at}));

const cueBusGain = .5, cueVoiceLimit = 72;
let cueNoise = null;
function cueNoiseBuffer(ctx) {
  if (cueNoise?.sampleRate === ctx.sampleRate) return cueNoise;
  cueNoise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = cueNoise.getChannelData(0);
  let seed = 22222;
  for (let i = 0; i < data.length; i++) data[i] = (seed = seed * 16807 % 2147483647) / 1073741823.5 - 1;
  return cueNoise;
}

/** One group of sounds that can be stopped together. Mute, limiter and pause come from the game's own effects bus. */
class CueGroup {
  constructor(audio, echo = 0) {
    this.audio = audio;
    this.live = new Set();
    this.echo = echo;
  }
  open() {
    const {ctx, sfxBus} = this.audio;
    if (this.out || !ctx || !sfxBus) return this.out;
    this.out = ctx.createGain();
    this.out.gain.value = cueBusGain;
    this.out.connect(sfxBus);
    if (this.echo) {
      const delay = ctx.createDelay(.5), loop = ctx.createGain(), soft = ctx.createBiquadFilter();
      delay.delayTime.value = .13;
      loop.gain.value = this.echo;
      soft.type = "lowpass";
      soft.frequency.value = 2400;
      this.out.connect(delay).connect(soft).connect(loop).connect(sfxBus);
      loop.connect(delay);
      this.tail = [delay, soft, loop];
    }
    return this.out;
  }
  play(layers, gain = 1, pan = 0) {
    const {ctx, muted} = this.audio;
    if (!layers || muted || !ctx || ctx.state !== "running" || !this.open()) return;
    for (const l of layers) {
      if (this.live.size >= cueVoiceLimit) return;
      const start = ctx.currentTime + l.at, end = start + l.len, level = ctx.createGain(), side = ctx.createStereoPanner?.();
      let source, chain;
      if (l.wave) {
        source = chain = ctx.createOscillator();
        source.type = l.wave;
        source.frequency.setValueAtTime(l.f0, start);
        if (l.f1 !== l.f0) source.frequency.exponentialRampToValueAtTime(Math.max(1, l.f1), end);
      } else {
        source = ctx.createBufferSource();
        source.buffer = cueNoiseBuffer(ctx);
        source.loop = true;
        chain = ctx.createBiquadFilter();
        chain.type = l.filter;
        chain.Q.value = l.q;
        chain.frequency.setValueAtTime(l.f0, start);
        chain.frequency.exponentialRampToValueAtTime(Math.max(20, l.f1), end);
        source.connect(chain);
      }
      level.gain.setValueAtTime(.0001, start);
      level.gain.linearRampToValueAtTime(Math.max(.0002, l.gain * gain), start + Math.min(l.attack, l.len * .5));
      level.gain.exponentialRampToValueAtTime(.0001, end);
      if (side) {
        side.pan.value = Math.max(-1, Math.min(1, l.pan + pan));
        chain.connect(level).connect(side).connect(this.out);
      } else chain.connect(level).connect(this.out);
      const voice = {source, nodes: [chain, level, side]};
      this.live.add(voice);
      source.onended = () => this.drop(voice);
      source.start(start);
      source.stop(end + .02);
    }
  }
  drop(voice) {
    this.live.delete(voice);
    for (const node of [voice.source, ...voice.nodes]) node?.disconnect();
  }
  /** Fades over 40 ms to avoid a click, and cancels everything still scheduled. */
  stop() {
    const {ctx} = this.audio;
    if (!this.out) return;
    const now = ctx.currentTime, out = this.out, tail = this.tail ?? [];
    out.gain.cancelScheduledValues(now);
    out.gain.setValueAtTime(out.gain.value, now);
    out.gain.linearRampToValueAtTime(0, now + .04);
    for (const voice of this.live) {
      try { voice.source.stop(now + .05); } catch {}
    }
    setTimeout(() => { for (const node of [out, ...tail]) node.disconnect(); }, 90);
    this.live.clear();
    this.out = this.tail = null;
  }
}

/** A regular-fight sound: the fighter's own layer over the shared whoosh and impact. */
function fighterCue(audio, id, name, gain = 1, pan = 0) {
  const layers = fighterKits[id]?.sound?.[name];
  if (layers) (audio.fighterCues ??= new CueGroup(audio)).play(layers, gain, pan);
}
