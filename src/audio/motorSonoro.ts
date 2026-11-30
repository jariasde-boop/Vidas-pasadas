import { EscenaId } from '../types/narrativa';

export type TipoEfectoSonoro =
  | 'clic'
  | 'navegacion'
  | 'maquinaria'
  | 'decision'
  | 'alerta'
  | 'confirmar'
  | 'rechazar';

/**
 * REGISTRO PARA REEMPLAZAR EFECTOS POR ARCHIVOS DE AUDIO ORIGINALES
 *
 * Coloque archivos en /public/audio/ y asigne su ruta (ej. '/audio/clic.mp3').
 * Mientras el valor sea null, se reproduce síntesis procedural mediante Web Audio API.
 */
export const ARCHIVOS_AUDIO_PERSONALIZADOS: Record<TipoEfectoSonoro, string | null> = {
  clic: null,
  navegacion: null,
  maquinaria: null,
  decision: null,
  alerta: null,
  confirmar: null,
  rechazar: null,
};

interface PerfilSonoroEscena {
  freqBase: number;
  freqArmonico: number;
  corteFiltro: number;
  nivelAmbiente: number;
  nivelRuido: number;
  pulsacionHz: number;
}

const PERFILES_ESCENA: Record<EscenaId, PerfilSonoroEscena> = {
  inicio: {
    freqBase: 52,
    freqArmonico: 78,
    corteFiltro: 240,
    nivelAmbiente: 0.14,
    nivelRuido: 0.032,
    pulsacionHz: 0.08,
  },
  llegada: {
    freqBase: 58,
    freqArmonico: 87,
    corteFiltro: 300,
    nivelAmbiente: 0.15,
    nivelRuido: 0.04,
    pulsacionHz: 0.12,
  },
  registro_biometrico: {
    freqBase: 64,
    freqArmonico: 128,
    corteFiltro: 370,
    nivelAmbiente: 0.16,
    nivelRuido: 0.045,
    pulsacionHz: 0.24,
  },
  revision_v3: {
    freqBase: 92,
    freqArmonico: 184,
    corteFiltro: 420,
    nivelAmbiente: 0.12,
    nivelRuido: 0.024,
    pulsacionHz: 0.28,
  },
  notificacion: {
    freqBase: 58,
    freqArmonico: 116,
    corteFiltro: 500,
    nivelAmbiente: 0.17,
    nivelRuido: 0.042,
    pulsacionHz: 0.58,
  },
  decision: {
    freqBase: 48,
    freqArmonico: 96,
    corteFiltro: 320,
    nivelAmbiente: 0.2,
    nivelRuido: 0.038,
    pulsacionHz: 0.85,
  },
  ruta_aceptar: {
    freqBase: 46,
    freqArmonico: 69,
    corteFiltro: 165,
    nivelAmbiente: 0.15,
    nivelRuido: 0.016,
    pulsacionHz: 0.05,
  },
  ruta_rechazar: {
    freqBase: 64,
    freqArmonico: 96,
    corteFiltro: 260,
    nivelAmbiente: 0.1,
    nivelRuido: 0.028,
    pulsacionHz: 0.12,
  },
  ruta_negociar: {
    freqBase: 55,
    freqArmonico: 110,
    corteFiltro: 410,
    nivelAmbiente: 0.17,
    nivelRuido: 0.055,
    pulsacionHz: 0.35,
  },
  reflexion: {
    freqBase: 49,
    freqArmonico: 73.5,
    corteFiltro: 210,
    nivelAmbiente: 0.12,
    nivelRuido: 0.025,
    pulsacionHz: 0.06,
  },
};

class MotorSonoro {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private fxGain: GainNode | null = null;
  private droneOsc1: OscillatorNode | null = null;
  private droneOsc2: OscillatorNode | null = null;
  private lfoOsc: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private noiseGain: GainNode | null = null;
  private noiseSource: AudioBufferSourceNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private activo = false;
  private silenciado = false;
  private volumen = 0.65; // 0..1
  private escenaActual: EscenaId = 'inicio';
  private ultimoEfectoTimestamp = 0;
  private fxActivos = 0;
  private buffersPersonalizados: Partial<Record<TipoEfectoSonoro, AudioBuffer>> = {};

