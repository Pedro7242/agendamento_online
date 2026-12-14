import { Request, Response } from 'express';
import { AuthRequest } from '../middlewares/auth.js';
import { Agendamento, Cliente, Servico, Profissional } from '../models/index.js';

export const agendamentoController = {
  async criar(req: Request, res: Response) {
    try {
      const {
        profissionalId,
        servicoId,
        data,
        horaInicio,
        horaFim,
        clienteNome,
        clienteTelefone,
        clienteEmail,
      } = req.body;

      let cliente = await Cliente.findOne({ where: { telefone: clienteTelefone } });
      if (!cliente) {
        cliente = await Cliente.create({
          nome: clienteNome,
          telefone: clienteTelefone,
          email: clienteEmail || null,
        });
      }

      const agendamento = await Agendamento.create({
        profissionalId,
        clienteId: cliente.id,
        servicoId,
        data,
        horaInicio,
        horaFim,
        status: 'confirmado',
      });

      return res.status(201).json({ agendamento, cliente });
    } catch (error: any) {
      return res.status(400).json({ erro: error.message });
    }
  },

  async listarAgenda(req: AuthRequest, res: Response) {
    try {
      const { data } = req.query;
      const where: any = { profissionalId: req.profissionalId };
      if (data) where.data = String(data);

      const agendamentos = await Agendamento.findAll({
        where,
        include: [
          { model: Cliente, as: 'cliente' },
          { model: Servico, as: 'servico' },
          { model: Profissional, as: 'profissional', attributes: ['id', 'nome', 'slug'] },
        ],
        order: [['data', 'ASC'], ['horaInicio', 'ASC']],
      });

      return res.json(agendamentos);
    } catch (error: any) {
      return res.status(500).json({ erro: error.message });
    }
  },

  async atualizarStatus(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const { status } = req.body;

    const agendamento = await Agendamento.findOne({
      where: { id, profissionalId: req.profissionalId },
    });
    if (!agendamento) return res.status(404).json({ erro: 'Agendamento não encontrado' });

    agendamento.status = status;
    await agendamento.save();
    return res.json(agendamento);
  },
};
