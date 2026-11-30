import {
  ClaveVariable,
  ContenidoRuta,
  EscenaId,
  OpcionDecision,
  PuntoInteractivo,
  VariablesNarrativas,
} from '../types/narrativa';

export const VARIABLES_INICIALES: VariablesNarrativas = {
  estabilidadEconomica: 65,
  autonomiaCorporal: 60,
  saludFisica: 58,
  organizacionColectiva: 25,
};

export const ETIQUETAS_VARIABLES: Record<
  ClaveVariable,
  { nombre: string; descripcion: string }
> = {
  estabilidadEconomica: {
    nombre: 'Estabilidad económica',
    descripcion: 'Capacidad de sostener arriendo, alimentación y gastos del hogar.',
  },
  autonomiaCorporal: {
    nombre: 'Autonomía corporal',
    descripcion: 'Control propio sobre tu cuerpo y tus límites frente a la empresa.',
  },
  saludFisica: {
    nombre: 'Salud física',
    descripcion: 'Integridad real de músculos, articulaciones y señales de alerta.',
  },
  organizacionColectiva: {
    nombre: 'Organización colectiva',
    descripcion: 'Vínculo, respaldo y capacidad de acción conjunta con otros operarios.',
  },
};

export const METADATOS_ESCENAS: Record<EscenaId, { ubicacion: string }> = {
  inicio: { ubicacion: 'Colombia · 2038' },
  llegada: { ubicacion: '06:00 a. m. · Acceso principal TransAndina' },
  registro_biometrico: { ubicacion: 'Lector biométrico · Control de turno' },
  revision_v3: { ubicacion: 'AxonFlex V3 · Unidad vinculada' },
  notificacion: { ubicacion: 'Directiva corporativa · AxonFlex V4' },
  decision: { ubicacion: 'Decisión obligatoria · Cambio de turno' },
  ruta_aceptar: { ubicacion: 'AxonFlex V4 activo' },
  ruta_rechazar: { ubicacion: 'Rechazo registrado' },
  ruta_negociar: { ubicacion: 'Vestidores · Respuesta colectiva' },
  reflexion: { ubicacion: 'Fin de la jornada' },
};

export const TEXTO_INICIO = {
  titulo: 'VIDAS PRESTADAS',
  subtitulo: '«Tu cuerpo. Tu trabajo. Tu decisión»',
  contexto: 'Colombia, 2038',
  introduccionBreve:
    'Plataforma operativa de TransAndina. Turno de diez horas. Tu salario sostiene a tres personas en tu hogar.',
  botonPrincipal: 'COMENZAR',
};

export const TEXTO_LLEGADA = {
  titulo: 'LLEGADA A TRANSANDINA',
  relato:
    'Son las 06:00 a. m. Tienes asignado un turno de diez horas en la plataforma operativa de TransAndina. Antes de ingresar, debes validar tu identidad y registrar tu dispositivo.',
  datosLaborales: [
    { etiqueta: 'Antigüedad', valor: '7 años' },
    { etiqueta: 'Turno asignado', valor: '10 horas' },
    { etiqueta: 'Personas a cargo', valor: '3 dependientes' },
    { etiqueta: 'Ahorro disponible', valor: 'Limitado' },
  ],
  boton: 'VALIDAR IDENTIDAD',
};

export const PUNTOS_LLEGADA: PuntoInteractivo[] = [
  {
    id: 'acceso_lector_entrada',
    numero: '01',
    titulo: 'Lector biométrico',
    categoria: 'Control de ingreso',
    subtitulo: 'Validación obligatoria de turno',
    datoContextual: 'Turno 06:00 a. m.',
    contenidoNarrativo: [],
    posicion: { top: '55%', left: '78.5%' },
    estiloZona: 'discreto',
  },
];

