# Sistema da Locadora de Veiculos — Projeto Base

Sistema já em funcionamento, com os módulos de **clientes**, **categorias
de veículo** e **veículos** (cadastro, edição, exclusão e busca), além da
tela principal com menu de navegação.

Este é o ponto de partida para o desafio do caderno de prova: evoluir o
sistema com o **Módulo de Gestão de Estoque da Frota**, sem alterar o
que já está funcionando aqui.

## Stack

- Backend: Node.js + TypeScript + Express, arquitetura em camadas
  (`model` / `dao` / `service` / `controller` / `routes`), conexão única
  com o banco em `database/Database.ts`.
- Frontend: React + TypeScript (Vite), consumindo a API REST do backend.
- Banco de dados: PostgreSQL, com `pgcrypto` para os campos sensíveis do
  cliente (`cpf`, `telefone`, `endereco` — armazenados criptografados).

## Estrutura

```
sistema/
├── backend/     # API REST em camadas
├── frontend/    # Telas React (tela principal + clientes/categorias/veiculos)
└── database/    # Script de criação e carga inicial (01_base.sql)
```

## Como executar

```bash
# 1. Banco de dados (requer PostgreSQL acessível)
psql -h localhost -U postgres -d locadora -f sistema/database/01_base.sql

# 2. Backend
cd sistema/backend
cp .env.example .env   # ajuste host/usuario/senha/porta do Postgres
npm install
npm run dev             # http://localhost:3001

# 3. Frontend
cd sistema/frontend
npm install
npm run dev              # http://localhost:5173 (proxy /api -> :3001)
```

## Tabelas já existentes

| Tabela | Descrição |
|---|---|
| `cliente` | Clientes da locadora. Campos sensíveis (`cpf`, `telefone`, `endereco`) armazenados criptografados. |
| `categoria` | Categorias de veículo, com `estoque_minimo` (quantidade mínima de veículos disponíveis esperada para a categoria). |
| `veiculo` | Veículos da frota, vinculados a uma `categoria`. |
