import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motorSonoro, TipoEfectoSonoro } from '../audio/motorSonoro';

interface BotonAccionProps {
  etiqueta: string;
  onClick: () => void;
  variante?: 'primario' | 'secundario';
  conFlecha?: boolean;
  sonido?: TipoEfectoSonoro;
  claseExtra?: string;
}

export function BotonAccion({
  etiqueta,
  onClick,
  variante = 'primario',
  conFlecha = true,
  sonido = 'navegacion',
  claseExtra = '',
}: BotonAccionProps) {
  const estilosBase =
    'inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-3 text-sm font-semibold tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17] active:scale-[0.99]';

  const estilosVariante =
    variante === 'primario'
      ? 'bg-[#C85A17] text-[#F8FAFC] hover:bg-[#D96823] border border-[#E07A3B]/40'
      : 'bg-[#14191F]/90 text-[#DCE1E6] hover:bg-[#1B222A] hover:text-white border border-white/20';

  const manejarClic = () => {
    motorSonoro.reproducirEfecto(sonido);
    onClick();
  };

  return (
    <button
      type="button"
      onClick={manejarClic}
      className={`${estilosBase} ${estilosVariante} ${claseExtra}`}
    >
      <span>{etiqueta}</span>
      {conFlecha && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </button>
  );
}

interface BotonVolverProps {
  etiqueta?: string;
  onClick: () => void;
  sonido?: TipoEfectoSonoro;
}

export function BotonVolver({
  etiqueta = 'VOLVER',
  onClick,
  sonido = 'clic',
}: BotonVolverProps) {
  const manejarClic = () => {
    motorSonoro.reproducirEfecto(sonido);
    onClick();
  };

  return (
    <button
      type="button"
      onClick={manejarClic}
      className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 text-xs font-medium tracking-wider text-[#9BA4AE] hover:text-[#E8ECEF] border border-white/10 hover:border-white/25 bg-[#0D1116]/80 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A17]"
    >
      <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{etiqueta}</span>
    </button>
  );
}