export const TEXTO_REGISTRO_BIOMETRICO = {
  titulo: 'REGISTRO BIOMÉTRICO',
  indicacion:
    'Interactúa con el lector de huella para verificar tus credenciales y vincular tu unidad AxonFlex antes del ingreso.',
  verificaciones: [
    { id: 'identidad', etiqueta: 'Identidad del trabajador', valor: 'Operario · 7 años' },
    { id: 'horario', etiqueta: 'Horario asignado', valor: '06:00 a. m. · 10 h' },
    { id: 'unidad', etiqueta: 'Unidad AxonFlex vinculada', valor: 'Serie V3' },
    { id: 'sincronizacion', etiqueta: 'Estado de sincronización', valor: 'Pendiente' },
  ],
  errorLectura:
    'Lectura biométrica incompleta por humedad en el electrodo. Ajusta la posición del dedo y repite la validación.',
  exito:
    'Identidad confirmada. Turno registrado. Unidad AxonFlex V3 reconocida. Sincronización pendiente.',
  botonEscanear: 'ESCANEAR HUELLA',
  botonReintentar: 'REPETIR VALIDACIÓN',
  botonContinuar: 'CONTINUAR',
};

export const TEXTO_REVISION_V3 = {
  titulo: 'REVISIÓN DEL AXONFLEX V3',
  introduccion:
    'Consulta las especificaciones, beneficios operativos, umbral de dolor e historial de alertas de tu unidad actual.',
  secciones: [
    {
      id: 'arquitectura',
      titulo: 'ARQUITECTURA Y SENSORES',
      parrafos: [
        'Sistema de electrodos periféricos que modula señales neuromusculares asociadas a la fatiga.',
        'No repara tejidos ni incrementa la fuerza real: únicamente atenúa la percepción del agotamiento.',
      ],
    },
    {
      id: 'beneficios',
      titulo: 'BENEFICIOS EN LA JORNADA',
      parrafos: [
        'Mantiene la continuidad del ritmo operativo durante turnos de diez horas con reducción media del 42 % en fatiga percibida.',
        'Las cuotas mínimas y bonificaciones semanales de TransAndina se calculan sobre rendimientos sostenidos con el dispositivo.',
      ],
    },
    {
      id: 'umbral',
      titulo: 'UMBRAL DE DOLOR V3',
      parrafos: [
        'La versión V3 conserva señales agudas de advertencia ante sobrecarga crítica.',
        'Cuando existe riesgo de lesión inmediata, el umbral permite percibir dolor y detener la carga.',
      ],
    },
    {
      id: 'alertas',
      titulo: 'ALERTAS RECIENTES',
      parrafos: [
        'Historial de las últimas tres semanas:',
        '• Dos episodios de sobrecarga lumbar.',
        '• Un principio de tendinitis en el hombro derecho.',
        'Las alertas permitieron frenar esfuerzos puntuales antes de causar una lesión incapacitante.',
      ],
    },
  ],
  boton: 'CONTINUAR',
};

export const PUNTOS_REVISION_V3: PuntoInteractivo[] = [
  {
    id: 'holo_detalles_v3',
    numero: '01',
    titulo: 'Detalles',
    categoria: 'AxonFlex V3',
    subtitulo: 'Arquitectura y sensores',
    datoContextual: 'Módulo de electrodos periféricos',
    contenidoNarrativo: [],
    posicion: { top: '57.5%', left: '42.3%' },
    estiloZona: 'invisible',
    dimensionInvisible: { width: '9%', height: '7%' },
  },
  {
    id: 'holo_historial_v3',
    numero: '02',
    titulo: 'Historial',
    categoria: 'AxonFlex V3',
    subtitulo: 'Alertas recientes',
    datoContextual: '3 episodios en 3 semanas',
    contenidoNarrativo: [],
    posicion: { top: '57.5%', left: '52.3%' },
    estiloZona: 'invisible',
    dimensionInvisible: { width: '9%', height: '7%' },
  },
  {
    id: 'holo_informacion_v3',
    numero: '03',
    titulo: 'Información',
    categoria: 'AxonFlex V3',
    subtitulo: 'Beneficios y umbral V3',
    datoContextual: 'Reducción de fatiga: 42 %',
    contenidoNarrativo: [],
    posicion: { top: '57.5%', left: '62.3%' },
    estiloZona: 'invisible',
    dimensionInvisible: { width: '9%', height: '7%' },
  },
];

