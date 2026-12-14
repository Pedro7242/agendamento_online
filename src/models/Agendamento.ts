import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database.js';

export class Agendamento extends Model {
  declare id: string;
  declare profissionalId: string;
  declare clienteId: string;
  declare servicoId: string;
  declare data: string;
  declare horaInicio: string;
  declare horaFim: string;
  declare status: string;
  declare criadoEm: Date;
}

Agendamento.init(
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    profissionalId: { type: DataTypes.UUID, allowNull: false, field: 'profissional_id' },
    clienteId: { type: DataTypes.UUID, allowNull: false, field: 'cliente_id' },
    servicoId: { type: DataTypes.UUID, allowNull: false, field: 'servico_id' },
    data: { type: DataTypes.STRING, allowNull: false },
    horaInicio: { type: DataTypes.STRING, allowNull: false, field: 'hora_inicio' },
    horaFim: { type: DataTypes.STRING, allowNull: false, field: 'hora_fim' },
    status: { type: DataTypes.STRING, allowNull: false, defaultValue: 'confirmado' },
    criadoEm: { type: DataTypes.DATE, defaultValue: DataTypes.NOW, field: 'criado_em' },
  },
  {
    sequelize,
    tableName: 'agendamentos',
    timestamps: false,
    indexes: [{ fields: ['profissional_id', 'data'] }],
  }
);
