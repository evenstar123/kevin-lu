export class AudioService {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private intervalId: number | null = null;

  constructor() {
    // Lazy init
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      await this.start();
      return true;
    }
  }

  private async start() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    
    this.isPlaying = true;
    this.scheduleNotes();
    
    // Simple ambient loop
    this.intervalId = window.setInterval(() => {
      if (this.isPlaying) this.scheduleNotes();
    }, 4000);
  }

  private stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    // We don't close the context to allow easy restart, just stop scheduling
  }

  private scheduleNotes() {
    if (!this.ctx) return;
    
    const now = this.ctx.currentTime;
    // Play a random futuristic arp
    const notes = [220, 261.63, 329.63, 392.00, 523.25]; // Am7
    
    notes.forEach((freq, i) => {
        if (Math.random() > 0.5) return;
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        
        osc.type = 'sine';
        osc.frequency.value = freq;
        
        gain.gain.setValueAtTime(0, now + i * 0.2);
        gain.gain.linearRampToValueAtTime(0.05, now + i * 0.2 + 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.2 + 0.8);
        
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        
        osc.start(now + i * 0.2);
        osc.stop(now + i * 0.2 + 1);
    });
  }
}

export const audioService = new AudioService();