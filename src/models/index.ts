import { sequelize } from '../config/database.js';
import { Profissional } from './Profissional.js';
import { Servico } from './Servico.js';
import { Disponibilidade } from './Disponibilidade.js';
import { Cliente } from './Cliente.js';
import { Agendamento } from './Agendamento.js';

// Profissional -> Servico (onDelete: Cascade)
Profissional.hasMany(Servico, { foreignKey: 'profissionalId', as: 'servicos', onDelete: 'CASCADE' });
Servico.belongsTo(Profissional, { foreignKey: 'profissionalId', as: 'profissional' });

// Profissional -> Disponibilidade (onDelete: Cascade)
Profissional.hasMany(Disponibilidade, { foreignKey: 'profissionalId', as: 'disponibilidades', onDelete: 'CASCADE' });
Disponibilidade.belongsTo(Profissional, { foreignKey: 'profissionalId', as: 'profissional' });

// Profissional -> Agendamento (onDelete: Cascade)
Profissional.hasMany(Agendamento, { foreignKey: 'profissionalId', as: 'agendamentos', onDelete: 'CASCADE' });
Agendamento.belongsTo(Profissional, { foreignKey: 'profissionalId', as: 'profissional' });

// Cliente -> Agendamento (onDelete: Cascade)
Cliente.hasMany(Agendamento, { foreignKey: 'clienteId', as: 'agendamentos', onDelete: 'CASCADE' });
Agendamento.belongsTo(Cliente, { foreignKey: 'clienteId', as: 'cliente' });

// Servico -> Agendamento
Servico.hasMany(Agendamento, { foreignKey: 'servicoId', as: 'agendamentos' });
Agendamento.belongsTo(Servico, { foreignKey: 'servicoId', as: 'servico' });

export { sequelize, Profissional, Servico, Disponibilidade, Cliente, Agendamento };
