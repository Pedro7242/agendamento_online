import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Profissional extends Model {
  declare id: string;
  declare nome: string;
  declare email: string;
  declare senhaHash: string;
  declare telefone: string | null;
  declare slug: string;
  declare plano: string;
  declare criadoEm: Date;
}

Profissional.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    nome: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    senhaHash: { type: DataTypes.STRING, allowNull: false, field: 'senha_hash' },
    telefone: { type: DataTypes.STRING, allowNull: true },
    slug: { type: DataTypes.STRING, allowNull: false, unique: true },
    plano: { type: DataTypes.STRING, allowNull: false, defaultValue: 'gratuito' },
    criadoEm: { type: DataTypes.DATE, defaultValue: DataTypes.NOW, field: 'criado_em' },
  },
  {
    sequelize,
    tableName: 'profissionais',
    timestamps: false,
  }
);
