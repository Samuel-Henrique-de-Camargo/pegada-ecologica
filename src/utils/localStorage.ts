import { ResultadoCalculoRetorno } from '../tipoRetorno/ResultadoCalculoRetorno';
import { RespostasQuestionario } from '../tipoRetorno/QuestionarioRetorno';

const STORAGE_KEYS = {
  ULTIMO_RESULTADO: 'pegada-ecologica-ultimo-resultado',
  RESPOSTAS_TEMPORARIAS: 'pegada-ecologica-respostas-temp',
} as const;

/**
 * Salva o último resultado no localStorage
 */
export function salvarUltimoResultado(resultado: ResultadoCalculoRetorno): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ULTIMO_RESULTADO, JSON.stringify(resultado));
  } catch (error) {
    console.error('Erro ao salvar resultado no localStorage:', error);
  }
}

/**
 * Recupera o último resultado do localStorage
 */
export function recuperarUltimoResultado(): ResultadoCalculoRetorno | null {
  try {
    const resultado = localStorage.getItem(STORAGE_KEYS.ULTIMO_RESULTADO);
    return resultado ? JSON.parse(resultado) : null;
  } catch (error) {
    console.error('Erro ao recuperar resultado do localStorage:', error);
    return null;
  }
}

/**
 * Salva respostas temporárias do questionário (para não perder progresso)
 */
export function salvarRespostasTemporarias(respostas: Partial<RespostasQuestionario>): void {
  try {
    localStorage.setItem(STORAGE_KEYS.RESPOSTAS_TEMPORARIAS, JSON.stringify(respostas));
  } catch (error) {
    console.error('Erro ao salvar respostas temporárias no localStorage:', error);
  }
}

/**
 * Recupera respostas temporárias do questionário
 */
export function recuperarRespostasTemporarias(): Partial<RespostasQuestionario> | null {
  try {
    const respostas = localStorage.getItem(STORAGE_KEYS.RESPOSTAS_TEMPORARIAS);
    return respostas ? JSON.parse(respostas) : null;
  } catch (error) {
    console.error('Erro ao recuperar respostas temporárias do localStorage:', error);
    return null;
  }
}

/**
 * Remove respostas temporárias (após completar questionário)
 */
export function limparRespostasTemporarias(): void {
  try {
    localStorage.removeItem(STORAGE_KEYS.RESPOSTAS_TEMPORARIAS);
  } catch (error) {
    console.error('Erro ao limpar respostas temporárias do localStorage:', error);
  }
}

/**
 * Verifica se o localStorage está disponível
 */
export function isLocalStorageDisponivel(): boolean {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}
