import { NextRequest, NextResponse } from 'next/server';
import { HistoricoResultado, initializeDatabase } from '../../../../database/config';
import { CriarHistoricoRequest } from '../../../../tipoRetorno/HistoricoResultadoRetorno';

// Garantir que o banco está inicializado
let databaseInitialized = false;

async function ensureDatabaseInitialized() {
  if (!databaseInitialized) {
    databaseInitialized = await initializeDatabase();
  }
  return databaseInitialized;
}

/**
 * GET /api/resultados/[id] - Buscar resultado específico
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isInitialized = await ensureDatabaseInitialized();
    if (!isInitialized) {
      return NextResponse.json(
        { error: 'Erro de configuração do banco de dados' },
        { status: 500 }
      );
    }

    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      );
    }

    const resultado = await HistoricoResultado.findByPk(id);

    if (!resultado) {
      return NextResponse.json(
        { error: 'Resultado não encontrado' },
        { status: 404 }
      );
    }

    // Formatar resposta
    const resultadoFormatado = {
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
    };

    return NextResponse.json(resultadoFormatado);
  } catch (error) {
    console.error('Erro ao buscar resultado:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/resultados/[id] - Atualizar resultado específico
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isInitialized = await ensureDatabaseInitialized();
    if (!isInitialized) {
      return NextResponse.json(
        { error: 'Erro de configuração do banco de dados' },
        { status: 500 }
      );
    }

    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      );
    }

    const body: Partial<CriarHistoricoRequest> = await request.json();

    // Buscar resultado existente
    const resultado = await HistoricoResultado.findByPk(id);

    if (!resultado) {
      return NextResponse.json(
        { error: 'Resultado não encontrado' },
        { status: 404 }
      );
    }

    // Validar dados se fornecidos
    if (body.classificacao && !['Baixa', 'Moderada', 'Alta'].includes(body.classificacao)) {
      return NextResponse.json(
        { error: 'Classificação deve ser: Baixa, Moderada ou Alta' },
        { status: 400 }
      );
    }

    // Atualizar resultado
    await resultado.update(body);

    // Retornar resultado atualizado
    const resultadoFormatado = {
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
    };

    return NextResponse.json(resultadoFormatado);
  } catch (error) {
    console.error('Erro ao atualizar resultado:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/resultados/[id] - Excluir resultado específico
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isInitialized = await ensureDatabaseInitialized();
    if (!isInitialized) {
      return NextResponse.json(
        { error: 'Erro de configuração do banco de dados' },
        { status: 500 }
      );
    }

    const resolvedParams = await params;
    const id = parseInt(resolvedParams.id);
    
    if (isNaN(id)) {
      return NextResponse.json(
        { error: 'ID inválido' },
        { status: 400 }
      );
    }

    const resultado = await HistoricoResultado.findByPk(id);

    if (!resultado) {
      return NextResponse.json(
        { error: 'Resultado não encontrado' },
        { status: 404 }
      );
    }

    await resultado.destroy();

    return NextResponse.json(
      { message: 'Resultado excluído com sucesso' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erro ao excluir resultado:', error);
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    );
  }
}