export const TEXTO_NOTIFICACION = {
  titulo: 'NOTIFICACIÓN CORPORATIVA · AXONFLEX V4',
  resumen:
    'TransAndina exige la actualización obligatoria a AxonFlex V4 a partir del próximo cambio de turno.',
  condiciones: [
    'Actualización obligatoria para toda la plataforma operativa.',
    'Mayor reducción de la percepción del dolor y menor percepción de fatiga.',
    'Conservación del 100 % del salario y bonificaciones para quienes acepten.',
    'Reducción salarial del 70 % y fin de soporte técnico V3 para quienes rechacen.',
  ],
  detallesV4: [
    'La V4 bloquea señales profundas de advertencia corporal, permitiendo continuar la carga incluso durante lesiones activas.',
    'TransAndina no ha publicado estudios independientes sobre efectos fisiológicos a largo plazo.',
    'Tu salario sostiene a tres personas en casa y no cuentas con ahorros para cubrir una reducción del 70 %.',
  ],
  botonDetalles: 'VER DETALLES',
  botonDecidir: 'TOMAR UNA DECISIÓN',
};

export const PUNTOS_NOTIFICACION: PuntoInteractivo[] = [
  {
    id: 'ver_detalles_pantalla',
    numero: '01',
    titulo: 'Ver detalles',
    categoria: 'Notificación corporativa',
    subtitulo: 'Condiciones técnicas y económicas V4',
    datoContextual: 'Actualización obligatoria',
    contenidoNarrativo: [],
    posicion: { top: '66.3%', left: '56.2%' },
    estiloZona: 'invisible',
    dimensionInvisible: { width: '14.5%', height: '5.5%' },
  },
];

export const TEXTO_DECISION = {
  titulo: '¿QUÉ HARÁS FRENTE A LA ACTUALIZACIÓN?',
  contexto:
    'El sistema exige una respuesta antes de iniciar el próximo bloque operativo.',
  opciones: [
    {
      id: 'aceptar',
      codigo: 'OPCIÓN A',
      etiquetaBoton: 'ACEPTAR LA ACTUALIZACIÓN',
      titulo: 'Aceptar AxonFlex V4',
      resumen:
        'Conservas el 100 % de tu salario y bonificaciones con supresión ampliada de dolor y fatiga.',
      implicacionPrincipal: 'Salario intacto · Riesgo de daño físico oculto',
      impactoBase: {
        estabilidadEconomica: 20,
        autonomiaCorporal: -35,
        saludFisica: -22,
        organizacionColectiva: -12,
      },
      rutaDestino: 'ruta_aceptar',
    },
    {
      id: 'rechazar',
      codigo: 'OPCIÓN B',
      etiquetaBoton: 'RECHAZAR LA ACTUALIZACIÓN',
      titulo: 'Rechazar AxonFlex V4',
      resumen:
        'Conservas tu unidad V3 y tu percepción corporal, pero pierdes soporte técnico y sufres una reducción del 70 % en tu salario.',
      implicacionPrincipal: 'Autonomía corporal · Recorte salarial del 70 %',
      impactoBase: {
        estabilidadEconomica: -42,
        autonomiaCorporal: 28,
        saludFisica: 16,
        organizacionColectiva: 4,
      },
      rutaDestino: 'ruta_rechazar',
    },
    {
      id: 'negociar',
      codigo: 'OPCIÓN C',
      etiquetaBoton: 'BUSCAR UNA NEGOCIACIÓN COLECTIVA',
      titulo: 'Negociación colectiva',
      resumen:
        'Reúnes testimonios de otros trabajadores en vestidores para presentar una petición conjunta de transparencia y protección salarial.',
      implicacionPrincipal: 'Acción colectiva · Resultado incierto',
      impactoBase: {
        estabilidadEconomica: -12,
        autonomiaCorporal: 16,
        saludFisica: 4,
        organizacionColectiva: 45,
      },
      rutaDestino: 'ruta_negociar',
    },
  ] satisfies OpcionDecision[],
};

