# API de Agendamento Online

API RESTful desenvolvida em **Node.js**, **Express**, **TypeScript** e **Sequelize**, conectada a um banco de dados **PostgreSQL** hospedado na nuvem via **Neon** e disponibilizada em produção na **Vercel**.

---

## Links do Projeto

- **Repositório GitHub:** https://github.com/Pedro7242/agendamento_online
- **API em Produção (Vercel):** https://agendamento-online-blond.vercel.app/api

---

## Tecnologias Utilizadas

- **Runtime:** Node.js (`>= 20.19`)
- **Framework Web:** Express 5
- **Linguagem:** TypeScript
- **ORM:** Sequelize
- **Banco de Dados:** PostgreSQL (hospedado no **Neon**)
- **Autenticação & Segurança:** JSON Web Token (JWT) e Bcryptjs
- **Hospedagem / Deploy:** Vercel (Serverless Functions)

---

## Modelagem de Dados e Relacionamentos

O banco de dados possui **5 entidades** relacionadas entre si:

1. **`Profissional` (`profissionais`)**: Armazena os dados cadastrais, credenciais de acesso e identificador único (`slug`) do profissional autônomo.
   - Possui relacionamento `1:N` com `Servico`, `Disponibilidade` e `Agendamento` (`onDelete: CASCADE`).
2. **`Servico` (`servicos`)**: Catálogo de serviços oferecidos por cada profissional (nome, duração em minutos, preço e status ativo).
   - Pertence a um `Profissional` (`N:1`) e possui relacionamento `1:N` com `Agendamento`.
3. **`Disponibilidade` (`disponibilidades`)**: Dias da semana e faixas de horário em que o profissional atende.
   - Pertence a um `Profissional` (`N:1`).
4. **`Cliente` (`clientes`)**: Registro dos clientes que realizam agendamentos (nome, telefone e e-mail).
   - Possui relacionamento `1:N` com `Agendamento` (`onDelete: CASCADE`).
5. **`Agendamento` (`agendamentos`)**: Entidade associativa que registra a reserva de um `Servico` realizado por um `Cliente` com um `Profissional` em determinada data e horário.

---

## Como Executar o Projeto Localmente

### 1. Pré-requisitos
- [Node.js](https://nodejs.org/) (versão 20 ou superior) instalado.
- Uma instância de banco PostgreSQL criada no [Neon](https://neon.tech).

### 2. Clonar o Repositório e Instalar Dependências
```bash
git clone [https://github.com/Pedro7242/agendamento_online.git](https://github.com/Pedro7242/agendamento_online.git)
cd agendamento_online
npm install
```

### 3. Configurar as Variáveis de Ambiente
Renomeie o arquivo `.env.example` para `.env` na raiz do projeto e preencha com a sua *Connection String* do Neon:

```env
DATABASE_URL=postgresql://usuario:senha@ep-seu-projeto.us-east-2.aws.neon.tech/neondb?sslmode=require
PORT=3000
JWT_SECRET=sua_chave_secreta_aqui
```

### 4. Iniciar o Servidor
```bash
npm run dev
```
