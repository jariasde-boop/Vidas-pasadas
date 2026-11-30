import { Check } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ESPACIOS_IMAGEN } from '../data/imagenes';
import { ClaveImagen, PuntoInteractivo } from '../types/narrativa';
import { AmbientacionEscenario } from './AmbientacionEscenario';

interface EscenarioVisualProps {
  imagenId: ClaveImagen;
  /** Variante sutil de tono ambiental */
  tono?: 'neutro' | 'frio' | 'alerta' | 'tension' | 'silencio';
  /** Posición del contenido narrativo superpuesto */
  alineacionContenido?: 'izquierda' | 'derecha' | 'centro';
  /** Puntos interactivos espaciales sobre elementos de la escena */
  puntosInteractivos?: PuntoInteractivo[];
  puntosVisitados?: string[];
  onSeleccionarPunto?: (punto: PuntoInteractivo) => void;
  /** Contenido narrativo y controles superpuestos */
  children?: React.ReactNode;
}

const TONOS_AMBIENTALES: Record<NonNullable<EscenarioVisualProps['tono']>, string> = {
  neutro: 'from-[#07090B]/92 via-[#090B0E]/40 to-[#07090B]/25',
  frio: 'from-[#07090B]/92 via-[#0A1016]/38 to-[#07090B]/25',
  alerta: 'from-[#07090B]/90 via-[#120D09]/35 to-[#07090B]/25',
  tension: 'from-[#07090B]/92 via-[#101012]/42 to-[#07090B]/30',
  silencio: 'from-[#06080A]/94 via-[#0B0E12]/50 to-[#07090B]/35',
};

