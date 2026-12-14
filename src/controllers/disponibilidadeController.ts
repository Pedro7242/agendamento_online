import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.js';
import { Disponibilidade } from '../models/index.js';

export const disponibilidadeController = {
  async listar(req: AuthRequest, res: Response) {
    const lista = await Disponibilidade.findAll({
      where: { profissionalId: req.profissionalId },
      order: [['diaSemana', 'ASC'], ['horaInicio', 'ASC']],
    });
    return res.json(lista);
  },

  async criar(req: AuthRequest, res: Response) {
    try {
      const { diaSemana, horaInicio, horaFim } = req.body;
      const disp = await Disponibilidade.create({
        profissionalId: req.profissionalId,
        diaSemana,
        horaInicio,
        horaFim,
      });
      return res.status(201).json(disp);
    } catch (error: any) {
      return res.status(400).json({ erro: error.message });
    }
  },

  async deletar(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const deletado = await Disponibilidade.destroy({
      where: { id, profissionalId: req.profissionalId },
    });
    if (!deletado) return res.status(404).json({ erro: 'Disponibilidade não encontrada' });
    return res.status(204).send();
  },
};