export const CONTENIDO_RUTAS: Record<'aceptar' | 'rechazar' | 'negociar', ContenidoRuta> = {
  aceptar: {
    id: 'aceptar',
    ubicacionConfirmacion: 'Registro biométrico · AxonFlex V4 activo',
    ubicacionPosterior: 'Pabellón de carga · 14:35 p. m.',
    titularConfirmacion: 'Actualización confirmada. Salario y bonificaciones conservados al 100 %.',
    relatoConfirmacion: [
      'El sistema registra la instalación de AxonFlex V4. Tu tarifa salarial y tus bonificaciones quedan garantizadas.',
      'La percepción del dolor y de la fatiga queda bloqueada durante la jornada.',
    ],
    titularPosterior: 'Rendimiento de +18 % sin fatiga percibida, con deterioro físico oculto.',
    relatoPosterior: [
      'A las 14:35 p. m., la productividad supera el promedio del turno, pero las señales de daño real dejan de llegar a tu conciencia.',
      'Consulta los indicadores registrados en el puesto.',
    ],
    puntosExploracionPosterior: [
      {
        id: 'mano_temblorosa',
        numero: '01',
        titulo: 'Pérdida de fuerza en mano izquierda',
        categoria: 'Registro corporal',
        subtitulo: 'Temblor involuntario sin fatiga percibida',
        datoContextual: 'Fuerza de agarre reducida · Alerta muscular ausente',
        contenidoNarrativo: [
          'La musculatura del antebrazo presenta espasmos por agotamiento extremo, pero el bloqueo neuronal V4 impide registrar cansancio.',
        ],
        posicion: { top: '52%', left: '22%' },
      },
      {
        id: 'electrodo_lumbar',
        numero: '02',
        titulo: 'Sobrecarga bajo electrodo lumbar',
        categoria: 'Inspección física',
        subtitulo: 'Inflamación y hematoma sin dolor',
        datoContextual: 'Tejido inflamado · Señal suprimida',
        contenidoNarrativo: [
          'La zona lumbar acumula inflamación y hematoma tras horas de carga continua sin emitir punzadas de advertencia.',
        ],
        posicion: { top: '44%', left: '48%' },
      },
      {
        id: 'registro_oculto',
        numero: '03',
        titulo: 'Historial telemétrico restringido',
        categoria: 'Datos de terminal',
        subtitulo: 'Alertas silenciadas por el algoritmo',
        datoContextual: '3 microdesgarros potenciales · Clasificación: no disruptiva',
        contenidoNarrativo: [
          'El sistema registra sobrecarga tendinosa y frecuencia cardíaca elevada, pero las clasifica como «no disruptivas» para no interrumpir la cuota.',
        ],
        posicion: { top: '30%', left: '72%' },
        microDecision: {
          pregunta: 'Falta una hora para el cierre del turno y llega una carga desbalanceada.',
          opciones: [
            {
              id: 'bajar_ritmo',
              etiqueta: 'Reducir el ritmo y solicitar relevo aunque baje tu cuota',
              resultado:
                'Tu hoja de turno recibe una observación por rendimiento, pero evitas agravar la lesión lumbar.',
              impacto: { saludFisica: 8, estabilidadEconomica: -6 },
            },
            {
              id: 'forzar_cierre',
              etiqueta: 'Completar la carga sin relevo aprovechando la ausencia de dolor',
              resultado:
                'Cumples el 100 % de la meta diaria mientras se produce un desgarro silencioso en el hombro.',
              impacto: { estabilidadEconomica: 6, saludFisica: -12 },
            },
          ],
        },
      },
    ],
    consecuencias: [
      {
        etiqueta: 'Salario conservado',
        detalle: 'Ingresos intactos al 100 % para sostener los gastos mensuales del hogar.',
      },
      {
        etiqueta: 'Anestesia operativa',
        detalle: 'Bloqueo de las señales que advierten fatiga extrema y riesgo de lesión.',
      },
      {
        etiqueta: 'Daño acumulativo',
        detalle: 'Riesgo de incapacidad física oculta por sobrecarga prolongada.',
      },
    ],
    tensionCentral:
      'Conservaste el salario familiar a cambio de anular la capacidad de sentir cuándo tu cuerpo se lesiona.',
    imagenConfirmacion: 'imagen_ruta_aceptacion',
    imagenPosterior: 'imagen_pabellon_carga',
    etiquetaBotonConfirmar: 'IR AL PABELLÓN DE CARGA',
    etiquetaBotonFinal: 'FINALIZAR TURNO',
  },
  rechazar: {
    id: 'rechazar',
    ubicacionConfirmacion: '06:58 a. m. · Rechazo registrado',
    ubicacionPosterior: 'Presupuesto del hogar · Balance mensual',
    titularConfirmacion: 'Conservas tu cuerpo intacto; tu ingreso cae un 70 %.',
    relatoConfirmacion: [
      'Tu unidad permanece en V3 sin mantenimiento ni soporte técnico.',
      'Quedas reasignado a tareas auxiliares con una reducción inmediata al 30 % del salario base.',
    ],
    titularPosterior: 'La autonomía corporal enfrenta un déficit mensual del 58 % en el hogar.',
    relatoPosterior: [
      'La notificación de nómina confirma la pérdida de primas de riesgo y productividad. Tu salud se preserva, pero los ingresos ya no cubren arriendo ni medicamentos.',
    ],
    puntosExploracionPosterior: [
      {
        id: 'comunicado_sancion',
        numero: '01',
        titulo: 'Resolución salarial de TransAndina',
        categoria: 'Nómina oficial',
        subtitulo: 'Recorte del 70 % por rechazo de estándar V4',
        datoContextual: 'Ingreso actual: 30 % · Sin bonificaciones',
        contenidoNarrativo: [
          'El comunicado indica que la tarifa anterior solo se restablece si aceptas la actualización a AxonFlex V4.',
        ],
        posicion: { top: '34%', left: '22%' },
      },
      {
        id: 'libreta_cuentas',
        numero: '02',
        titulo: 'Obligaciones del mes',
        categoria: 'Economía familiar',
        subtitulo: 'Arriendo, servicios y alimentación sin cobertura',
        datoContextual: 'Déficit mensual: -58 %',
        contenidoNarrativo: [
          'Con el 30 % del salario solo se cubre una fracción de la alimentación quincenal; el arriendo vence en seis días.',
        ],
        posicion: { top: '54%', left: '46%' },
      },
      {
        id: 'receta_y_familia',
        numero: '03',
        titulo: 'Medicamentos y dependientes',
        categoria: 'Impacto en el hogar',
        subtitulo: 'Tres personas dependen de este ingreso',
        datoContextual: 'Decisiones urgentes de sustento',
        contenidoNarrativo: [
          'El presupuesto familiar requiere recortes inmediatos o fuentes alternas de ingreso para cubrir medicinas y vivienda.',
        ],
        posicion: { top: '38%', left: '74%' },
        microDecision: {
          pregunta: '¿Cómo enfrentas el déficit salarial de este mes?',
          opciones: [
            {
              id: 'turno_informal',
              etiqueta: 'Tomar acarreos nocturnos informales sin seguridad social',
              resultado:
                'Cubres parte del arriendo con ingreso inmediato, pero duplicas tu carga física sin protección.',
              impacto: { estabilidadEconomica: 12, saludFisica: -12 },
            },
            {
              id: 'buscar_apoyo',
              etiqueta: 'Reorganizar gastos familiares y presentar reclamación laboral',
              resultado:
                'Preservas tu integridad física y abres una vía legal contra la sanción, aunque la estrechez económica persiste.',
              impacto: { saludFisica: 5, organizacionColectiva: 8, estabilidadEconomica: -4 },
            },
          ],
        },
      },
    ],
    consecuencias: [
      {
        etiqueta: 'Autonomía preservada',
        detalle: 'Conservas la percepción real de fatiga, límites y señales de dolor.',
      },
      {
        etiqueta: 'Recorte del 70 %',
        detalle: 'Tu ingreso cae al 30 % del salario base por sanción corporativa.',
      },
      {
        etiqueta: 'Riesgo económico familiar',
        detalle: 'El pago de arriendo, alimentación y medicamentos queda comprometido.',
      },
    ],
    tensionCentral:
      'Protegiste tu integridad física, pero el sistema convierte esa decisión en vulnerabilidad económica inmediata.',
    imagenConfirmacion: 'imagen_ruta_rechazo',
    imagenPosterior: 'imagen_hogar_rechazo',
    etiquetaBotonConfirmar: 'REVISAR IMPACTO EN EL HOGAR',
    etiquetaBotonFinal: 'FINALIZAR JORNADA',
  },
  negociar: {
    id: 'negociar',
    ubicacionConfirmacion: 'Vestidores · Conversación colectiva',
    ubicacionPosterior: 'Patio de relevos · Respuesta de gerencia',
    titularConfirmacion: 'Frenas la decisión individual para organizar una petición conjunta.',
    relatoConfirmacion: [
      'Otros operarios comparten el temor ante la obligatoriedad de AxonFlex V4 y el recorte del 70 %.',
      'Revisa los testimonios en vestidores antes de presentar las exigencias colectivas.',
    ],
    titularPosterior: 'La gerencia suspende sanciones por 15 días, pero mantiene la exigencia del V4.',
    relatoPosterior: [
      'Treinta y cuatro trabajadores respaldan el pliego sin activar la actualización. La dirección abre una mesa técnica sin retirar la directiva.',
    ],
    puntosExploracionPosterior: [
      {
        id: 'respuesta_empresa',
        numero: '01',
        titulo: 'Comunicado de la gerencia',
        categoria: 'Respuesta oficial',
        subtitulo: 'Suspensión temporal de sanciones por 15 días',
        datoContextual: 'Mesa técnica abierta · V4 sin cancelar',
        contenidoNarrativo: [
          'TransAndina detiene el recorte salarial del 70 % durante quince días para evitar el paro de dos muelles, pero no garantiza auditoría médica independiente.',
        ],
        posicion: { top: '34%', left: '24%' },
      },
      {
        id: 'presion_supervisores',
        numero: '02',
        titulo: 'Registro de participantes',
        categoria: 'Presión operativa',
        subtitulo: 'Advertencia sobre evaluación contractual',
        datoContextual: 'Riesgo de represalias administrativas',
        contenidoNarrativo: [
          'La coordinación de planta registra los nombres de quienes encabezan el pliego y advierte consecuencias sobre futuras renovaciones.',
        ],
        posicion: { top: '48%', left: '54%' },
      },
      {
        id: 'animo_colectivo',
        numero: '03',
        titulo: 'Acuerdo del grupo de trabajo',
        categoria: 'Organización colectiva',
        subtitulo: '34 operarios firmantes',
        datoContextual: 'Unidad activa con posturas divididas',
        contenidoNarrativo: [
          'Parte del grupo exige supervisión médica externa inmediata; otros priorizan asegurar primero que no haya despidos ni descuentos salariales.',
        ],
        posicion: { top: '56%', left: '78%' },
        microDecision: {
          pregunta: '¿Qué prioridad defiendes en la mesa técnica de los próximos 15 días?',
          opciones: [
            {
              id: 'exigir_auditoria',
              etiqueta: 'Exigir auditoría médica independiente antes de usar V4',
              resultado:
                'La asamblea adopta una postura firme por transparencia técnica, aumentando la fricción con la gerencia.',
              impacto: { organizacionColectiva: 10, autonomiaCorporal: 8, estabilidadEconomica: -4 },
            },
            {
              id: 'blindar_salario',
              etiqueta: 'Priorizar una cláusula contra descuentos salariales por rechazo',
              resultado:
                'Proteges el sustento inmediato de las familias para sostener la cohesión del grupo frente a la presión económica.',
              impacto: { estabilidadEconomica: 8, organizacionColectiva: 6 },
            },
          ],
        },
      },
    ],
    consecuencias: [
      {
        etiqueta: 'Transparencia exigida',
        detalle: 'Se abre discusión colectiva sobre los efectos reales de AxonFlex V4.',
      },
      {
        etiqueta: 'Sanción suspendida 15 días',
        detalle: 'Se frena temporalmente el recorte del 70 %, sin acuerdo definitivo.',
      },
      {
        etiqueta: 'Conflicto abierto',
        detalle: 'Exposición ante la empresa y resultado aún incierto en la mesa técnica.',
      },
    ],
    tensionCentral:
      'Convertiste una presión individual en demanda colectiva, abriendo un margen real pero expuesto a represalias.',
    imagenConfirmacion: 'imagen_corredor_companeros',
    imagenPosterior: 'imagen_patio_negociacion',
    etiquetaBotonConfirmar: 'PRESENTAR PETICIÓN COLECTIVA',
    etiquetaBotonFinal: 'FINALIZAR JORNADA',
  },
};