  private asegurarContexto(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.silenciado ? 0 : this.volumen;
      this.masterGain.connect(this.ctx.destination);

      this.fxGain = this.ctx.createGain();
      this.fxGain.gain.value = 0.9;
      this.fxGain.connect(this.masterGain);

      this.crearBufferRuido();
      this.iniciarAmbienteContinuo();
      void this.precargarArchivosPersonalizados();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private async precargarArchivosPersonalizados() {
    if (!this.ctx) return;
    const entradas = Object.entries(ARCHIVOS_AUDIO_PERSONALIZADOS) as [
      TipoEfectoSonoro,
      string | null,
    ][];
    for (const [tipo, ruta] of entradas) {
      if (!ruta) continue;
      try {
        const res = await fetch(ruta);
        if (!res.ok) continue;
        const datos = await res.arrayBuffer();
        this.buffersPersonalizados[tipo] = await this.ctx.decodeAudioData(datos);
      } catch {
        // Si falla la carga, se mantiene la síntesis Web Audio como respaldo
      }
    }
  }

  private crearBufferRuido() {
    if (!this.ctx || this.noiseBuffer) return;
    const duracionBuffer = this.ctx.sampleRate * 3;
    const bufferRuido = this.ctx.createBuffer(1, duracionBuffer, this.ctx.sampleRate);
    const canal = bufferRuido.getChannelData(0);
    let ultimo = 0;
    for (let i = 0; i < duracionBuffer; i++) {
      const blanco = Math.random() * 2 - 1;
      canal[i] = (ultimo + 0.02 * blanco) / 1.02;
      ultimo = canal[i];
      canal[i] *= 2.4;
    }
    this.noiseBuffer = bufferRuido;
  }

  private iniciarAmbienteContinuo() {
    if (!this.ctx || !this.masterGain || this.droneOsc1 || !this.noiseBuffer) return;

    const ahora = this.ctx.currentTime;
    const perfil = PERFILES_ESCENA[this.escenaActual];

    this.filterNode = this.ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.setValueAtTime(perfil.corteFiltro, ahora);
    this.filterNode.Q.value = 1.1;

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(perfil.nivelAmbiente, ahora);

    this.droneOsc1 = this.ctx.createOscillator();
    this.droneOsc1.type = 'sawtooth';
    this.droneOsc1.frequency.setValueAtTime(perfil.freqBase, ahora);

    this.droneOsc2 = this.ctx.createOscillator();
    this.droneOsc2.type = 'triangle';
    this.droneOsc2.frequency.setValueAtTime(perfil.freqArmonico, ahora);

    this.lfoOsc = this.ctx.createOscillator();
    this.lfoOsc.type = 'sine';
    this.lfoOsc.frequency.setValueAtTime(perfil.pulsacionHz, ahora);

    this.lfoGain = this.ctx.createGain();
    this.lfoGain.gain.value = 0.025;

    this.lfoOsc.connect(this.lfoGain);
    this.lfoGain.connect(this.droneGain.gain);

    this.droneOsc1.connect(this.filterNode);
    this.droneOsc2.connect(this.filterNode);
    this.filterNode.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);

    this.droneOsc1.start(ahora);
    this.droneOsc2.start(ahora);
    this.lfoOsc.start(ahora);

    this.noiseSource = this.ctx.createBufferSource();
    this.noiseSource.buffer = this.noiseBuffer;
    this.noiseSource.loop = true;

    const filtroAire = this.ctx.createBiquadFilter();
    filtroAire.type = 'bandpass';
    filtroAire.frequency.value = 280;
    filtroAire.Q.value = 0.7;

    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.setValueAtTime(perfil.nivelRuido, ahora);

    this.noiseSource.connect(filtroAire);
    filtroAire.connect(this.noiseGain);
    this.noiseGain.connect(this.masterGain);
    this.noiseSource.start(ahora);
  }

