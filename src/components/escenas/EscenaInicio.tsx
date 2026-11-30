import { TEXTO_INICIO } from '../../data/narrativa';
import { BotonAccion } from '../BotonesNavegacion';
import { EscenarioVisual } from '../EscenarioVisual';

interface EscenaInicioProps {
  onComenzar: () => void;
}

export function EscenaInicio({ onComenzar }: EscenaInicioProps) {
  return (
    <section aria-label="Inicio de Vidas Prestadas" className="w-full">
      <EscenarioVisual
        imagenId="imagen_entrada"
        tono="neutro"
        alineacionContenido="izquierda"
      >
        <div className="max-w-2xl space-y-5">
          <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-[#E07A3B] uppercase">
            {TEXTO_INICIO.contexto}
          </p>

          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#F4F6F8] leading-[0.95] text-balance drop-shadow-md">
            {TEXTO_INICIO.titulo}
          </h1>

          <p className="text-lg sm:text-2xl font-medium text-[#E3E7EB] tracking-wide drop-shadow">
            {TEXTO_INICIO.subtitulo}
          </p>

          <p className="max-w-lg text-sm sm:text-base text-[#CBD2D9] leading-relaxed drop-shadow">
            {TEXTO_INICIO.introduccionBreve}
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-4">
            <BotonAccion
              etiqueta={TEXTO_INICIO.botonPrincipal}
              sonido="decision"
              onClick={onComenzar}
            />
          </div>
        </div>
      </EscenarioVisual>
    </section>
  );
}
