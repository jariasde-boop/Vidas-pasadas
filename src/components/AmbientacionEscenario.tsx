import { ClaveImagen } from '../types/narrativa';

interface AmbientacionEscenarioProps {
  imagenId: ClaveImagen;
  desplazamiento: { x: number; y: number };
}

/**
 * Escenografía arquitectónica y lumínica en capas para cada espacio 16:9
 * cuando no se ha cargado todavía una fotografía o ilustración propia.
 */
export function AmbientacionEscenario({
  imagenId,
  desplazamiento,
}: AmbientacionEscenarioProps) {
  const estiloParalajeFondo = {
    transform: `translate3d(${desplazamiento.x * 0.4}px, ${desplazamiento.y * 0.4}px, 0) scale(1.03)`,
  };
  const estiloParalajeMedio = {
    transform: `translate3d(${desplazamiento.x * 0.85}px, ${desplazamiento.y * 0.85}px, 0)`,
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden bg-[#0A0D10] pointer-events-none select-none"
    >
      {/* Textura base de concreto expuesto */}
      <div className="superficie-concreto absolute inset-0" />

      {/* Composición espacial específica por escenario */}
      {imagenId === 'imagen_entrada' && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeFondo}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          <defs>
            <linearGradient id="niebla-inicio" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B2833" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#0E1318" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#07090B" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <rect width="1600" height="900" fill="url(#niebla-inicio)" />
          <g fill="#0D1116" stroke="#25313D" strokeWidth="1.5">
            <rect x="920" y="120" width="210" height="610" />
            <rect x="1160" y="210" width="160" height="520" />
            <rect x="740" y="290" width="150" height="440" />
            <rect x="1350" y="160" width="190" height="570" />
            <polygon points="80,730 420,420 560,420 560,730" />
          </g>
          <line x1="0" y1="295" x2="1600" y2="265" stroke="#2B3642" strokeWidth="2" />
          <line x1="0" y1="305" x2="1600" y2="275" stroke="#19212A" strokeWidth="1" />
          <rect x="1015" y="138" width="18" height="4" fill="#C85A17" opacity="0.85" />
          <rect x="1430" y="176" width="16" height="4" fill="#C85A17" opacity="0.7" />
          <line x1="0" y1="730" x2="1600" y2="730" stroke="#313E4B" strokeWidth="1.5" />
          <rect x="980" y="732" width="90" height="168" fill="#18222C" opacity="0.22" />
        </svg>
      )}

      {imagenId === 'imagen_axonflex_v3' && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeMedio}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          <rect width="1600" height="900" fill="#0B0F13" />
          <line x1="0" y1="620" x2="1600" y2="620" stroke="#2D3844" strokeWidth="2" />
          <rect x="0" y="620" width="1600" height="280" fill="#10151B" />
          <polygon points="560,0 1040,0 1180,620 420,620" fill="#B6CBE0" opacity="0.06" />
          <g transform="translate(800, 410)">
            <path
              d="M -210,-40 C -180,-125 180,-125 210,-40 L 185,75 C 120,105 -120,105 -185,75 Z"
              fill="#141A21"
              stroke="#465361"
              strokeWidth="2.5"
            />
            <rect x="-110" y="-36" width="220" height="58" rx="4" fill="#0D1116" stroke="#2E3A46" />
            <path d="M -185,15 C -290,25 -340,95 -410,145" stroke="#3B4754" strokeWidth="4" fill="none" />
            <path d="M 185,15 C 290,25 340,95 410,145" stroke="#3B4754" strokeWidth="4" fill="none" />
            <circle cx="-415" cy="148" r="18" fill="#151C24" stroke="#4D5B6B" strokeWidth="2" />
            <circle cx="415" cy="148" r="18" fill="#151C24" stroke="#4D5B6B" strokeWidth="2" />
            <rect x="-32" y="-10" width="64" height="5" fill="#C85A17" opacity="0.85" />
          </g>
        </svg>
      )}

      {(imagenId === 'imagen_notificacion_v4' || imagenId === 'imagen_ruta_rechazo') && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeMedio}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          <g fill="#0E1217" stroke="#222C36" strokeWidth="1.5">
            <rect x="60" y="80" width="220" height="740" />
            <rect x="295" y="80" width="220" height="740" />
            <rect x="1085" y="80" width="220" height="740" />
            <rect x="1320" y="80" width="220" height="740" />
          </g>
          <rect x="575" y="180" width="450" height="330" fill="#12171E" stroke="#44505E" strokeWidth="3" />
          <rect x="605" y="210" width="390" height="240" fill="#17120E" stroke="#C85A17" strokeOpacity="0.55" strokeWidth="1.5" />
          <rect x="625" y="232" width="350" height="10" fill="#C85A17" opacity="0.7" />
          <ellipse cx="800" cy="480" rx="460" ry="220" fill="#C85A17" opacity="0.065" />
        </svg>
      )}

      {(imagenId === 'imagen_pabellon_carga' || imagenId === 'imagen_ruta_aceptacion') && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeFondo}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          <g stroke="#253342" strokeWidth="2" fill="none">
            <rect x="180" y="90" width="1240" height="720" opacity="0.45" />
            <rect x="340" y="180" width="920" height="540" opacity="0.55" />
            <rect x="500" y="270" width="600" height="360" opacity="0.7" />
            <line x1="0" y1="0" x2="500" y2="270" />
            <line x1="1600" y1="0" x2="1100" y2="270" />
            <line x1="0" y1="900" x2="500" y2="630" />
            <line x1="1600" y1="900" x2="1100" y2="630" />
          </g>
          <rect x="560" y="110" width="480" height="8" fill="#B5CCE0" opacity="0.38" />
          <rect x="620" y="200" width="360" height="5" fill="#B5CCE0" opacity="0.3" />
          <radialGradient id="tunel-v4" cx="50%" cy="50%" r="55%">
            <stop offset="35%" stopColor="#14202B" stopOpacity="0" />
            <stop offset="100%" stopColor="#050709" stopOpacity="0.88" />
          </radialGradient>
          <rect width="1600" height="900" fill="url(#tunel-v4)" />
        </svg>
      )}

      {imagenId === 'imagen_hogar_rechazo' && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeMedio}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          <rect width="1600" height="900" fill="#0B0D10" />
          <rect x="690" y="110" width="730" height="470" fill="#101820" stroke="#2D353D" strokeWidth="6" />
          <line x1="1055" y1="110" x2="1055" y2="580" stroke="#2D353D" strokeWidth="6" />
          <line x1="690" y1="345" x2="1420" y2="345" stroke="#2D353D" strokeWidth="5" />
          <rect x="830" y="250" width="120" height="330" fill="#090D12" />
          <rect x="1120" y="290" width="160" height="290" fill="#090D12" />
          <circle cx="890" cy="270" r="3" fill="#C85A17" opacity="0.7" />
          <polygon points="180,690 1420,690 1560,900 40,900" fill="#151311" stroke="#36302B" strokeWidth="2" />
          <ellipse cx="470" cy="685" rx="280" ry="70" fill="#C85A17" opacity="0.06" />
        </svg>
      )}

      {(imagenId === 'imagen_patio_negociacion' || imagenId === 'imagen_corredor_companeros') && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeMedio}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          <rect width="1600" height="900" fill="#0A0D11" />
          <rect x="0" y="195" width="1600" height="36" fill="#151C24" stroke="#323E4B" strokeWidth="2" />
          <line x1="0" y1="150" x2="1600" y2="150" stroke="#2C3743" strokeWidth="2" />
          <polygon points="720,195 880,195 1240,860 360,860" fill="#C7D6E4" opacity="0.055" />
          <g fill="#12171D" stroke="#2A343F" strokeWidth="1.5">
            <rect x="280" y="470" width="64" height="260" rx="14" />
            <circle cx="312" cy="442" r="22" />
            <rect x="410" y="455" width="68" height="275" rx="14" />
            <circle cx="444" cy="427" r="23" />
            <rect x="960" y="465" width="66" height="265" rx="14" />
            <circle cx="993" cy="437" r="22" />
            <rect x="1080" y="478" width="62" height="252" rx="14" />
            <circle cx="1111" cy="452" r="21" />
          </g>
          <line x1="0" y1="730" x2="1600" y2="730" stroke="#2B3540" strokeWidth="2" />
        </svg>
      )}

      {imagenId === 'reflexion_final' && (
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          style={estiloParalajeFondo}
          className="absolute inset-0 h-full w-full transition-transform duration-200 ease-out"
        >
          {/* Gran portón abierto de salida industrial frente a cielo nublado */}
          <rect width="1600" height="900" fill="#080A0D" />
          <rect x="420" y="130" width="760" height="580" fill="#131B23" stroke="#2C3743" strokeWidth="3" />
          <rect x="0" y="710" width="1600" height="190" fill="#0A0D10" />
          <line x1="0" y1="710" x2="1600" y2="710" stroke="#2B3642" strokeWidth="2" />
          {/* Luz exterior tenue */}
          <linearGradient id="horizonte-salida" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1D2B38" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#090B0E" stopOpacity="0.9" />
          </linearGradient>
          <rect x="422" y="132" width="756" height="576" fill="url(#horizonte-salida)" />
          <rect x="760" y="142" width="80" height="4" fill="#E6ECF2" opacity="0.55" />
        </svg>
      )}

      {/* Grano analógico sutil para profundidad cinematográfica */}
      <div className="grano-cinematografico absolute inset-0 opacity-[0.04]" />
    </div>
  );
}
