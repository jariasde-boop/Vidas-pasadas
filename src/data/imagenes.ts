import { ClaveImagen, EspacioImagen } from '../types/narrativa';

/**
 * REGISTRO CENTRALIZADO DE IMÁGENES DE VIDAS PRESTADAS
 *
 * Cada escena utiliza su imagen original asignada.
 * Los espacios pendientes conservan `url: null` para incorporar archivos futuros sin alterar la estructura.
 */
export const ESPACIOS_IMAGEN: Record<ClaveImagen, EspacioImagen> = {
  imagen_entrada: {
    id: 'imagen_entrada',
    url: '/assets/aistudio/entrada_transandina_d72f3b20.png',
    textoAlternativo: 'Entrada principal de TransAndina con torniquetes y lector biométrico.',
  },
  imagen_axonflex_v3: {
    id: 'imagen_axonflex_v3',
    url: '/assets/aistudio/Panel_hologra_fico_AxonFlex_V3_en_vestuario_industrial_2ebef064.png',
    textoAlternativo: 'Interfaz del dispositivo AxonFlex V3 con estado operativo, batería y opciones de consulta.',
  },
  imagen_notificacion_v4: {
    id: 'imagen_notificacion_v4',
    url: '/assets/aistudio/notificacion_axonflex_855fd26f.png',
    textoAlternativo: 'Terminal corporativo con la notificación de actualización obligatoria AxonFlex V4.',
  },
  imagen_corredor_companeros: {
    id: 'imagen_corredor_companeros',
    url: '/assets/aistudio/Anuncio_obligatorio_en_vestidores_8efe6776.png',
    textoAlternativo: 'Trabajadores de TransAndina reunidos en vestidores frente al anuncio de AxonFlex V4.',
  },
  imagen_ruta_aceptacion: {
    id: 'imagen_ruta_aceptacion',
    url: '/assets/aistudio/Confirmacio_n_biome_trica_TransAndina_93650812.png',
    textoAlternativo: 'Confirmación biométrica de actualización completada a AxonFlex V4.',
  },
  imagen_pabellon_carga: {
    id: 'imagen_pabellon_carga',
    url: null,
    textoAlternativo: 'Pabellón de carga de TransAndina durante el turno con AxonFlex V4.',
  },
  imagen_ruta_rechazo: {
    id: 'imagen_ruta_rechazo',
    url: '/assets/aistudio/Notificacio_n_hologra_fica_en_vestuario_industrial_c7a2ff30.png',
    textoAlternativo: 'Notificación de rechazo registrado con reducción salarial del 70 %.',
  },
  imagen_hogar_rechazo: {
    id: 'imagen_hogar_rechazo',
    url: null,
    textoAlternativo: 'Registro de gastos del hogar tras la reducción salarial.',
  },
  imagen_patio_negociacion: {
    id: 'imagen_patio_negociacion',
    url: null,
    textoAlternativo: 'Patio de relevos durante la negociación colectiva con la gerencia.',
  },
  reflexion_final: {
    id: 'reflexion_final',
    url: null,
    textoAlternativo: 'Cierre de la jornada laboral en TransAndina.',
  },
};
