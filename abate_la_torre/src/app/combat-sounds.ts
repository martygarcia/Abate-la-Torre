const effects = ['swing', 'guard', 'parry', 'wound', 'hurt', 'draw', 'victory', 'defeat'] as const;
export type CombatSound = (typeof effects)[number];

export class CombatSounds {
  private readonly samples = new Map<CombatSound, Promise<AudioBuffer | null>>();
  private readonly playing = new Set<AudioBufferSourceNode>();
  private generation = 0;

  constructor(private readonly output: GainNode) {
    for (const effect of effects) this.samples.set(effect, this.load(effect));
  }

  private async load(effect: CombatSound): Promise<AudioBuffer | null> {
    try {
      const response = await fetch(`assets/effects/${effect}.wav`);
      if (!response.ok) return null;
      return await this.output.context.decodeAudioData(await response.arrayBuffer());
    } catch {
      return null;
    }
  }

  async play(effect: CombatSound, delay: number, rate: number): Promise<void> {
    const generation = this.generation;
    const context = this.output.context;
    const when = context.currentTime + delay;
    const buffer = await this.samples.get(effect);
    if (!buffer || generation !== this.generation || context.currentTime > when + 0.25) return;

    const source = context.createBufferSource();
    source.buffer = buffer;
    source.playbackRate.value = rate;
    source.connect(this.output);
    this.playing.add(source);
    source.onended = () => this.playing.delete(source);
    source.start(when);
  }

  stop(): void {
    this.generation++;
    for (const source of this.playing) source.stop();
    this.playing.clear();
  }
}
