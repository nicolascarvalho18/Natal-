// Caixinha de música: "Noite Feliz" (melodia de domínio público, 1818)
// tocada via WebAudio, sem nenhum arquivo de áudio externo.

const NOTAS: Record<string, number> = {
  G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99,
};

// [nota, duração em tempos]
const MELODIA: Array<[string, number]> = [
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E5', 3],
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E5', 3],
  ['D5', 2], ['D5', 1], ['B4', 3],
  ['C5', 2], ['C5', 1], ['G4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E5', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1], ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E5', 3],
  ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1], ['C5', 3], ['E5', 3],
  ['C5', 1], ['G4', 1], ['E5', 1], ['G4', 1.5], ['F5', 0.5], ['D5', 1], ['C5', 6],
];

export class CaixinhaDeMusica {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  tocando = false;

  iniciar() {
    if (this.tocando) return;
    this.ctx = this.ctx ?? new AudioContext();
    void this.ctx.resume();
    this.tocando = true;
    this.agendarLoop();
  }

  parar() {
    this.tocando = false;
    if (this.timer !== null) window.clearTimeout(this.timer);
    this.timer = null;
    void this.ctx?.suspend();
  }

  private agendarLoop() {
    if (!this.ctx || !this.tocando) return;
    const tempo = 0.52; // segundos por tempo
    let t = this.ctx.currentTime + 0.15;
    for (const [nota, dur] of MELODIA) {
      this.tocarNota(NOTAS[nota], t, dur * tempo);
      t += dur * tempo;
    }
    const totalMs = (t - this.ctx.currentTime + 1.2) * 1000;
    this.timer = window.setTimeout(() => this.agendarLoop(), totalMs);
  }

  private tocarNota(freq: number, inicio: number, duracao: number) {
    if (!this.ctx) return;
    // Timbre de caixinha: fundamental + harmônicos que decaem rápido
    const ganho = this.ctx.createGain();
    ganho.connect(this.ctx.destination);
    const volume = 0.16;
    ganho.gain.setValueAtTime(0, inicio);
    ganho.gain.linearRampToValueAtTime(volume, inicio + 0.01);
    ganho.gain.exponentialRampToValueAtTime(0.0001, inicio + Math.max(duracao, 1.1));

    for (const [mult, amp] of [[1, 1], [2, 0.35], [3, 0.12], [4.2, 0.05]] as const) {
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * mult;
      const g = this.ctx.createGain();
      g.gain.value = amp;
      osc.connect(g).connect(ganho);
      osc.start(inicio);
      osc.stop(inicio + Math.max(duracao, 1.1) + 0.1);
    }
  }
}
