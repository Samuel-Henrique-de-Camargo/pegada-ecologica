import { NextRequest, NextResponse } from 'next/server';
import { HistoricoResultado, initializeDatabase } from '../../../database/config';
import { CriarHistoricoRequest, ListarHistoricoRetorno } from '../../../tipoRetorno/HistoricoResultadoRetorno';

// Garantir que o banco está inicializado
let databaseInitialized = false;

async function ensureDatabaseInitialized() {
  if (!databaseInitialized) {
    databaseInitialized = await initializeDatabase();
  }
  return databaseInitialized;
}

/**
 * GET /api/resultados - Listar resultados com paginação
 */
export async function GET(request: NextRequest) {
  try {
    const isInitialized = await ensureDatabaseInitialized();
    if (!isInitialized) {
      return NextResponse.json(
        { error: 'Erro de configuração do banco de dados' },
        { status: 500 }
      );
    }

    const { searchParams } = new URL(request.url);
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '10')));
    const offset = (page - 1) * limit;

    // Buscar resultados com paginação
    const { rows: resultados, count: total } = await HistoricoResultado.findAndCountAll({
      order: [['criadoEm', 'DESC']],
      limit,
      offset,
    });

    // Converter para o formato de retorno
    const resultadosFormatados = resultados.map(resultado => ({
      id: resultado.id,
      pontuacaoTotal: resultado.pontuacaoTotal,
      numeroPlanetas: parseFloat(resultado.numeroPlanetas.toString()),
      classificacao: resultado.classificacao,
      detalhesTransporte: resultado.detalhesTransporte,
      detalhesEnergia: resultado.detalhesEnergia,
      detalhesAlimentacao: resultado.detalhesAlimentacao,
      detalhesAgua: resultado.detalhesAgua,
      criadoEm: resultado.criadoEm.toISOString(),
      atualizadoEm: resultado.atualizadoEm.toISOString(),
    }));

    const response: ListarHistoricoRetorno = {
      resultados: resultadosFormatados,
      total,
      pagina: page,
      totalPaginas: Math.ceil(total / limit),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Erro ao buscar resultados:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/resultados - Criar novo resultado
 */
export async function POST(request: NextRequest) {
  try {
    const isInitialized = await ensureDatabaseInitialized();
    if (!isInitialized) {
      return NextResponse.json(
        { error: 'Erro de configuração do banco de dados' },
        { status: 500 }
      );
    }

    const body: CriarHistoricoRequest = await request.json();

    // Validar dados obrigatórios
    const { 
      pontuacaoTotal, 
      numeroPlanetas, 
      classificacao, 
      detalhesTransporte, 
      detalhesEnergia, 
      detalhesAlimentacao, 
      detalhesAgua 
    } = body;

    if (
      typeof pontuacaoTotal !== 'number' ||
      typeof numeroPlanetas !== 'number' ||
      !classificacao ||
      typeof detalhesTransporte !== 'number' ||
      typeof detalhesEnergia !== 'number' ||
      typeof detalhesAlimentacao !== 'number' ||
      typeof detalhesAgua !== 'number'
    ) {
      return NextResponse.json(
        { error: 'Dados inválidos. Verifique os campos obrigatórios.' },
        { status: 400 }
      );
    }

    if (!['Baixa', 'Moderada', 'Alta'].includes(classificacao)) {
      return NextResponse.json(
        { error: 'Classificação deve ser: Baixa, Moderada ou Alta' },
        { status: 400 }
      );
    }

    // Criar resultado no banco
    const novoResultado = await HistoricoResultado.create({
      pontuacaoTotal,
      numeroPlanetas,
      classificacao,
      detalhesTransporte,
      detalhesEnergia,
      detalhesAlimentacao,
      detalhesAgua,
    });

    // Retornar resultado formatado
    const resultadoFormatado = {
      id: novoResultado.id,
      pontuacaoTotal: novoResultado.pontuacaoTotal,
      numeroPlanetas: parseFloat(novoResultado.numeroPlanetas.toString()),
      classificacao: novoResultado.classificacao,
      detalhesTransporte: novoResultado.detalhesTransporte,
      detalhesEnergia: novoResultado.detalhesEnergia,
      detalhesAlimentacao: novoResultado.detalhesAlimentacao,
      detalhesAgua: novoResultado.detalhesAgua,
      criadoEm: novoResultado.criadoEm.toISOString(),
      atualizadoEm: novoResultado.atualizadoEm.toISOString(),
    };

    return NextResponse.json(resultadoFormatado, { status: 201 });
  } catch (error) {
    console.error('Erro ao criar resultado:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
