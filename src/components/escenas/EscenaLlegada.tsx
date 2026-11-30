import { motorSonoro } from '../../audio/motorSonoro';
import { PUNTOS_LLEGADA, TEXTO_LLEGADA } from '../../data/narrativa';
import { BotonAccion, BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaLlegadaProps {
  onValidarIdentidad: () => void;
  onVolver: () => void;
}

export function EscenaLlegada({
  onValidarIdentidad,
  onVolver,
}: EscenaLlegadaProps) {
  const manejarAccesoLector = () => {
    motorSonoro.reproducirEfecto('navegacion');
    onValidarIdentidad();
  };

  return (
    <section aria-label="Llegada a TransAndina" className="w-full">
      <EscenarioVisual
        imagenId="imagen_entrada"
        tono="neutro"
        alineacionContenido="izquierda"
        puntosInteractivos={PUNTOS_LLEGADA}
        onSeleccionarPunto={manejarAccesoLector}
      >
        <div className="max-w-lg space-y-4 bg-[#07090B]/80 backdrop-blur-sm p-5 sm:p-7 border border-white/12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F6F8] leading-tight">
            {TEXTO_LLEGADA.titulo}
          </h2>

          <p className="text-sm sm:text-base text-[#DCE1E6] leading-relaxed">
            {TEXTO_LLEGADA.relato}
          </p>

          <dl className="grid grid-cols-2 gap-2.5 pt-2 border-t border-white/10">
            {TEXTO_LLEGADA.datosLaborales.map((dato) => (
              <div
                key={dato.etiqueta}
                className="border border-white/10 bg-[#0D1116]/85 px-3 py-2"
              >
                <dt className="text-[11px] font-mono text-[#9BA4AE]">{dato.etiqueta}</dt>
                <dd className="text-xs sm:text-sm font-medium text-[#F1F4F7]">
                  {dato.valor}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <BotonAccion
              etiqueta={TEXTO_LLEGADA.boton}
              sonido="navegacion"
              onClick={onValidarIdentidad}
            />
            <BotonVolver etiqueta="VOLVER" onClick={onVolver} />
          </div>
        </div>
      </EscenarioVisual>
    </section>
  );
}
