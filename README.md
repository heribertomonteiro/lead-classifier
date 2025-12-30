# Lead Classifier

Monorepo com dois projetos principais:

- **lead-classifier-api**: API REST em NestJS para cadastro e classificação de leads.
- **leads-frontend**: Frontend em React (Vite) para consumir a API e gerenciar leads.

## Tecnologias

- Backend: NestJS, TypeORM, MySQL, JWT, class-validator, class-transformer
- Frontend: React, Vite
- Infra: variáveis de ambiente (.env) para banco de dados, JWT, porta da API e CORS

## Como rodar o backend

```bash
cd lead-classifier-api
npm install
npm run start:dev
```

A API sobe por padrão em `http://localhost:3000` (configurável via `.env`).

## Como rodar o frontend

```bash
cd leads-frontend
npm install
npm run dev
```

O frontend sobe por padrão em `http://localhost:5173`.

