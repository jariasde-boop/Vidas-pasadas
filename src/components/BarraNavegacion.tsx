import { ChevronDown, ChevronUp, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { motorSonoro } from '../audio/motorSonoro';
import { ETIQUETAS_VARIABLES, METADATOS_ESCENAS } from '../data/narrativa';
import { ClaveVariable, EscenaId, VariablesNarrativas } from '../types/narrativa';

interface BarraNavegacionProps {
  escenaActual: EscenaId;
  onReiniciar: () => void;
  progresoPorcentaje: number;
  variables: VariablesNarrativas;
  elementosExploradosCount: number;
  audioActivo: boolean;
  volumenAudio: number;
  onAlternarAudio: () => void;
  onCambiarVolumen: (volumen: number) => void;
}

function describirNivel(valor: number): string {
  if (valor >= 70) return 'Alta';
  if (valor >= 45) return 'Media';
  if (valor >= 25) return 'Comprometida';
  return 'Crítica';
}

export function BarraNavegacion({
  escenaActual,
  onReiniciar,
  progresoPorcentaje,
  variables,
  elementosExploradosCount,
  audioActivo,
  volumenAudio,
  onAlternarAudio,
  onCambiarVolumen,
}: BarraNavegacionProps) {
  const [mostrarEstado, setMostrarEstado] = useState(false);
  const meta = METADATOS_ESCENAS[escenaActual];
  const enJuego = escenaActual !== 'inicio';

  const manejarToggleEstado = () => {
    motorSonoro.reproducirEfecto('clic');
    setMostrarEstado((prev) => !prev);
  };

  const manejarReinicio = () => {
    motorSonoro.reproducirEfecto('rechazar');
    setMostrarEstado(false);
    onReiniciar();
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 w-full bg-gradient-to-b from-[#06080A]/85 via-[#06080A]/45 to-transparent pointer-events-none">
      <div className="mx-auto flex max-w-full items-center justify-between gap-3 sm:gap-8 px-4 sm:px-8 h-14 pointer-events-auto">
        {/* Zona 1: Título de la obra */}
        <span className="font-display text-lg sm:text-xl font-semibold tracking-wider text-[#F1F4F7] whitespace-nowrap shrink-0 drop-shadow">
          VIDAS PRESTADAS
        </span>

        {/* Zona 2: Referencia diegética sutil */}
        <div className="hidden md:flex items-center gap-3 text-xs font-mono text-[#CBD2D9]/85 tabular-nums truncate drop-shadow">
          {meta.ubicacion && <span className="truncate">{meta.ubicacion}</span>}
        </div>

        {/* Zona 3: Controles discretos sobre el escenario */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-2 border border-white/15 bg-[#090B0D]/70 backdrop-blur-sm px-2.5 min-h-[38px]">
            <button
              type="button"
              onClick={onAlternarAudio}
              aria-pressed={audioActivo}
              aria-label={audioActivo ? 'Silenciar sonido' : 'Activar sonido'}
              className="inline-flex items-center gap-1.5 py-1 text-xs font-medium tracking-wide text-[#CBD2D9] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
            >
              {audioActivo ? (
                <Volume2 className="h-3.5 w-3.5 text-[#C85A17]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#8E98A3]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {audioActivo ? 'Sonido' : 'Silencio'}
              </span>
            </button>

            <input
              type="range"
              min={0}
              max={100}
              value={audioActivo ? Math.round(volumenAudio * 100) : 0}
              onChange={(e) => onCambiarVolumen(Number(e.target.value) / 100)}
              aria-label="Volumen del sonido"
              className="hidden sm:block w-14 accent-[#C85A17] cursor-pointer"
            />
          </div>

          {enJuego && (
            <>
              <button
                type="button"
                onClick={manejarToggleEstado}
                aria-expanded={mostrarEstado}
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-medium tracking-wide text-[#E3E7EB] hover:text-white border border-white/15 hover:border-white/35 bg-[#090B0D]/70 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
              >
                <span>Estado</span>
                {mostrarEstado ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={manejarReinicio}
                className="inline-flex items-center gap-2 min-h-[38px] px-3 py-1.5 text-xs font-medium tracking-wide text-[#CBD2D9] hover:text-white border border-white/15 hover:border-white/35 bg-[#090B0D]/70 backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reiniciar</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Panel desplegable de situación del personaje */}
      {enJuego && mostrarEstado && (
        <div className="border-y border-white/10 bg-[#090B0D]/92 backdrop-blur-md pointer-events-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-8 py-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#8E98A3]">
              <span>Tu situación actual</span>
              <span className="tabular-nums">
                Hallazgos: {elementosExploradosCount}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {(Object.keys(ETIQUETAS_VARIABLES) as ClaveVariable[]).map((clave) => {
                const valor = variables[clave];
                const info = ETIQUETAS_VARIABLES[clave];
                return (
                  <div
                    key={clave}
                    className="border border-white/10 bg-[#0E1217]/90 p-3 space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="font-medium text-[#E3E7EB]">{info.nombre}</span>
                      <span className="font-mono text-[#C85A17] tabular-nums">
                        {valor} % · {describirNivel(valor)}
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-[#151A20]">
                      <div
                        className="h-full bg-[#C85A17] transition-[width] duration-300"
                        style={{ width: `${valor}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Línea fina de progreso */}
      <div className="h-[1px] w-full bg-white/[0.06]" aria-hidden="true">
        <div
          className="h-full bg-[#C85A17] transition-[width] duration-300 ease-out"
          style={{ width: `${progresoPorcentaje}%` }}
        />
      </div>
    </header>
  );
}
