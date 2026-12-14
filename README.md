# API Agendamento Online (Node.js + Express + Sequelize + PostgreSQL Neon + Vercel)

API desenvolvida para sistema de agendamento online de profissionais autônomos, migrada para Sequelize + PostgreSQL (Neon) e configurada para deploy Serverless na Vercel.

## Entidades e Relacionamentos
1. **Profissional (`profissionais`)**: Possui vários Serviços (`1:N`), Disponibilidades (`1:N`) e Agendamentos (`1:N`).
2. **Servico (`servicos`)**: Pertence a um Profissional (`N:1`) e possui vários Agendamentos (`1:N`).
3. **Disponibilidade (`disponibilidades`)**: Pertence a um Profissional (`N:1`).
4. **Cliente (`clientes`)**: Possui vários Agendamentos (`1:N`).
5. **Agendamento (`agendamentos`)**: Relaciona Profissional, Cliente e Serviço.

## Como rodar localmente
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Renomeie `.env.example` para `.env` e preencha a `DATABASE_URL` do seu banco **Neon** e o `JWT_SECRET`.
3. Inicie o servidor:
   ```bash
   npm run dev
   ```

## Deploy na Vercel
1. Suba este projeto para o seu repositório GitHub.
2. Importe o repositório na **Vercel**.
3. Adicione as variáveis de ambiente `DATABASE_URL` e `JWT_SECRET` nas configurações do projeto na Vercel.
4. Faça o Deploy.

## Equipe:
-Pedro Alberto
-Guilherme Hernandez
-João Gabriel
