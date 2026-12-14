import { Router } from 'express';
import { profissionalController } from '../controllers/profissionalController.js';
import { servicoController } from '../controllers/servicoController.js';
import { disponibilidadeController } from '../controllers/disponibilidadeController.js';
import { agendamentoController } from '../controllers/agendamentoController.js';
import { autenticar } from '../middlewares/auth.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ status: 'API Agendamento Online (Sequelize + Neon + Vercel) rodando!' });
});

// Profissionais
router.post('/auth/registrar', profissionalController.registrar);
router.post('/auth/login', profissionalController.login);
router.get('/profissionais/:slug', profissionalController.buscarPorSlug);

// Serviços
router.get('/servicos', autenticar, servicoController.listarMeus);
router.post('/servicos', autenticar, servicoController.criar);
router.put('/servicos/:id', autenticar, servicoController.atualizar);
router.delete('/servicos/:id', autenticar, servicoController.deletar);

// Disponibilidades
router.get('/disponibilidades', autenticar, disponibilidadeController.listar);
router.post('/disponibilidades', autenticar, disponibilidadeController.criar);
router.delete('/disponibilidades/:id', autenticar, disponibilidadeController.deletar);

// Agendamentos
router.post('/agendamentos', agendamentoController.criar);
router.get('/agendamentos', autenticar, agendamentoController.listarAgenda);
router.patch('/agendamentos/:id/status', autenticar, agendamentoController.atualizarStatus);

export default router;
