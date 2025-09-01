/**
 * Tipos para o questionário de pegada ecológica
 */

export interface OpcaoResposta {
  id: string;
  texto: string;
  valor: number;
}

export interface QuestaoQuestionario {
  id: string;
  titulo: string;
  descricao?: string;
  opcoes: OpcaoResposta[];
  categoria: CategoriaQuestionario;
}

export type CategoriaQuestionario = 'transporte' | 'energia' | 'alimentacao' | 'agua';

export interface RespostasQuestionario {
  transporte: { [questaoId: string]: string }; // opcaoId
  energia: { [questaoId: string]: string };
  alimentacao: { [questaoId: string]: string };
  agua: { [questaoId: string]: string };
}

export interface BlocoQuestionario {
  categoria: CategoriaQuestionario;
  titulo: string;
  descricao: string;
  icone: string;
  questoes: QuestaoQuestionario[];
}
