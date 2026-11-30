import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { motorSonoro } from './audio/motorSonoro';
import { BarraNavegacion } from './components/BarraNavegacion';
import { EscenaDecision } from './components/escenas/EscenaDecision';
import { EscenaInicio } from './components/escenas/EscenaInicio';
import { EscenaLlegada } from './components/escenas/EscenaLlegada';
import { EscenaNotificacion } from './components/escenas/EscenaNotificacion';
import { EscenaReflexion } from './components/escenas/EscenaReflexion';
import { EscenaRegistroBiometrico } from './components/escenas/EscenaRegistroBiometrico';
import { EscenaRevisionV3 } from './components/escenas/EscenaRevisionV3';
import { EscenaRutaAceptar } from './components/escenas/EscenaRutaAceptar';
import { EscenaRutaNegociar } from './components/escenas/EscenaRutaNegociar';
import { EscenaRutaRechazar } from './components/escenas/EscenaRutaRechazar';
import { TEXTO_DECISION, VARIABLES_INICIALES } from './data/narrativa';
import {
  ClaveVariable,
  EscenaId,
  ImpactoVariables,
  OpcionMicroDecision,
  RutaId,
  VariablesNarrativas,
} from './types/narrativa';

const PROGRESO_POR_ESCENA: Record<EscenaId, number> = {
  inicio: 8,
  llegada: 18,
  registro_biometrico: 30,
  revision_v3: 44,
  notificacion: 58,
  decision: 72,
  ruta_aceptar: 86,
  ruta_rechazar: 86,
  ruta_negociar: 86,
  reflexion: 100,
};

function limitarPorcentaje(valor: number): number {
  return Math.max(5, Math.min(100, valor));
}

function sumarImpacto(
  actual: VariablesNarrativas,
  impacto: ImpactoVariables
): VariablesNarrativas {
  const siguiente = { ...actual };
  (Object.keys(impacto) as ClaveVariable[]).forEach((clave) => {
    const delta = impacto[clave];
    if (typeof delta === 'number') {
      siguiente[clave] = limitarPorcentaje(siguiente[clave] + delta);
    }
  });
  return siguiente;
}

