/**
 * Tipo de retorno para histórico de resultados salvos no banco de dados
 */
export interface HistoricoResultadoRetorno {
  id: number;
  pontuacaoTotal: number;
  numeroPlanetas: number;
  classificacao: 'Baixa' | 'Moderada' | 'Alta';
  detalhesTransporte: number;
  detalhesEnergia: number;
  detalhesAlimentacao: number;
  detalhesAgua: number;
  criadoEm: string; // ISO string
  atualizadoEm: string; // ISO string
}

export interface CriarHistoricoRequest {
  pontuacaoTotal: number;
  numeroPlanetas: number;
  classificacao: 'Baixa' | 'Moderada' | 'Alta';
  detalhesTransporte: number;
  detalhesEnergia: number;
  detalhesAlimentacao: number;
  detalhesAgua: number;
}

export interface ListarHistoricoRetorno {
  resultados: HistoricoResultadoRetorno[];
  total: number;
  pagina?: number;
  totalPaginas?: number;
}