export const PUNTO_ACEPTAR_HOLOGRAMA: PuntoInteractivo[] = [
  {
    id: 'holograma_rechazo_aceptar',
    numero: '01',
    titulo: 'Aceptar',
    categoria: 'Notificación',
    subtitulo: 'Continuar',
    datoContextual: 'Rechazo registrado',
    contenidoNarrativo: [],
    posicion: { top: '68.5%', left: '52.5%' },
    estiloZona: 'invisible',
    dimensionInvisible: { width: '18%', height: '6%' },
  },
];

export const TESTIMONIOS_NEGOCIACION: PuntoInteractivo[] = [
  {
    id: 'marta',
    numero: '01',
    titulo: 'Marta · Operaria de grúa',
    categoria: 'Testimonio en vestidores',
    subtitulo: '11 años en TransAndina',
    datoContextual: 'Responsable de hogar',
    contenidoNarrativo: [
      '«Si me recortan el 70 % del sueldo no pago el arriendo de este viernes. No quiero la V4, pero sola no puedo decir que no».',
      'Confirma su firma para una petición conjunta si al menos veinte trabajadores se suman.',
    ],
    posicion: { top: '53%', left: '54.5%' },
  },
  {
    id: 'julian',
    numero: '02',
    titulo: 'Julián · Carga pesada',
    categoria: 'Testimonio en vestidores',
    subtitulo: '4 años en plataforma',
    datoContextual: 'Antecedente de lesión lumbar',
    contenidoNarrativo: [
      '«Un compañero siguió cargando con el V3 mal calibrado y terminó con dos hernias. Con el V4 ni siquiera vamos a sentir cuándo se rompa algo».',
      'Propone exigir revisión médica independiente antes de aprobar cualquier actualización.',
    ],
    posicion: { top: '44%', left: '66.5%' },
  },
  {
    id: 'luisa',
    numero: '03',
    titulo: 'Luisa · Mantenimiento',
    categoria: 'Testimonio en vestidores',
    subtitulo: '9 años en planta',
    datoContextual: 'Soporte técnico',
    contenidoNarrativo: [
      '«Nadie nos ha mostrado qué datos recoge el dispositivo ni quién tiene acceso. Nos piden actualizar a ciegas bajo amenaza de recorte».',
      'Redacta los dos puntos iniciales del pliego: transparencia técnica y prohibición de sanciones salariales.',
    ],
    posicion: { top: '51%', left: '91.5%' },
  },
];

