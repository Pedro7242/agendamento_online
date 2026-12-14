import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Servico extends Model {
  declare id: string;
  declare profissionalId: string;
  declare nome: string;
  declare duracaoMinutos: number;
  declare preco: number;
  declare ativo: boolean;
}

Servico.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    profissionalId: { type: DataTypes.UUID, allowNull: false, field: 'profissional_id' },
    nome: { type: DataTypes.STRING, allowNull: false },
    duracaoMinutos: { type: DataTypes.INTEGER, allowNull: false, field: 'duracao_minutos' },
    preco: { type: DataTypes.FLOAT, allowNull: false },
    ativo: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
  },
  {
    sequelize,
    tableName: 'servicos',
    timestamps: false,
    indexes: [{ fields: ['profissional_id'] }],
  }
);
