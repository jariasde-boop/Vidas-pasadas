import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { motorSonoro } from '../../audio/motorSonoro';
import { PUNTOS_NOTIFICACION, TEXTO_NOTIFICACION } from '../../data/narrativa';
import { BotonAccion, BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaNotificacionProps {
  onContinuarDecision: () => void;
  onVolver: () => void;
}

export function EscenaNotificacion({
  onContinuarDecision,
  onVolver,
}: EscenaNotificacionProps) {
  const [mostrarDetalles, setMostrarDetalles] = useState(false);
  const [detallesConsultados, setDetallesConsultados] = useState(false);

  useEffect(() => {
    if (!mostrarDetalles) return;
    const manejarTecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        motorSonoro.reproducirEfecto('clic');
        setMostrarDetalles(false);
      }
    };
    window.addEventListener('keydown', manejarTecla);
    return () => window.removeEventListener('keydown', manejarTecla);
  }, [mostrarDetalles]);

  const abrirDetalles = () => {
    motorSonoro.reproducirEfecto('alerta');
    setMostrarDetalles(true);
    setDetallesConsultados(true);
  };

  const cerrarDetalles = () => {
    motorSonoro.reproducirEfecto('clic');
    setMostrarDetalles(false);
  };

  return (
    <section aria-label="Notificación corporativa AxonFlex V4" className="w-full">
      <EscenarioVisual
        imagenId="imagen_notificacion_v4"
        tono="alerta"
        alineacionContenido="izquierda"
        puntosInteractivos={PUNTOS_NOTIFICACION}
        onSeleccionarPunto={abrirDetalles}
      >
        <div className="max-w-lg space-y-4 bg-[#07090B]/82 backdrop-blur-sm p-5 sm:p-6 border border-white/12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F6F8] leading-tight">
            {TEXTO_NOTIFICACION.titulo}
          </h2>

          <p className="text-sm text-[#DCE1E6] leading-relaxed">
            {TEXTO_NOTIFICACION.resumen}
          </p>

          <ul className="space-y-2 border-t border-white/10 pt-3 text-xs sm:text-sm text-[#DCE1E6]">
            {TEXTO_NOTIFICACION.condiciones.map((condicion) => (
              <li key={condicion} className="flex items-start gap-2">
                <span className="text-[#E07A3B] font-mono">•</span>
                <span>{condicion}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <BotonAccion
              etiqueta={TEXTO_NOTIFICACION.botonDetalles}
              variante={detallesConsultados ? 'secundario' : 'primario'}
              conFlecha={false}
              sonido="alerta"
              onClick={abrirDetalles}
            />
            <BotonAccion
              etiqueta={TEXTO_NOTIFICACION.botonDecidir}
              variante={detallesConsultados ? 'primario' : 'secundario'}
              sonido="decision"
              onClick={onContinuarDecision}
            />
            <BotonVolver etiqueta="VOLVER" onClick={onVolver} />
          </div>
        </div>
      </EscenarioVisual>

      {mostrarDetalles && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="titulo-detalles-v4"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#040608]/80 backdrop-blur-sm"
        >
          <div className="w-full max-w-xl bg-[#0D1014] border border-white/15 shadow-2xl">
            <div className="flex items-start justify-between gap-4 px-5 sm:px-6 py-4 border-b border-white/10 bg-[#11151B]">
              <h3
                id="titulo-detalles-v4"
                className="font-display text-2xl font-bold text-[#F4F6F8] leading-tight"
              >
                Detalles técnicos y laborales · AxonFlex V4
              </h3>
              <button
                type="button"
                onClick={cerrarDetalles}
                aria-label="Cerrar detalles"
                className="flex items-center justify-center min-w-[40px] min-h-[40px] border border-white/15 text-[#9BA4AE] hover:text-white hover:border-white/35 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="px-5 sm:px-6 py-5 space-y-3">
              {TEXTO_NOTIFICACION.detallesV4.map((item, idx) => (
                <div
                  key={idx}
                  className="border border-white/10 bg-[#12171E] p-3.5 text-sm text-[#DCE1E6] leading-relaxed"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="px-5 sm:px-6 py-4 border-t border-white/10 bg-[#0B0E12] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={cerrarDetalles}
                className="min-h-[42px] px-4 py-2 text-xs font-mono tracking-wider text-[#DCE1E6] hover:text-white border border-white/15 hover:border-white/35 transition-colors cursor-pointer"
              >
                CERRAR
              </button>
              <BotonAccion
                etiqueta={TEXTO_NOTIFICACION.botonDecidir}
                sonido="decision"
                onClick={() => {
                  setMostrarDetalles(false);
                  onContinuarDecision();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
