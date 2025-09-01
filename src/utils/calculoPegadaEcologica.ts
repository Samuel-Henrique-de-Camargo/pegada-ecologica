import { RespostasQuestionario, CategoriaQuestionario } from '../tipoRetorno/QuestionarioRetorno';
import { ResultadoCalculoRetorno } from '../tipoRetorno/ResultadoCalculoRetorno';
import { encontrarOpcaoPorId } from './questoesQuestionario';

/**
 * Calcula a pontuação total da pegada ecológica
 */
export function calcularPontuacao(respostas: RespostasQuestionario): number {
  let total = 0;
  
  // Calcular pontuação por categoria
  Object.keys(respostas).forEach(categoria => {
    const respostasCategoria = respostas[categoria as CategoriaQuestionario];
    Object.values(respostasCategoria).forEach(opcaoId => {
      const opcao = encontrarOpcaoPorId(opcaoId);
      if (opcao) {
        total += opcao.valor;
      }
    });
  });
  
  return total;
}

/**
 * Calcula o número de planetas necessários
 */
export function calcularNumeroPlanetas(pontuacao: number): number {
  return Math.round((1 + (pontuacao / 10)) * 10) / 10; // 1 casa decimal
}

/**
 * Determina a classificação baseada na pontuação
 */
export function determinarClassificacao(pontuacao: number): 'Baixa' | 'Moderada' | 'Alta' {
  if (pontuacao <= 7) return 'Baixa';
  if (pontuacao <= 14) return 'Moderada';
  return 'Alta';
}

/**
 * Gera mensagem personalizada baseada na classificação
 */
export function gerarMensagem(classificacao: 'Baixa' | 'Moderada' | 'Alta'): string {
  const mensagens = {
    Baixa: 'Parabéns! Você tem hábitos sustentáveis.',
    Moderada: 'Considere reduzir o consumo de carne e energia elétrica.',
    Alta: 'Atenção! Use transporte público e economize recursos.',
  };
  
  return mensagens[classificacao];
}

/**
 * Calcula pontuação detalhada por categoria
 */
export function calcularDetalhes(respostas: RespostasQuestionario) {
  const detalhes = {
    transporte: 0,
    energia: 0,
    alimentacao: 0,
    agua: 0,
  };
  
  Object.keys(respostas).forEach(categoria => {
    const respostasCategoria = respostas[categoria as CategoriaQuestionario];
    Object.values(respostasCategoria).forEach(opcaoId => {
      const opcao = encontrarOpcaoPorId(opcaoId);
      if (opcao) {
        detalhes[categoria as CategoriaQuestionario] += opcao.valor;
      }
    });
  });
  
  return detalhes;
}

/**
 * Função principal que calcula toda a pegada ecológica
 */
export function calcularPegadaEcologica(
  respostas: RespostasQuestionario
): ResultadoCalculoRetorno {
  const pontuacaoTotal = calcularPontuacao(respostas);
  const numeroPlanetas = calcularNumeroPlanetas(pontuacaoTotal);
  const classificacao = determinarClassificacao(pontuacaoTotal);
  const mensagem = gerarMensagem(classificacao);
  const detalhes = calcularDetalhes(respostas);
  
  return {
    pontuacaoTotal,
    numeroPlanetas,
    classificacao,
    mensagem,
    detalhes,
    dataCalculo: new Date().toISOString(),
  };
}
