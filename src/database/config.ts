import { Sequelize, DataTypes, Model, Optional } from 'sequelize';
import path from 'path';

// Interface para os atributos do modelo
interface HistoricoResultadoAttributes {
  id: number;
  pontuacaoTotal: number;
  numeroPlanetas: number;
  classificacao: 'Baixa' | 'Moderada' | 'Alta';
  detalhesTransporte: number;
  detalhesEnergia: number;
  detalhesAlimentacao: number;
  detalhesAgua: number;
  criadoEm: Date;
  atualizadoEm: Date;
}

// Interface para criação (id é opcional pois é auto incremento)
type HistoricoResultadoCreationAttributes = Optional<HistoricoResultadoAttributes, 'id' | 'criadoEm' | 'atualizadoEm'>;

// Configuração do Sequelize
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(process.cwd(), 'database.sqlite'),
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
});

// Modelo HistoricoResultado
class HistoricoResultado extends Model<HistoricoResultadoAttributes, HistoricoResultadoCreationAttributes> implements HistoricoResultadoAttributes {
  public id!: number;
  public pontuacaoTotal!: number;
  public numeroPlanetas!: number;
  public classificacao!: 'Baixa' | 'Moderada' | 'Alta';
  public detalhesTransporte!: number;
  public detalhesEnergia!: number;
  public detalhesAlimentacao!: number;
  public detalhesAgua!: number;
  public criadoEm!: Date;
  public atualizadoEm!: Date;
}

// Inicializar modelo
HistoricoResultado.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    pontuacaoTotal: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    numeroPlanetas: {
      type: DataTypes.DECIMAL(3, 1),
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    classificacao: {
      type: DataTypes.ENUM('Baixa', 'Moderada', 'Alta'),
      allowNull: false,
    },
    detalhesTransporte: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    detalhesEnergia: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    detalhesAlimentacao: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    detalhesAgua: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 0,
      },
    },
    criadoEm: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
    atualizadoEm: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: 'HistoricoResultado',
    tableName: 'historico_resultados',
    timestamps: true,
    createdAt: 'criadoEm',
    updatedAt: 'atualizadoEm',
  }
);

// Função para inicializar banco de dados
export async function initializeDatabase() {
  try {
    // Testar conexão
    await sequelize.authenticate();
    console.log('✅ Conexão com SQLite estabelecida com sucesso.');

    // Sincronizar modelos (criar tabelas se não existirem)
    await sequelize.sync({ alter: process.env.NODE_ENV === 'development' });
    console.log('✅ Modelos sincronizados com o banco de dados.');

    return true;
  } catch (error) {
    console.error('❌ Erro ao conectar com o banco de dados:', error);
    return false;
  }
}

// Função para fechar conexão
export async function closeDatabase() {
  try {
    await sequelize.close();
    console.log('✅ Conexão com o banco de dados fechada.');
  } catch (error) {
    console.error('❌ Erro ao fechar conexão com o banco:', error);
  }
}

export { sequelize, HistoricoResultado };
export type { HistoricoResultadoAttributes, HistoricoResultadoCreationAttributes };
