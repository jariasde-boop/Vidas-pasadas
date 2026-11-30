import { ArrowRight } from 'lucide-react';
import { TEXTO_DECISION } from '../../data/narrativa';
import { RutaId } from '../../types/narrativa';
import { BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaDecisionProps {
  onElegirRuta: (ruta: RutaId) => void;
  onVolver: () => void;
  rutaPrevia: RutaId | null;
}

export function EscenaDecision({
  onElegirRuta,
  onVolver,
  rutaPrevia,
}: EscenaDecisionProps) {
  return (
    <section aria-label="Tres posibles decisiones" className="w-full">
      <EscenarioVisual
        imagenId="imagen_notificacion_v4"
        tono="silencio"
        alineacionContenido="centro"
      >
        <div className="w-full max-w-6xl mx-auto space-y-6 bg-[#07090B]/84 backdrop-blur-md p-6 sm:p-8 border border-white/15">
          <div className="max-w-3xl space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F6F8] leading-[1] text-balance">
              {TEXTO_DECISION.titulo}
            </h2>
            <p className="text-sm sm:text-base text-[#CBD2D9] leading-relaxed">
              {TEXTO_DECISION.contexto}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {TEXTO_DECISION.opciones.map((opcion) => {
              const fueElegidaAntes = rutaPrevia === opcion.id;
              return (
                <article
                  key={opcion.id}
                  className="flex flex-col justify-between border border-white/15 bg-[#0E1217]/90 p-5 sm:p-6 transition-colors duration-150 hover:border-white/35"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-[#8E98A3]">
                      <span className="text-[#E07A3B] font-medium">{opcion.codigo}</span>
                      {fueElegidaAntes && (
                        <span className="text-[#9BA4AE]">Elección anterior</span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#F1F4F7] leading-tight text-balance">
                      {opcion.titulo}
                    </h3>

                    <p className="text-sm text-[#C4CCD4] leading-relaxed">
                      {opcion.resumen}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-white/10 space-y-4">
                    <p className="text-xs font-mono text-[#8FB0CC]">
                      {opcion.implicacionPrincipal}
                    </p>

                    <button
                      type="button"
                      onClick={() => onElegirRuta(opcion.id)}
                      className="w-full inline-flex items-center justify-between gap-3 min-h-[46px] px-4 py-2.5 text-xs sm:text-sm font-semibold tracking-wider text-[#F4F6F8] bg-[#171D25] hover:bg-[#C85A17] border border-white/20 hover:border-[#C85A17] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
                    >
                      <span className="text-left">{opcion.etiquetaBoton}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="pt-1 flex items-center justify-between">
            <BotonVolver etiqueta="VOLVER A LA NOTIFICACIÓN" onClick={onVolver} />
          </div>
        </div>
      </EscenarioVisual>
    </section>
  );
}
