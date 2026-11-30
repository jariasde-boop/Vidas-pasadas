import { AlertTriangle, CheckCircle2, Fingerprint } from 'lucide-react';
import { useState } from 'react';
import { motorSonoro } from '../../audio/motorSonoro';
import { TEXTO_REGISTRO_BIOMETRICO } from '../../data/narrativa';
import { PuntoInteractivo } from '../../types/narrativa';
import { BotonAccion, BotonVolver } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaRegistroBiometricoProps {
  identidadValidada: boolean;
  onValidarIdentidad: () => void;
  onContinuar: () => void;
  onVolver: () => void;
}

const PUNTO_HUELLA: PuntoInteractivo[] = [
  {
    id: 'lector_huella_registro',
    numero: '01',
    titulo: 'Lector de huella',
    categoria: 'Registro biométrico',
    subtitulo: 'Validación obligatoria',
    datoContextual: 'Turno 06:00 a. m.',
    contenidoNarrativo: [],
    posicion: { top: '55%', left: '78.5%' },
    estiloZona: 'discreto',
  },
];

export function EscenaRegistroBiometrico({
  identidadValidada,
  onValidarIdentidad,
  onContinuar,
  onVolver,
}: EscenaRegistroBiometricoProps) {
  const [estadoLectura, setEstadoLectura] = useState<'pendiente' | 'error' | 'validado'>(
    identidadValidada ? 'validado' : 'pendiente'
  );

  const ejecutarLectura = () => {
    if (estadoLectura === 'validado') return;
    if (estadoLectura === 'pendiente') {
      motorSonoro.reproducirEfecto('alerta');
      setEstadoLectura('error');
      return;
    }
    motorSonoro.reproducirEfecto('confirmar');
    setEstadoLectura('validado');
    onValidarIdentidad();
  };

  return (
    <section aria-label="Registro biométrico obligatorio" className="w-full">
      <EscenarioVisual
        imagenId="imagen_entrada"
        tono={estadoLectura === 'error' ? 'alerta' : 'frio'}
        alineacionContenido="izquierda"
        puntosInteractivos={estadoLectura === 'validado' ? [] : PUNTO_HUELLA}
        onSeleccionarPunto={ejecutarLectura}
      >
        <div className="max-w-lg space-y-4 bg-[#07090B]/82 backdrop-blur-sm p-5 sm:p-7 border border-white/12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#F4F6F8] leading-tight">
            {TEXTO_REGISTRO_BIOMETRICO.titulo}
          </h2>

          <p className="text-sm text-[#DCE1E6] leading-relaxed">
            {TEXTO_REGISTRO_BIOMETRICO.indicacion}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {TEXTO_REGISTRO_BIOMETRICO.verificaciones.map((item) => (
              <li
                key={item.id}
                className="border border-white/10 bg-[#0D1116]/85 px-3 py-2 flex flex-col gap-0.5"
              >
                <span className="text-[11px] font-mono text-[#9BA4AE]">
                  {item.etiqueta}
                </span>
                <span className="text-xs font-mono text-[#F1F4F7]">
                  {estadoLectura === 'validado' ? `${item.valor} · OK` : item.valor}
                </span>
              </li>
            ))}
          </ul>

          {estadoLectura === 'error' && (
            <div
              role="status"
              className="border border-[#E07A3B]/60 bg-[#23140A]/85 p-3.5 flex items-start gap-3"
            >
              <AlertTriangle className="h-4 w-4 text-[#E07A3B] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm text-[#F4E6DA] leading-relaxed">
                {TEXTO_REGISTRO_BIOMETRICO.errorLectura}
              </p>
            </div>
          )}

          {estadoLectura === 'validado' && (
            <div
              role="status"
              className="border border-[#8FB0CC]/45 bg-[#0C1720]/85 p-3.5 flex items-start gap-3"
            >
              <CheckCircle2 className="h-4 w-4 text-[#8FB0CC] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs sm:text-sm font-mono text-[#E3EDF5] leading-relaxed">
                {TEXTO_REGISTRO_BIOMETRICO.exito}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {estadoLectura === 'pendiente' && (
              <button
                type="button"
                onClick={ejecutarLectura}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold tracking-wider bg-[#C85A17] text-[#F8FAFC] hover:bg-[#D96823] border border-[#E07A3B]/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
              >
                <Fingerprint className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{TEXTO_REGISTRO_BIOMETRICO.botonEscanear}</span>
              </button>
            )}

            {estadoLectura === 'error' && (
              <button
                type="button"
                onClick={ejecutarLectura}
                className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold tracking-wider bg-[#C85A17] text-[#F8FAFC] hover:bg-[#D96823] border border-[#E07A3B]/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
              >
                <Fingerprint className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{TEXTO_REGISTRO_BIOMETRICO.botonReintentar}</span>
              </button>
            )}

            {estadoLectura === 'validado' && (
              <BotonAccion
                etiqueta={TEXTO_REGISTRO_BIOMETRICO.botonContinuar}
                sonido="navegacion"
                onClick={onContinuar}
              />
            )}

            <BotonVolver etiqueta="VOLVER" onClick={onVolver} />
          </div>
        </div>
      </EscenarioVisual>
    </section>
  );
}
