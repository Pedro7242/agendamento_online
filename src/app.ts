import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';
import { sequelize } from './models/index.js';

const app = express();
app.use(cors());
app.use(express.json());

let isSynced = false;
app.use(async (_req, _res, next) => {
  if (!isSynced) {
    try {
      await sequelize.sync({ alter: true });
      isSynced = true;
    } catch (err) {
      console.error('Erro ao sincronizar tabelas no Neon:', err);
    }
  }
  next();
});

app.use('/api', routes);

export default app;
