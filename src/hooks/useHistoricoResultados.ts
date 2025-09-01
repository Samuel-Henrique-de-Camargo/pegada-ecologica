import { useState, useEffect } from 'react';
import { 
  ListarHistoricoRetorno, 
  HistoricoResultadoRetorno, 
  CriarHistoricoRequest 
} from '../tipoRetorno/HistoricoResultadoRetorno';
import { ResultadoCalculoRetorno } from '../tipoRetorno/ResultadoCalculoRetorno';

interface UseHistoricoResultadosOptions {
  page?: number;
  limit?: number;
  autoFetch?: boolean;
}

export function useHistoricoResultados(options: UseHistoricoResultadosOptions = {}) {
  const { page = 1, limit = 10, autoFetch = true } = options;
  
  const [historico, setHistorico] = useState<ListarHistoricoRetorno | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchHistorico = async (customPage?: number, customLimit?: number) => {
    setLoading(true);
    setError(null);
    
    try {
      const queryParams = new URLSearchParams({
        page: String(customPage || page),
        limit: String(customLimit || limit),
      });

      const response = await fetch(`/api/resultados?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
      
      const data: ListarHistoricoRetorno = await response.json();
      setHistorico(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  };

  const criarResultado = async (resultado: ResultadoCalculoRetorno): Promise<HistoricoResultadoRetorno | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const request: CriarHistoricoRequest = {
        pontuacaoTotal: resultado.pontuacaoTotal,
        numeroPlanetas: resultado.numeroPlanetas,
        classificacao: resultado.classificacao,
        detalhesTransporte: resultado.detalhes.transporte,
        detalhesEnergia: resultado.detalhes.energia,
        detalhesAlimentacao: resultado.detalhes.alimentacao,
        detalhesAgua: resultado.detalhes.agua,
      };

      const response = await fetch('/api/resultados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });
      
      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
      
      const novoResultado: HistoricoResultadoRetorno = await response.json();
      
      // Atualizar lista local se existir
      if (historico) {
        setHistorico(prev => prev ? {
          ...prev,
          resultados: [novoResultado, ...prev.resultados],
          total: prev.total + 1,
        } : null);
      }
      
      return novoResultado;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar resultado');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const excluirResultado = async (id: number): Promise<boolean> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/resultados/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
      
      // Remover da lista local se existir
      if (historico) {
        setHistorico(prev => prev ? {
          ...prev,
          resultados: prev.resultados.filter(resultado => resultado.id !== id),
          total: Math.max(0, prev.total - 1),
        } : null);
      }
      
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao excluir resultado');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const buscarResultado = async (id: number): Promise<HistoricoResultadoRetorno | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/resultados/${id}`);
      
      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
      
      const resultado: HistoricoResultadoRetorno = await response.json();
      return resultado;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar resultado');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Auto-fetch na inicialização se habilitado
  useEffect(() => {
    if (autoFetch) {
      fetchHistorico();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFetch, page, limit]);

  return {
    historico,
    loading,
    error,
    refetch: fetchHistorico,
    criarResultado,
    excluirResultado,
    buscarResultado,
  };
}

// Hook simplificado para operações únicas
export function useResultadoIndividual() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const buscarResultado = async (id: number): Promise<HistoricoResultadoRetorno | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/api/resultados/${id}`);
      
      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao buscar resultado');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const criarResultado = async (resultado: ResultadoCalculoRetorno): Promise<HistoricoResultadoRetorno | null> => {
    setLoading(true);
    setError(null);
    
    try {
      const request: CriarHistoricoRequest = {
        pontuacaoTotal: resultado.pontuacaoTotal,
        numeroPlanetas: resultado.numeroPlanetas,
        classificacao: resultado.classificacao,
        detalhesTransporte: resultado.detalhes.transporte,
        detalhesEnergia: resultado.detalhes.energia,
        detalhesAlimentacao: resultado.detalhes.alimentacao,
        detalhesAgua: resultado.detalhes.agua,
      };

      const response = await fetch('/api/resultados', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });
      
      if (!response.ok) {
        throw new Error(`Erro ${response.status}: ${response.statusText}`);
      }
      
      return await response.json();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar resultado');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    buscarResultado,
    criarResultado,
  };
}
