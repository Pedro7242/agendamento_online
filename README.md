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


## Equipe:
-Pedro Alberto
-Guilherme Hernandez
-João Gabriel
