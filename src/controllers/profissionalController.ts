import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Profissional, Servico, Disponibilidade } from '../models/index.js';

export const profissionalController = {
  async registrar(req: Request, res: Response) {
    try {
      const { nome, email, senha, telefone, slug, plano } = req.body;
      const senhaHash = await bcrypt.hash(senha, 10);

      const profissional = await Profissional.create({
        nome,
        email,
        senhaHash,
        telefone,
        slug,
        plano: plano || 'gratuito',
      });

      return res.status(201).json({
        id: profissional.id,
        nome: profissional.nome,
        email: profissional.email,
        slug: profissional.slug,
        plano: profissional.plano,
      });
    } catch (error: any) {
      return res.status(400).json({ erro: error.message });
    }
  },

  async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;
      const profissional = await Profissional.findOne({ where: { email } });

      if (!profissional || !(await bcrypt.compare(senha, profissional.senhaHash))) {
        return res.status(401).json({ erro: 'Email ou senha inválidos' });
      }

      const token = jwt.sign(
        { id: profissional.id },
        process.env.JWT_SECRET || 'segredo_dev',
        { expiresIn: '7d' }
      );

      return res.json({
        token,
        profissional: {
          id: profissional.id,
          nome: profissional.nome,
          email: profissional.email,
          slug: profissional.slug,
        },
      });
    } catch (error: any) {
      return res.status(500).json({ erro: error.message });
    }
  },

  async buscarPorSlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const profissional = await Profissional.findOne({
        where: { slug },
        attributes: ['id', 'nome', 'telefone', 'slug', 'plano'],
        include: [
          { model: Servico, as: 'servicos', where: { ativo: true }, required: false },
          { model: Disponibilidade, as: 'disponibilidades', required: false },
        ],
      });

      if (!profissional) return res.status(404).json({ erro: 'Profissional não encontrado' });
      return res.json(profissional);
    } catch (error: any) {
      return res.status(500).json({ erro: error.message });
    }
  },
};
