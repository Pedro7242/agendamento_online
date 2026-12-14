import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Disponibilidade extends Model {
  declare id: string;
  declare profissionalId: string;
  declare diaSemana: number;
  declare horaInicio: string;
  declare horaFim: string;
}

Disponibilidade.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    profissionalId: { type: DataTypes.UUID, allowNull: false, field: 'profissional_id' },
    diaSemana: { type: DataTypes.INTEGER, allowNull: false, field: 'dia_semana' },
    horaInicio: { type: DataTypes.STRING, allowNull: false, field: 'hora_inicio' },
    horaFim: { type: DataTypes.STRING, allowNull: false, field: 'hora_fim' },
  },
  {
    sequelize,
    tableName: 'disponibilidades',
    timestamps: false,
    indexes: [{ fields: ['profissional_id'] }],
  }
);
