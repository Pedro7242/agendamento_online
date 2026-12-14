import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Cliente extends Model {
  declare id: string;
  declare nome: string;
  declare telefone: string;
  declare email: string | null;
  declare criadoEm: Date;
}

Cliente.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    telefone: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: true },
    criadoEm: { type: DataTypes.DATE, defaultValue: DataTypes.NOW, field: 'criado_em' },
  },
  {
    sequelize,
    tableName: 'clientes',
    timestamps: false,
  }
);
