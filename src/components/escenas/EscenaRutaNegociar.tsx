import { useState } from 'react';
import { CONTENIDO_RUTAS, TESTIMONIOS_NEGOCIACION } from '../../data/narrativa';
import {
  ImpactoVariables,
  OpcionMicroDecision,
  PuntoInteractivo,
} from '../../types/narrativa';
import { BotonAccion, BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';
import { VentanaInspeccion } from '../VentanaInspeccion';

interface EscenaRutaNegociarProps {
  puntosVisitados: string[];
  decisionesLocales: Record<string, string>;
  onRegistrarVisita: (puntoId: string) => void;
  onTomarMicroDecision: (
    puntoId: string,
    opcion: OpcionMicroDecision,
    impacto: ImpactoVariables
  ) => void;
  onContinuarReflexion: () => void;
  onVolverDecision: () => void;
}

export function EscenaRutaNegociar({
  puntosVisitados,
  decisionesLocales,
  onRegistrarVisita,
  onTomarMicroDecision,
  onContinuarReflexion,
  onVolverDecision,
}: EscenaRutaNegociarProps) {
  const ruta = CONTENIDO_RUTAS.negociar;
  const [etapa, setEtapa] = useState<'confirmacion' | 'posterior'>('confirmacion');
  const [puntoAbierto, setPuntoAbierto] = useState<PuntoInteractivo | null>(null);

  const abrirPunto = (punto: PuntoInteractivo) => {
    onRegistrarVisita(punto.id);
    setPuntoAbierto(punto);
  };

  if (etapa === 'confirmacion') {
    return (
      <section aria-label="Conversación colectiva en vestidores" className="w-full">
        <EscenarioVisual
          imagenId={ruta.imagenConfirmacion}
          tono="tension"
          alineacionContenido="izquierda"
          puntosInteractivos={TESTIMONIOS_NEGOCIACION}
          puntosVisitados={puntosVisitados}
          onSeleccionarPunto={abrirPunto}
        >
          <div className="max-w-lg space-y-3.5 bg-[#07090B]/80 backdrop-blur-sm p-5 sm:p-6 border border-white/12">
            <p className="text-xs font-mono text-[#B7C0C8]">
              {ruta.ubicacionConfirmacion}
            </p>

            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#F4F6F8] leading-[1.04] text-balance">
              {ruta.titularConfirmacion}
            </h2>

            <div className="space-y-2">
              {ruta.relatoConfirmacion.map((parrafo, idx) => (
                <p key={idx} className="text-sm text-[#DCE1E6] leading-relaxed">
                  {parrafo}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <BotonAccion
                etiqueta={ruta.etiquetaBotonConfirmar}
                sonido="decision"
                onClick={() => setEtapa('posterior')}
              />
              <BotonVolver etiqueta="VOLVER A DECIDIR" onClick={onVolverDecision} />
            </div>
          </div>
        </EscenarioVisual>

        {puntoAbierto && (
          <VentanaInspeccion
            punto={puntoAbierto}
            decisionTomadaId={decisionesLocales[puntoAbierto.id]}
            onCerrar={() => setPuntoAbierto(null)}
            onElegirMicroDecision={onTomarMicroDecision}
          />
        )}
      </section>
    );
  }

  return (
    <section aria-label="Respuesta de gerencia ante petición colectiva" className="w-full">
      <EscenarioVisual
        imagenId={ruta.imagenPosterior}
        tono="tension"
        alineacionContenido="izquierda"
        puntosInteractivos={ruta.puntosExploracionPosterior}
        puntosVisitados={puntosVisitados}
        onSeleccionarPunto={abrirPunto}
      >
        <div className="max-w-xl space-y-4 bg-[#07090B]/78 backdrop-blur-sm p-5 sm:p-7 border border-white/12">
          <p className="text-xs font-mono text-[#B7C0C8]">
            {ruta.ubicacionPosterior}
          </p>

          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F6F8] leading-[1.04] text-balance">
            {ruta.titularPosterior}
          </h2>

          <div className="space-y-2">
            {ruta.relatoPosterior.map((parrafo, idx) => (
              <p key={idx} className="text-sm sm:text-base text-[#DCE1E6] leading-relaxed">
                {parrafo}
              </p>
            ))}
          </div>

          <p className="text-xs font-mono text-[#E07A3B] pt-1">
            {ruta.tensionCentral}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <BotonAccion
              etiqueta={ruta.etiquetaBotonFinal}
              sonido="navegacion"
              onClick={onContinuarReflexion}
            />
            <BotonVolver
              etiqueta="VOLVER"
              onClick={() => setEtapa('confirmacion')}
            />
          </div>
        </div>
      </EscenarioVisual>

      {puntoAbierto && (
        <VentanaInspeccion
          punto={puntoAbierto}
          decisionTomadaId={decisionesLocales[puntoAbierto.id]}
          onCerrar={() => setPuntoAbierto(null)}
          onElegirMicroDecision={onTomarMicroDecision}
        />
      )}
    </section>
  );
}
