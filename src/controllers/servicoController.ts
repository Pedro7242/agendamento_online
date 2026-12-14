import { Response } from 'express';
import { AuthRequest } from '../middlewares/auth.js';
import { Servico } from '../models/index.js';

export const servicoController = {
  async listarMeus(req: AuthRequest, res: Response) {
    const servicos = await Servico.findAll({ where: { profissionalId: req.profissionalId } });
    return res.json(servicos);
  },

  async criar(req: AuthRequest, res: Response) {
    try {
      const { nome, duracaoMinutos, preco } = req.body;
      const servico = await Servico.create({
        profissionalId: req.profissionalId,
        nome,
        duracaoMinutos,
        preco,
      });
      return res.status(201).json(servico);
    } catch (error: any) {
      return res.status(400).json({ erro: error.message });
    }
  },

  async atualizar(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const servico = await Servico.findOne({ where: { id, profissionalId: req.profissionalId } });
    if (!servico) return res.status(404).json({ erro: 'Serviço não encontrado' });

    await servico.update(req.body);
    return res.json(servico);
  },

  async deletar(req: AuthRequest, res: Response) {
    const { id } = req.params;
    const deletado = await Servico.destroy({ where: { id, profissionalId: req.profissionalId } });
    if (!deletado) return res.status(404).json({ erro: 'Serviço não encontrado' });
    return res.status(204).send();
  },
};