export default function App() {
  const [escenaActual, setEscenaActual] = useState<EscenaId>('inicio');
  const [rutaElegida, setRutaElegida] = useState<RutaId | null>(null);
  const [identidadValidada, setIdentidadValidada] = useState(false);
  const [variables, setVariables] = useState<VariablesNarrativas>(VARIABLES_INICIALES);
  const [variablesAntesDeDecision, setVariablesAntesDeDecision] =
    useState<VariablesNarrativas | null>(null);
  const [puntosVisitados, setPuntosVisitados] = useState<string[]>([]);
  const [decisionesLocales, setDecisionesLocales] = useState<Record<string, string>>({});
  const [audioActivo, setAudioActivo] = useState(false);
  const [volumenAudio, setVolumenAudio] = useState(motorSonoro.obtenerVolumen());

  const comenzarJuego = () => {
    const encendido = motorSonoro.activar();
    setAudioActivo(encendido);
    setEscenaActual('llegada');
  };

  const alternarAudio = () => {
    const nuevoEstado = motorSonoro.alternarSilencio();
    setAudioActivo(nuevoEstado);
    if (nuevoEstado) {
      motorSonoro.reproducirEfecto('clic');
    }
  };

  const cambiarVolumen = (nuevoVolumen: number) => {
    motorSonoro.ajustarVolumen(nuevoVolumen);
    setVolumenAudio(nuevoVolumen);
    setAudioActivo(motorSonoro.estaActivo());
  };

  const irAEscena = (destino: EscenaId) => {
    setEscenaActual(destino);
  };

  const registrarVisita = (puntoId: string) => {
    motorSonoro.reproducirEfecto('maquinaria');
    setAudioActivo(motorSonoro.estaActivo());
    setPuntosVisitados((prev) =>
      prev.includes(puntoId) ? prev : [...prev, puntoId]
    );
  };

  const tomarMicroDecision = (
    puntoId: string,
    opcion: OpcionMicroDecision,
    impacto: ImpactoVariables
  ) => {
    if (decisionesLocales[puntoId]) return;
    motorSonoro.reproducirEfecto('decision');
    setDecisionesLocales((prev) => ({ ...prev, [puntoId]: opcion.id }));
    setVariables((prev) => sumarImpacto(prev, impacto));
  };

  const elegirRuta = (ruta: RutaId) => {
    const baseSnapshot = variablesAntesDeDecision ?? variables;
    if (!variablesAntesDeDecision) {
      setVariablesAntesDeDecision(variables);
    }
    const opcion = TEXTO_DECISION.opciones.find((o) => o.id === ruta);
    if (opcion) {
      setVariables(sumarImpacto(baseSnapshot, opcion.impactoBase));
    }
    setRutaElegida(ruta);
    if (ruta === 'aceptar') {
      motorSonoro.reproducirEfecto('confirmar');
      setEscenaActual('ruta_aceptar');
    } else if (ruta === 'rechazar') {
      motorSonoro.reproducirEfecto('rechazar');
      setEscenaActual('ruta_rechazar');
    } else {
      motorSonoro.reproducirEfecto('decision');
      setEscenaActual('ruta_negociar');
    }
    setAudioActivo(motorSonoro.estaActivo());
  };

  const volverADecision = () => {
    if (variablesAntesDeDecision) {
      setVariables(variablesAntesDeDecision);
    }
    setDecisionesLocales({});
    irAEscena('decision');
  };

  const reiniciarExperiencia = () => {
    setRutaElegida(null);
    setIdentidadValidada(false);
    setVariables(VARIABLES_INICIALES);
    setVariablesAntesDeDecision(null);
    setPuntosVisitados([]);
    setDecisionesLocales({});
    setEscenaActual('inicio');
  };

  useEffect(() => {
    motorSonoro.actualizarEscena(escenaActual);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [escenaActual]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100dvh] w-full bg-[#06080A] text-[#E3E7EB]">
        <BarraNavegacion
          escenaActual={escenaActual}
          onReiniciar={reiniciarExperiencia}
          progresoPorcentaje={PROGRESO_POR_ESCENA[escenaActual]}
          variables={variables}
          elementosExploradosCount={puntosVisitados.length}
          audioActivo={audioActivo}
          volumenAudio={volumenAudio}
          onAlternarAudio={alternarAudio}
          onCambiarVolumen={cambiarVolumen}
        />

        <main className="w-full min-h-[100dvh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={escenaActual}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full min-h-[100dvh]"
            >
              {escenaActual === 'inicio' && (
                <EscenaInicio onComenzar={comenzarJuego} />
              )}

              {escenaActual === 'llegada' && (
                <EscenaLlegada
                  onValidarIdentidad={() => irAEscena('registro_biometrico')}
                  onVolver={() => irAEscena('inicio')}
                />
              )}

              {escenaActual === 'registro_biometrico' && (
                <EscenaRegistroBiometrico
                  identidadValidada={identidadValidada}
                  onValidarIdentidad={() => setIdentidadValidada(true)}
                  onContinuar={() => {
                    if (identidadValidada) irAEscena('revision_v3');
                  }}
                  onVolver={() => irAEscena('llegada')}
                />
              )}

              {escenaActual === 'revision_v3' && (
                <EscenaRevisionV3
                  onContinuar={() => irAEscena('notificacion')}
                  onVolver={() => irAEscena('registro_biometrico')}
                />
              )}

              {escenaActual === 'notificacion' && (
                <EscenaNotificacion
                  onContinuarDecision={() => irAEscena('decision')}
                  onVolver={() => irAEscena('revision_v3')}
                />
              )}

              {escenaActual === 'decision' && (
                <EscenaDecision
                  onElegirRuta={elegirRuta}
                  onVolver={() => irAEscena('notificacion')}
                  rutaPrevia={rutaElegida}
                />
              )}

              {escenaActual === 'ruta_aceptar' && (
                <EscenaRutaAceptar
                  puntosVisitados={puntosVisitados}
                  decisionesLocales={decisionesLocales}
                  onRegistrarVisita={registrarVisita}
                  onTomarMicroDecision={tomarMicroDecision}
                  onContinuarReflexion={() => irAEscena('reflexion')}
                  onVolverDecision={volverADecision}
                />
              )}

              {escenaActual === 'ruta_rechazar' && (
                <EscenaRutaRechazar
                  puntosVisitados={puntosVisitados}
                  decisionesLocales={decisionesLocales}
                  onRegistrarVisita={registrarVisita}
                  onTomarMicroDecision={tomarMicroDecision}
                  onContinuarReflexion={() => irAEscena('reflexion')}
                  onVolverDecision={volverADecision}
                />
              )}

              {escenaActual === 'ruta_negociar' && (
                <EscenaRutaNegociar
                  puntosVisitados={puntosVisitados}
                  decisionesLocales={decisionesLocales}
                  onRegistrarVisita={registrarVisita}
                  onTomarMicroDecision={tomarMicroDecision}
                  onContinuarReflexion={() => irAEscena('reflexion')}
                  onVolverDecision={volverADecision}
                />
              )}

              {escenaActual === 'reflexion' && (
                <EscenaReflexion
                  rutaElegida={rutaElegida}
                  variables={variables}
                  elementosExploradosCount={puntosVisitados.length}
                  onRevisarDecision={volverADecision}
                  onReiniciar={reiniciarExperiencia}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}