export function EscenarioVisual({
  imagenId,
  tono = 'neutro',
  alineacionContenido = 'izquierda',
  puntosInteractivos,
  puntosVisitados = [],
  onSeleccionarPunto,
  children,
}: EscenarioVisualProps) {
  const espacio = ESPACIOS_IMAGEN[imagenId];
  const [errorCarga, setErrorCarga] = useState(false);
  const [desplazamiento, setDesplazamiento] = useState({ x: 0, y: 0 });
  const [movimientoReducido, setMovimientoReducido] = useState(false);
  const mostrarImagenReal = Boolean(espacio.url) && !errorCarga;

  useEffect(() => {
    setErrorCarga(false);
  }, [espacio.url]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const consulta = window.matchMedia('(prefers-reduced-motion: reduce)');
    setMovimientoReducido(consulta.matches);
    const manejarCambio = (e: MediaQueryListEvent) => setMovimientoReducido(e.matches);
    consulta.addEventListener('change', manejarCambio);
    return () => consulta.removeEventListener('change', manejarCambio);
  }, []);

  const manejarMovimientoPuntero = (e: React.MouseEvent<HTMLDivElement>) => {
    if (movimientoReducido) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setDesplazamiento({
      x: Math.round(relX * -10 * 10) / 10,
      y: Math.round(relY * -7 * 10) / 10,
    });
  };

  const claseAlineacion =
    alineacionContenido === 'derecha'
      ? 'items-end text-left'
      : alineacionContenido === 'centro'
        ? 'items-center text-left'
        : 'items-start text-left';

  return (
    <div
      onMouseMove={manejarMovimientoPuntero}
      onMouseLeave={() => setDesplazamiento({ x: 0, y: 0 })}
      className="relative w-full min-h-[100dvh] flex flex-col justify-end overflow-hidden bg-[#06080A]"
    >
      {/* Capa de fondo 16:9 a pantalla completa (object-cover sin deformaciones) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,calc(100dvh*16/9))] h-[max(100dvh,calc(100vw*9/16))]"
      >
        {mostrarImagenReal && espacio.url ? (
          <img
            src={espacio.url}
            alt={espacio.textoAlternativo}
            onError={() => setErrorCarga(true)}
            style={{
              transform: `translate3d(${desplazamiento.x * 0.35}px, ${desplazamiento.y * 0.35}px, 0) scale(1.02)`,
            }}
            className="h-full w-full object-cover object-center transition-transform duration-200 ease-out"
          />
        ) : (
          <AmbientacionEscenario imagenId={imagenId} desplazamiento={desplazamiento} />
        )}
      </div>

      {/* Velo oscuro sutil para garantizar legibilidad de textos superpuestos */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${TONOS_AMBIENTALES[tono]}`}
      />
      {alineacionContenido === 'izquierda' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090B]/78 via-[#07090B]/25 to-transparent"
        />
      )}
      {alineacionContenido === 'derecha' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#07090B]/82 via-[#07090B]/28 to-transparent"
        />
      )}

      {/* Zonas interactivas discretas alineadas exactamente sobre el escenario 16:9 */}
      {puntosInteractivos && puntosInteractivos.length > 0 && (
        <div className="hidden lg:block pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[max(100%,calc(100dvh*16/9))] h-[max(100dvh,calc(100vw*9/16))] z-20">
          {puntosInteractivos.map((punto) => {
            const visitado = puntosVisitados.includes(punto.id);
            const esInvisible = punto.estiloZona === 'invisible';

            if (esInvisible) {
              return (
                <button
                  key={punto.id}
                  type="button"
                  onClick={() => onSeleccionarPunto?.(punto)}
                  aria-label={punto.titulo}
                  style={{
                    top: punto.posicion.top,
                    left: punto.posicion.left,
                    width: punto.dimensionInvisible?.width ?? '14%',
                    height: punto.dimensionInvisible?.height ?? '6%',
                  }}
                  className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 border border-white/15 hover:border-[#E07A3B]/85 bg-transparent hover:bg-[#E07A3B]/10 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
                >
                  <span className="sr-only">{punto.titulo}</span>
                </button>
              );
            }

            return (
              <button
                key={punto.id}
                type="button"
                onClick={() => onSeleccionarPunto?.(punto)}
                aria-label={`Examinar ${punto.titulo}`}
                style={{ top: punto.posicion.top, left: punto.posicion.left }}
                className="group pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 p-2 cursor-pointer focus-visible:outline-none"
              >
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-150 ${
                    visitado
                      ? 'border-[#8FB0CC]/55 bg-[#090B0D]/40 text-[#8FB0CC] group-hover:border-white/80'
                      : 'border-white/50 bg-[#090B0D]/45 text-[#F4F6F8] group-hover:border-[#E07A3B] group-hover:scale-110 group-focus-visible:border-[#E07A3B]'
                  }`}
                >
                  {visitado ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E07A3B]" />
                  )}
                </span>
                <span className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-150 bg-[#090B0D]/88 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-mono tracking-wide text-[#F1F4F7] whitespace-nowrap">
                  {punto.titulo}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Contenido narrativo, controles e interacciones móviles superpuestas */}
      <div
        className={`relative z-30 w-full px-5 sm:px-10 lg:px-14 pt-20 pb-7 sm:pb-10 flex flex-col ${claseAlineacion}`}
      >
        {children}

        {/* Acceso discreto para pantallas pequeñas/táctiles cuando hay elementos interactivos */}
        {puntosInteractivos && puntosInteractivos.length > 0 && (
          <div className="lg:hidden mt-4 flex flex-wrap gap-2">
            {puntosInteractivos.map((punto) => {
              const visitado = puntosVisitados.includes(punto.id);
              return (
                <button
                  key={punto.id}
                  type="button"
                  onClick={() => onSeleccionarPunto?.(punto)}
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 text-xs font-mono border backdrop-blur-sm transition-colors cursor-pointer ${
                    visitado
                      ? 'bg-[#090B0D]/70 border-white/20 text-[#9BA4AE]'
                      : 'bg-[#090B0D]/80 border-[#C85A17]/60 text-[#F1F4F7]'
                  }`}
                >
                  {visitado && <Check className="h-3 w-3 text-[#8FB0CC]" aria-hidden="true" />}
                  <span>{punto.titulo}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
