import { useState } from 'react';
import { motorSonoro } from '../../audio/motorSonoro';
import { CONTENIDO_RUTAS, PUNTO_ACEPTAR_HOLOGRAMA } from '../../data/narrativa';
import {
  ImpactoVariables,
  OpcionMicroDecision,
  PuntoInteractivo,
} from '../../types/narrativa';
import { BotonAccion, BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';
import { VentanaInspeccion } from '../VentanaInspeccion';

interface EscenaRutaRechazarProps {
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

export function EscenaRutaRechazar({
  puntosVisitados,
  decisionesLocales,
  onRegistrarVisita,
  onTomarMicroDecision,
  onContinuarReflexion,
  onVolverDecision,
}: EscenaRutaRechazarProps) {
  const ruta = CONTENIDO_RUTAS.rechazar;
  const [etapa, setEtapa] = useState<'confirmacion' | 'posterior'>('confirmacion');
  const [puntoAbierto, setPuntoAbierto] = useState<PuntoInteractivo | null>(null);

  const abrirPunto = (punto: PuntoInteractivo) => {
    onRegistrarVisita(punto.id);
    setPuntoAbierto(punto);
  };

  const avanzarAHogar = () => {
    motorSonoro.reproducirEfecto('navegacion');
    setEtapa('posterior');
  };

  if (etapa === 'confirmacion') {
    return (
      <section aria-label="Rechazo registrado" className="w-full">
        <EscenarioVisual
          imagenId={ruta.imagenConfirmacion}
          tono="alerta"
          alineacionContenido="izquierda"
          puntosInteractivos={PUNTO_ACEPTAR_HOLOGRAMA}
          onSeleccionarPunto={avanzarAHogar}
        >
          <div className="max-w-lg space-y-3.5 bg-[#07090B]/80 backdrop-blur-sm p-5 sm:p-6 border border-white/12">
            <p className="text-xs font-mono text-[#E07A3B] tabular-nums">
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

            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="flex items-baseline justify-between text-xs font-mono">
                <span className="text-[#E07A3B]">Salario conservado: 30 %</span>
                <span className="text-[#9BA4AE] tabular-nums">Reducción: -70 %</span>
              </div>
              <div className="h-2 w-full bg-[#090B0D] border border-white/10">
                <div className="h-full w-[30%] bg-[#C85A17]" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <BotonAccion
                etiqueta={ruta.etiquetaBotonConfirmar}
                sonido="navegacion"
                onClick={() => setEtapa('posterior')}
              />
              <BotonVolver etiqueta="VOLVER A DECIDIR" onClick={onVolverDecision} />
            </div>
          </div>
        </EscenarioVisual>
      </section>
    );
  }

  return (
    <section aria-label="Consecuencias económicas en el hogar" className="w-full">
      <EscenarioVisual
        imagenId={ruta.imagenPosterior}
        tono="alerta"
        alineacionContenido="izquierda"
        puntosInteractivos={ruta.puntosExploracionPosterior}
        puntosVisitados={puntosVisitados}
        onSeleccionarPunto={abrirPunto}
      >
        <div className="max-w-xl space-y-4 bg-[#07090B]/78 backdrop-blur-sm p-5 sm:p-7 border border-white/12">
          <p className="text-xs font-mono text-[#D2B49C]">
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
