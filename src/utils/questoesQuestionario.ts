import { BlocoQuestionario, QuestaoQuestionario } from '../tipoRetorno/QuestionarioRetorno';

export const blocosQuestionario: BlocoQuestionario[] = [
  {
    categoria: 'transporte',
    titulo: 'Transporte',
    descricao: 'Como você se locomove no dia a dia?',
    icone: 'DirectionsCar',
    questoes: [
      {
        id: 'transporte-1',
        titulo: 'Qual é o seu principal meio de transporte?',
        categoria: 'transporte',
        opcoes: [
          { id: 'transporte-1-1', texto: 'Caminhada/Bicicleta', valor: 0 },
          { id: 'transporte-1-2', texto: 'Transporte público', valor: 2 },
          { id: 'transporte-1-3', texto: 'Carro próprio (combustão)', valor: 5 },
          { id: 'transporte-1-4', texto: 'Carro próprio (elétrico/híbrido)', valor: 3 },
          { id: 'transporte-1-5', texto: 'Motocicleta', valor: 4 },
        ],
      },
      {
        id: 'transporte-2',
        titulo: 'Quantos quilômetros você percorre por dia?',
        categoria: 'transporte',
        opcoes: [
          { id: 'transporte-2-1', texto: 'Menos de 10 km', valor: 1 },
          { id: 'transporte-2-2', texto: '10-30 km', valor: 2 },
          { id: 'transporte-2-3', texto: '30-50 km', valor: 3 },
          { id: 'transporte-2-4', texto: 'Mais de 50 km', valor: 4 },
        ],
      },
      {
        id: 'transporte-3',
        titulo: 'Com que frequência você viaja de avião?',
        categoria: 'transporte',
        opcoes: [
          { id: 'transporte-3-1', texto: 'Nunca', valor: 0 },
          { id: 'transporte-3-2', texto: '1-2 vezes por ano', valor: 2 },
          { id: 'transporte-3-3', texto: '3-5 vezes por ano', valor: 4 },
          { id: 'transporte-3-4', texto: 'Mais de 5 vezes por ano', valor: 6 },
        ],
      },
    ],
  },
  {
    categoria: 'energia',
    titulo: 'Energia',
    descricao: 'Como você consome energia em casa?',
    icone: 'Bolt',
    questoes: [
      {
        id: 'energia-1',
        titulo: 'Qual é a principal fonte de energia da sua casa?',
        categoria: 'energia',
        opcoes: [
          { id: 'energia-1-1', texto: 'Energia solar/renovável', valor: 1 },
          { id: 'energia-1-2', texto: 'Energia elétrica tradicional', valor: 3 },
          { id: 'energia-1-3', texto: 'Gás natural', valor: 4 },
          { id: 'energia-1-4', texto: 'Carvão/Lenha', valor: 5 },
        ],
      },
      {
        id: 'energia-2',
        titulo: 'Como você aquece/resfria sua casa?',
        categoria: 'energia',
        opcoes: [
          { id: 'energia-2-1', texto: 'Ventilação natural', valor: 0 },
          { id: 'energia-2-2', texto: 'Ar condicionado eficiente', valor: 2 },
          { id: 'energia-2-3', texto: 'Ar condicionado comum', valor: 4 },
          { id: 'energia-2-4', texto: 'Aquecimento elétrico', valor: 5 },
        ],
      },
      {
        id: 'energia-3',
        titulo: 'Quantos aparelhos eletrônicos você deixa ligados constantemente?',
        categoria: 'energia',
        opcoes: [
          { id: 'energia-3-1', texto: 'Nenhum (desligo tudo)', valor: 0 },
          { id: 'energia-3-2', texto: '1-3 aparelhos', valor: 1 },
          { id: 'energia-3-3', texto: '4-7 aparelhos', valor: 3 },
          { id: 'energia-3-4', texto: 'Mais de 7 aparelhos', valor: 5 },
        ],
      },
    ],
  },
  {
    categoria: 'alimentacao',
    titulo: 'Alimentação',
    descricao: 'Quais são seus hábitos alimentares?',
    icone: 'Restaurant',
    questoes: [
      {
        id: 'alimentacao-1',
        titulo: 'Com que frequência você consome carne vermelha?',
        categoria: 'alimentacao',
        opcoes: [
          { id: 'alimentacao-1-1', texto: 'Nunca (vegetariano/vegano)', valor: 0 },
          { id: 'alimentacao-1-2', texto: '1-2 vezes por semana', valor: 2 },
          { id: 'alimentacao-1-3', texto: '3-5 vezes por semana', valor: 4 },
          { id: 'alimentacao-1-4', texto: 'Todos os dias', valor: 6 },
        ],
      },
      {
        id: 'alimentacao-2',
        titulo: 'Qual a origem dos seus alimentos?',
        categoria: 'alimentacao',
        opcoes: [
          { id: 'alimentacao-2-1', texto: 'Produção local/orgânica', valor: 1 },
          { id: 'alimentacao-2-2', texto: 'Supermercado regional', valor: 2 },
          { id: 'alimentacao-2-3', texto: 'Supermercado nacional', valor: 3 },
          { id: 'alimentacao-2-4', texto: 'Produtos importados', valor: 4 },
        ],
      },
      {
        id: 'alimentacao-3',
        titulo: 'Quanto alimento você desperdiça por semana?',
        categoria: 'alimentacao',
        opcoes: [
          { id: 'alimentacao-3-1', texto: 'Quase nada (reaproveito tudo)', valor: 0 },
          { id: 'alimentacao-3-2', texto: 'Pouco (menos de 10%)', valor: 1 },
          { id: 'alimentacao-3-3', texto: 'Moderado (10-20%)', valor: 3 },
          { id: 'alimentacao-3-4', texto: 'Muito (mais de 20%)', valor: 5 },
        ],
      },
    ],
  },
  {
    categoria: 'agua',
    titulo: 'Água',
    descricao: 'Como você utiliza a água no seu dia a dia?',
    icone: 'Water',
    questoes: [
      {
        id: 'agua-1',
        titulo: 'Quanto tempo você demora no banho?',
        categoria: 'agua',
        opcoes: [
          { id: 'agua-1-1', texto: 'Menos de 5 minutos', valor: 1 },
          { id: 'agua-1-2', texto: '5-10 minutos', valor: 2 },
          { id: 'agua-1-3', texto: '10-20 minutos', valor: 4 },
          { id: 'agua-1-4', texto: 'Mais de 20 minutos', valor: 6 },
        ],
      },
      {
        id: 'agua-2',
        titulo: 'Como você lava a louça?',
        categoria: 'agua',
        opcoes: [
          { id: 'agua-2-1', texto: 'Lava-louças eficiente', valor: 1 },
          { id: 'agua-2-2', texto: 'Na mão, com economia', valor: 2 },
          { id: 'agua-2-3', texto: 'Na mão, sem economia', valor: 4 },
          { id: 'agua-2-4', texto: 'Lava-louças antigo', valor: 3 },
        ],
      },
      {
        id: 'agua-3',
        titulo: 'Você reaproveita água da chuva ou reúso?',
        categoria: 'agua',
        opcoes: [
          { id: 'agua-3-1', texto: 'Sim, sistematicamente', valor: 0 },
          { id: 'agua-3-2', texto: 'Às vezes', valor: 1 },
          { id: 'agua-3-3', texto: 'Raramente', valor: 2 },
          { id: 'agua-3-4', texto: 'Nunca', valor: 3 },
        ],
      },
    ],
  },
];

/**
 * Encontra uma opção por ID em todas as questões
 */
export function encontrarOpcaoPorId(opcaoId: string) {
  for (const bloco of blocosQuestionario) {
    for (const questao of bloco.questoes) {
      const opcao = questao.opcoes.find(opt => opt.id === opcaoId);
      if (opcao) return opcao;
    }
  }
  return null;
}

/**
 * Encontra uma questão por ID
 */
export function encontrarQuestaoPorId(questaoId: string): QuestaoQuestionario | null {
  for (const bloco of blocosQuestionario) {
    const questao = bloco.questoes.find(q => q.id === questaoId);
    if (questao) return questao;
  }
  return null;
}

/**
 * Retorna todas as questões de uma categoria
 */
export function obterQuestoesPorCategoria(categoria: string): QuestaoQuestionario[] {
  const bloco = blocosQuestionario.find(b => b.categoria === categoria);
  return bloco ? bloco.questoes : [];
}