  public activar(): boolean {
    const ctx = this.asegurarContexto();
    if (!ctx) return false;
    this.activo = true;
    this.silenciado = false;
    if (this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volumen, ctx.currentTime, 0.15);
    }
    this.actualizarEscena(this.escenaActual);
    return true;
  }

  public alternarSilencio(): boolean {
    if (!this.activo) {
      return this.activar();
    }
    this.silenciado = !this.silenciado;
    if (this.ctx && this.masterGain) {
      const objetivo = this.silenciado ? 0 : this.volumen;
      this.masterGain.gain.setTargetAtTime(objetivo, this.ctx.currentTime, 0.08);
    }
    return !this.silenciado;
  }

  public ajustarVolumen(nuevoVolumen: number) {
    this.volumen = Math.max(0, Math.min(1, nuevoVolumen));
    if (this.volumen === 0) {
      this.silenciado = true;
    } else if (this.silenciado) {
      this.silenciado = false;
    }

    const ctx = this.asegurarContexto();
    if (ctx && this.masterGain) {
      this.activo = true;
      const objetivo = this.silenciado ? 0 : this.volumen;
      this.masterGain.gain.setTargetAtTime(objetivo, ctx.currentTime, 0.05);
    }
  }

  public obtenerVolumen(): number {
    return this.volumen;
  }

  public estaActivo(): boolean {
    return this.activo && !this.silenciado && this.volumen > 0;
  }

  public actualizarEscena(escena: EscenaId) {
    this.escenaActual = escena;
    if (!this.ctx || !this.activo) return;

    const perfil = PERFILES_ESCENA[escena];
    const ahora = this.ctx.currentTime;

    this.droneOsc1?.frequency.setTargetAtTime(perfil.freqBase, ahora, 0.6);
    this.droneOsc2?.frequency.setTargetAtTime(perfil.freqArmonico, ahora, 0.6);
    this.filterNode?.frequency.setTargetAtTime(perfil.corteFiltro, ahora, 0.6);
    this.droneGain?.gain.setTargetAtTime(perfil.nivelAmbiente, ahora, 0.5);
    this.noiseGain?.gain.setTargetAtTime(perfil.nivelRuido, ahora, 0.5);
    this.lfoOsc?.frequency.setTargetAtTime(perfil.pulsacionHz, ahora, 0.5);
  }

  public reproducirEfecto(tipo: TipoEfectoSonoro) {
    if (this.silenciado || this.volumen <= 0) return;

    // Activar automáticamente en la primera interacción del usuario si aún no estaba iniciado
    const ctx = this.asegurarContexto();
    if (!ctx || !this.fxGain) return;
    if (!this.activo) {
      this.activo = true;
      if (this.masterGain) {
        this.masterGain.gain.setTargetAtTime(this.volumen, ctx.currentTime, 0.15);
      }
      this.actualizarEscena(this.escenaActual);
    }

    // Evitar acumulación descontrolada de efectos simultáneos
    const ahoraMs = performance.now();
    if (ahoraMs - this.ultimoEfectoTimestamp < 45 || this.fxActivos >= 3) {
      return;
    }
    this.ultimoEfectoTimestamp = ahoraMs;

    // Reproducir archivo personalizado si fue provisto
    const bufferCustom = this.buffersPersonalizados[tipo];
    if (bufferCustom) {
      const fuente = ctx.createBufferSource();
      fuente.buffer = bufferCustom;
      fuente.connect(this.fxGain);
      this.fxActivos++;
      fuente.onended = () => {
        this.fxActivos = Math.max(0, this.fxActivos - 1);
      };
      fuente.start();
      return;
    }

    const ahora = ctx.currentTime;
    this.fxActivos++;
    const liberar = (delayMs: number) => {
      window.setTimeout(() => {
        this.fxActivos = Math.max(0, this.fxActivos - 1);
      }, delayMs);
    };

    if (tipo === 'clic') {
      // Clic electrónico corto, seco y discreto
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(260, ahora);
      osc.frequency.exponentialRampToValueAtTime(95, ahora + 0.042);
      gain.gain.setValueAtTime(0.16, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.048);
      osc.connect(gain);
      gain.connect(this.fxGain);
      osc.start(ahora);
      osc.stop(ahora + 0.052);
      liberar(60);
      return;
    }

    if (tipo === 'navegacion') {
      // Pulso mecánico de avance / cambio de escena
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, ahora);
      osc.frequency.exponentialRampToValueAtTime(125, ahora + 0.075);
      gain.gain.setValueAtTime(0.18, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.085);
      osc.connect(gain);
      gain.connect(this.fxGain);
      osc.start(ahora);
      osc.stop(ahora + 0.09);
      liberar(95);
      return;
    }

    if (tipo === 'maquinaria') {
      // Respuesta mecánica / metálica al interactuar con maquinaria o equipo
      const osc = ctx.createOscillator();
      const filtro = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(145, ahora);
      osc.frequency.exponentialRampToValueAtTime(72, ahora + 0.09);
      filtro.type = 'bandpass';
      filtro.frequency.setValueAtTime(620, ahora);
      filtro.Q.value = 3.2;
      gain.gain.setValueAtTime(0.15, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.11);
      osc.connect(filtro);
      filtro.connect(gain);
      gain.connect(this.fxGain);
      osc.start(ahora);
      osc.stop(ahora + 0.12);
      liberar(125);
      return;
    }

    if (tipo === 'alerta') {
      // Señal tecnológica sobria de advertencia
      const osc = ctx.createOscillator();
      const filtro = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(184, ahora);
      osc.frequency.setValueAtTime(142, ahora + 0.09);
      filtro.type = 'lowpass';
      filtro.frequency.setValueAtTime(740, ahora);
      gain.gain.setValueAtTime(0.14, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.22);
      osc.connect(filtro);
      filtro.connect(gain);
      gain.connect(this.fxGain);
      osc.start(ahora);
      osc.stop(ahora + 0.23);
      liberar(235);
      return;
    }

    if (tipo === 'confirmar') {
      // Sonido digital de aceptación discreto y contenido
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(280, ahora);
      osc.frequency.setValueAtTime(372, ahora + 0.07);
      gain.gain.setValueAtTime(0.15, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.19);
      osc.connect(gain);
      gain.connect(this.fxGain);
      osc.start(ahora);
      osc.stop(ahora + 0.2);
      liberar(205);
      return;
    }

    if (tipo === 'rechazar') {
      // Sonido electrónico grave y breve
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(132, ahora);
      osc.frequency.exponentialRampToValueAtTime(56, ahora + 0.16);
      gain.gain.setValueAtTime(0.2, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.18);
      osc.connect(gain);
      gain.connect(this.fxGain);
      osc.start(ahora);
      osc.stop(ahora + 0.19);
      liberar(195);
      return;
    }

    // 'decision': efecto sonoro más profundo y significativo
    const sub = ctx.createOscillator();
    const armonico = ctx.createOscillator();
    const gain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(108, ahora);
    sub.frequency.exponentialRampToValueAtTime(52, ahora + 0.24);
    armonico.type = 'triangle';
    armonico.frequency.setValueAtTime(216, ahora);
    armonico.frequency.exponentialRampToValueAtTime(104, ahora + 0.2);
    gain.gain.setValueAtTime(0.22, ahora);
    gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.27);
    sub.connect(gain);
    armonico.connect(gain);
    gain.connect(this.fxGain);
    sub.start(ahora);
    armonico.start(ahora);
    sub.stop(ahora + 0.28);
    armonico.stop(ahora + 0.28);
    liberar(285);
  }
}

export const motorSonoro = new MotorSonoro();
