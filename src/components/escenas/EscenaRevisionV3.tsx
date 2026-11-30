import { useState } from 'react';
import { motorSonoro } from '../../audio/motorSonoro';
import { PUNTOS_REVISION_V3, TEXTO_REVISION_V3 } from '../../data/narrativa';
import { PuntoInteractivo } from '../../types/narrativa';
import { BotonAccion, BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaRevisionV3Props {
  onContinuar: () => void;
  onVolver: () => void;
}

const MAPA_HOLOGRAMA_SECCION: Record<string, string> = {
  holo_detalles_v3: 'arquitectura',
  holo_historial_v3: 'alertas',
  holo_informacion_v3: 'beneficios',
};

export function EscenaRevisionV3({
  onContinuar,
  onVolver,
}: EscenaRevisionV3Props) {
  const [seccionActivaId, setSeccionActivaId] = useState(
    TEXTO_REVISION_V3.secciones[0].id
  );
  const [seccionesLeidas, setSeccionesLeidas] = useState<string[]>([
    TEXTO_REVISION_V3.secciones[0].id,
  ]);

  const seccionActual =
    TEXTO_REVISION_V3.secciones.find((s) => s.id === seccionActivaId) ??
    TEXTO_REVISION_V3.secciones[0];

  const seleccionarSeccion = (id: string) => {
    motorSonoro.reproducirEfecto(id === 'alertas' ? 'alerta' : 'maquinaria');
    setSeccionActivaId(id);
    setSeccionesLeidas((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const manejarClicHolograma = (punto: PuntoInteractivo) => {
    const seccionDestino = MAPA_HOLOGRAMA_SECCION[punto.id];
    if (seccionDestino) {
      seleccionarSeccion(seccionDestino);
    }
  };

  return (
    <section aria-label="Revisión del AxonFlex V3" className="w-full">
      <EscenarioVisual
        imagenId="imagen_axonflex_v3"
        tono="frio"
        alineacionContenido="izquierda"
        puntosInteractivos={PUNTOS_REVISION_V3}
        onSeleccionarPunto={manejarClicHolograma}
      >
        <div className="max-w-lg space-y-4 bg-[#07090B]/82 backdrop-blur-sm p-5 sm:p-6 border border-white/12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F6F8] leading-tight">
              {TEXTO_REVISION_V3.titulo}
            </h2>
            <span className="text-[11px] font-mono text-[#9BA4AE] tabular-nums">
              {seccionesLeidas.length}/{TEXTO_REVISION_V3.secciones.length}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#DCE1E6] leading-relaxed">
            {TEXTO_REVISION_V3.introduccion}
          </p>

          <div
            role="tablist"
            aria-label="Secciones técnicas del AxonFlex V3"
            className="grid grid-cols-1 sm:grid-cols-2 gap-2"
          >
            {TEXTO_REVISION_V3.secciones.map((seccion) => {
              const activa = seccion.id === seccionActivaId;
              const esAlerta = seccion.id === 'alertas';
              return (
                <button
                  key={seccion.id}
                  type="button"
                  role="tab"
                  aria-selected={activa}
                  onClick={() => seleccionarSeccion(seccion.id)}
                  className={`min-h-[44px] px-3 py-2 text-left text-xs font-mono tracking-wide border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17] ${
                    activa
                      ? esAlerta
                        ? 'border-[#E07A3B] bg-[#C85A17]/18 text-[#F4F6F8]'
                        : 'border-[#8FB0CC] bg-[#8FB0CC]/14 text-[#F4F6F8]'
                      : 'border-white/12 bg-[#0D1116]/85 text-[#B7C0C8] hover:border-white/30 hover:text-white'
                  }`}
                >
                  {seccion.titulo}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="border border-white/12 bg-[#0D1116]/90 p-4 space-y-2"
          >
            <p className="text-xs font-mono text-[#E07A3B]">{seccionActual.titulo}</p>
            {seccionActual.parrafos.map((parrafo, idx) => (
              <p key={idx} className="text-xs sm:text-sm text-[#DCE1E6] leading-relaxed">
                {parrafo}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <BotonAccion
              etiqueta={TEXTO_REVISION_V3.boton}
              sonido="navegacion"
              onClick={onContinuar}
            />
            <BotonVolver etiqueta="VOLVER" onClick={onVolver} />
          </div>
        </div>
      </EscenarioVisual>
    </section>
  );
}
