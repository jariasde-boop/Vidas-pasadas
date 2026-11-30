import { Check, X } from 'lucide-react';
import { motorSonoro } from '../audio/motorSonoro';
import { ImpactoVariables, OpcionMicroDecision, PuntoInteractivo } from '../types/narrativa';

interface VentanaInspeccionProps {
  punto: PuntoInteractivo;
  decisionTomadaId?: string;
  onCerrar: () => void;
  onElegirMicroDecision?: (
    puntoId: string,
    opcion: OpcionMicroDecision,
    impacto: ImpactoVariables
  ) => void;
}

export function VentanaInspeccion({
  punto,
  decisionTomadaId,
  onCerrar,
  onElegirMicroDecision,
}: VentanaInspeccionProps) {
  const opcionElegida = punto.microDecision?.opciones.find(
    (op) => op.id === decisionTomadaId
  );

  const manejarCerrar = () => {
    motorSonoro.reproducirEfecto('clic');
    onCerrar();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={`titulo-inspeccion-${punto.id}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#06080A]/80 backdrop-blur-sm p-4 sm:p-6"
      onClick={manejarCerrar}
    >
      <div
        className="w-full max-w-2xl border border-white/20 bg-[#0E1217] text-[#E3E7EB] shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabecera de la ventana narrativa */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 bg-[#12171D]">
          <div className="space-y-1">
            <p className="text-xs font-mono tracking-wider text-[#C85A17]">
              {punto.categoria}
            </p>
            <h3
              id={`titulo-inspeccion-${punto.id}`}
              className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F6F8] leading-tight"
            >
              {punto.titulo}
            </h3>
            <p className="text-xs font-mono text-[#8E98A3]">{punto.subtitulo}</p>
          </div>

          <button
            type="button"
            onClick={manejarCerrar}
            aria-label="Cerrar ventana"
            className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] border border-white/15 bg-[#0B0E12] text-[#B7C0C8] hover:text-white hover:border-white/30 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Cuerpo narrativo */}
        <div className="p-6 sm:p-7 space-y-5">
          <p className="text-xs font-mono text-[#8FB0CC] border-b border-white/10 pb-3">
            {punto.datoContextual}
          </p>

          <div className="space-y-4">
            {punto.contenidoNarrativo.map((parrafo, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-[#D2D7DC] leading-relaxed"
              >
                {parrafo}
              </p>
            ))}
          </div>

          {/* Microdecisión interactiva */}
          {punto.microDecision && (
            <div className="pt-5 border-t border-white/10 space-y-4">
              <p className="text-sm font-medium text-[#F1F4F7]">
                {punto.microDecision.pregunta}
              </p>

              {opcionElegida ? (
                <div className="border border-[#C85A17]/40 bg-[#17120E] p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#E07A3B]">
                    <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Decisión tomada: {opcionElegida.etiqueta}</span>
                  </div>
                  <p className="text-sm text-[#DCE1E6] leading-relaxed">
                    {opcionElegida.resultado}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5">
                  {punto.microDecision.opciones.map((opcion) => (
                    <button
                      key={opcion.id}
                      type="button"
                      onClick={() =>
                        onElegirMicroDecision?.(punto.id, opcion, opcion.impacto)
                      }
                      className="w-full text-left min-h-[44px] px-4 py-3 text-sm font-medium text-[#E8ECEF] bg-[#141A21] hover:bg-[#1E2630] border border-white/15 hover:border-[#C85A17]/70 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
                    >
                      {opcion.etiqueta}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pie de cierre */}
        <div className="flex justify-end border-t border-white/10 px-6 py-4 bg-[#0B0E12]">
          <button
            type="button"
            onClick={manejarCerrar}
            className="min-h-[44px] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F4F6F8] bg-[#1B222A] hover:bg-[#C85A17] border border-white/20 hover:border-[#C85A17] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
          >
            CERRAR
          </button>
        </div>
      </div>
    </div>
  );
}
