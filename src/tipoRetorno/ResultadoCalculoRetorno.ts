/**
 * Tipo de retorno para o resultado do cálculo de pegada ecológica
 */
export interface ResultadoCalculoRetorno {
  pontuacaoTotal: number;
  numeroPlanetas: number;
  classificacao: 'Baixa' | 'Moderada' | 'Alta';
  mensagem: string;
  detalhes: {
    transporte: number;
    energia: number;
    alimentacao: number;
    agua: number;
  };
  dataCalculo: string; // ISO string
}