export const TEXTO_REFLEXION = {
  etiqueta: 'Fin de la jornada',
  preguntaCentral:
    '«¿Hasta dónde estarías dispuesto a modificar tu propio cuerpo para conservar tu trabajo?»',
  preguntasComplementarias: [
    '¿Tu decisión fue realmente libre?',
    '¿Qué pesó más: tu salud, tu autonomía o tu estabilidad económica?',
    '¿Quién debería tener el control sobre las tecnologías que intervienen en el cuerpo humano?',
  ],
  resumenPorRuta: {
    aceptar:
      'Aceptaste AxonFlex V4: aseguraste el 100 % del salario familiar asumiendo ocultamiento de lesiones durante el turno.',
    rechazar:
      'Rechazaste AxonFlex V4: protegiste tu autonomía corporal pagando el costo de una reducción salarial del 70 %.',
    negociar:
      'Buscaste negociación colectiva: detuviste temporalmente las sanciones mediante acción grupal, con un conflicto aún abierto.',
  },
  notaSinJuicio:
    'No existe una respuesta correcta ni incorrecta. Cada recorrido expone la tensión entre supervivencia económica, salud física y autonomía.',
  botonRevisar: 'VOLVER A REVISAR MI DECISIÓN',
  botonReiniciar: 'REINICIAR EXPERIENCIA',
};
