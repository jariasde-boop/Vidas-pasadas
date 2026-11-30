import { RotateCcw } from 'lucide-react';
import { motorSonoro } from '../../audio/motorSonoro';
import { ETIQUETAS_VARIABLES, TEXTO_REFLEXION } from '../../data/narrativa';
import { ClaveVariable, RutaId, VariablesNarrativas } from '../../types/narrativa';
import { BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaReflexionProps {
  rutaElegida: RutaId | null;
  variables: VariablesNarrativas;
  elementosExploradosCount: number;
  onRevisarDecision: () => void;
  onReiniciar: () => void;
}

function obtenerEtiquetaNivel(valor: number): string {
  if (valor >= 70) return 'Sostenida';
  if (valor >= 45) return 'En tensión';
  if (valor >= 25) return 'Comprometida';
  return 'Crítica';
}

export function EscenaReflexion({
  rutaElegida,
  variables,
  elementosExploradosCount,
  onRevisarDecision,
  onReiniciar,
}: EscenaReflexionProps) {
  const textoRuta = rutaElegida ? TEXTO_REFLEXION.resumenPorRuta[rutaElegida] : null;

  const manejarReinicio = () => {
    motorSonoro.reproducirEfecto('decision');
    onReiniciar();
  };

  return (
    <section aria-label="Reflexión final" className="w-full">
      <EscenarioVisual
        imagenId="reflexion_final"
        tono="silencio"
        alineacionContenido="centro"
      >
        <div className="w-full max-w-6xl mx-auto space-y-6 bg-[#07090B]/82 backdrop-blur-md p-6 sm:p-9 border border-white/15">
          <div className="space-y-3">
            <p className="text-xs font-mono tracking-[0.18em] text-[#9BA4AE] uppercase">
              {TEXTO_REFLEXION.etiqueta}
            </p>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F6F8] leading-[1.03] text-balance">
              {TEXTO_REFLEXION.preguntaCentral}
            </h2>

            {textoRuta && (
              <p className="text-sm sm:text-base font-mono text-[#E07A3B] max-w-3xl">
                {textoRuta}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2 border-t border-white/10">
            {(Object.keys(ETIQUETAS_VARIABLES) as ClaveVariable[]).map((clave) => {
              const info = ETIQUETAS_VARIABLES[clave];
              const valor = variables[clave];
              return (
                <div
                  key={clave}
                  className="border border-white/10 bg-[#0D1116]/85 p-3.5 space-y-2"
                >
                  <div className="flex items-baseline justify-between gap-2 text-xs">
                    <span className="font-medium text-[#E8ECEF]">{info.nombre}</span>
                    <span className="font-mono text-[#C85A17] tabular-nums">
                      {valor} % · {obtenerEtiquetaNivel(valor)}
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#090B0D] border border-white/10">
                    <div
                      className="h-full bg-[#C85A17]"
                      style={{ width: `${valor}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-white/10">
            {TEXTO_REFLEXION.preguntasComplementarias.map((pregunta, idx) => (
              <div
                key={pregunta}
                className="border border-white/10 bg-[#0B0E12]/80 p-4 space-y-1.5"
              >
                <p className="text-[11px] font-mono text-[#8E98A3] tabular-nums">
                  0{idx + 1}
                </p>
                <p className="text-sm sm:text-base font-medium text-[#E8ECEF] leading-snug">
                  {pregunta}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
            <div className="space-y-1">
              <p className="text-xs sm:text-sm text-[#9BA4AE] max-w-xl leading-relaxed">
                {TEXTO_REFLEXION.notaSinJuicio}
              </p>
              <p className="text-[11px] font-mono text-[#8FB0CC] tabular-nums">
                Elementos revisados: {elementosExploradosCount}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <BotonVolver
                etiqueta={TEXTO_REFLEXION.botonRevisar}
                onClick={onRevisarDecision}
              />
              <button
                type="button"
                onClick={manejarReinicio}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold tracking-wider bg-[#C85A17] text-[#F8FAFC] hover:bg-[#D96823] border border-[#E07A3B]/40 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
              >
                <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{TEXTO_REFLEXION.botonReiniciar}</span>
              </button>
            </div>
          </div>
        </div>
      </EscenarioVisual>
    </section>
  );
}
