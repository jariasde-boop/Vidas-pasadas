export type EscenaId =
  | 'inicio'
  | 'llegada'
  | 'registro_biometrico'
  | 'revision_v3'
  | 'notificacion'
  | 'decision'
  | 'ruta_aceptar'
  | 'ruta_rechazar'
  | 'ruta_negociar'
  | 'reflexion';

export type RutaId = 'aceptar' | 'rechazar' | 'negociar';

export type ClaveImagen =
  | 'imagen_entrada'
  | 'imagen_axonflex_v3'
  | 'imagen_notificacion_v4'
  | 'imagen_corredor_companeros'
  | 'imagen_ruta_aceptacion'
  | 'imagen_pabellon_carga'
  | 'imagen_ruta_rechazo'
  | 'imagen_hogar_rechazo'
  | 'imagen_patio_negociacion'
  | 'reflexion_final';

export interface EspacioImagen {
  id: ClaveImagen;
  url: string | null;
  textoAlternativo: string;
}

export interface VariablesNarrativas {
  estabilidadEconomica: number;
  autonomiaCorporal: number;
  saludFisica: number;
  organizacionColectiva: number;
}

export type ClaveVariable = keyof VariablesNarrativas;

export type ImpactoVariables = Partial<Record<ClaveVariable, number>>;

export interface OpcionMicroDecision {
  id: string;
  etiqueta: string;
  resultado: string;
  impacto: ImpactoVariables;
}

export interface MicroDecision {
  pregunta: string;
  opciones: OpcionMicroDecision[];
}

export interface PuntoInteractivo {
  id: string;
  numero: string;
  titulo: string;
  categoria: string;
  subtitulo: string;
  datoContextual: string;
  contenidoNarrativo: string[];
  posicion: {
    top: string;
    left: string;
  };
  estiloZona?: 'discreto' | 'invisible';
  dimensionInvisible?: {
    width: string;
    height: string;
  };
  microDecision?: MicroDecision;
}

export interface OpcionDecision {
  id: RutaId;
  codigo: string;
  etiquetaBoton: string;
  titulo: string;
  resumen: string;
  implicacionPrincipal: string;
  impactoBase: ImpactoVariables;
  rutaDestino: Extract<EscenaId, 'ruta_aceptar' | 'ruta_rechazar' | 'ruta_negociar'>;
}

export interface ConsecuenciaRuta {
  etiqueta: string;
  detalle: string;
}

export interface ContenidoRuta {
  id: RutaId;
  ubicacionConfirmacion: string;
  ubicacionPosterior: string;
  titularConfirmacion: string;
  relatoConfirmacion: string[];
  titularPosterior: string;
  relatoPosterior: string[];
  puntosExploracionPosterior: PuntoInteractivo[];
  consecuencias: ConsecuenciaRuta[];
  tensionCentral: string;
  imagenConfirmacion: ClaveImagen;
  imagenPosterior: ClaveImagen;
  etiquetaBotonConfirmar: string;
  etiquetaBotonFinal: string;
}
