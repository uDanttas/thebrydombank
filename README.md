# BryDom Bank - Projeto Completo (Frontend + Backend + Bots)

Estrutura gerada automaticamente pelo assistente.

## O que tem aqui
- backend/ : Node.js + Express + Mongoose + bot manager (24/7)
- frontend/: React + Vite (Client + Master dashboards)

## Como usar (resumo)
1. Crie um cluster no MongoDB Atlas e copie a MONGO_URI.
2. No backend, copie `.env.example` para `.env` e preencha `MONGO_URI` e `JWT_SECRET`.
3. Instale dependências:
   - Backend: `cd backend && npm install`
   - Frontend: `cd frontend && npm install`
4. Rodar:
   - Backend: `cd backend && npm run dev` (usa nodemon) ou `npm start`
   - Frontend: `cd frontend && npm run dev`
5. Deploy:
   - Backend: Railway / Render / VPS (processos 24/7)
   - Frontend: Vercel / Netlify (apontar para o backend)

**Aviso:** Os bots aqui implementados executam lógica contínua no backend via setInterval.
Use esta base como sistema real; NÃO há funcionalidades de pagamento integradas (PIX) neste scaffold.
