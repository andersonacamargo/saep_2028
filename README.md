# Sistema da Locadora de Veículos — Projeto Base (Versão JavaScript + Sequelize + Vite React)

Sistema já em funcionamento, com os módulos de **clientes**, **categorias de veículo** e **veículos** (cadastro, edição, exclusão e busca), além da tela principal com menu de navegação.

Este é o ponto de partida para o desafio do caderno de prova: evoluir o sistema com o **Módulo de Gestão de Estoque da Frota**, sem alterar o que já está funcionando aqui.

## Desafio
Desenvolver e Integrar o modulo de Gestão de Estoque da frota, utilizando as tabelas e funcionalidades já disponíveis de cliente Veiculo e frota.
o novo módulo deverá permitir controlar movimentações de estoque como saídas e retornos de locação e devolução com suas respectivas datas e registros.

## Stack

- **Backend**: Node.js + JavaScript (ES Modules) + Express + **Sequelize (ORM)**, arquitetura em padrão MVC (`models` / `controllers` / `routes`), com conexão configurada em `src/database/database.js`.
- **Frontend**: React + JavaScript (Vite + JSX), consumindo a API REST do backend através de proxy local.
- **Banco de dados**: PostgreSQL, com extensão `pgcrypto` para proteção de dados sensíveis do cliente (`cpf`, `telefone`, `endereco` — armazenados criptografados).

## Estrutura

```
sistema/
├── backend/     # API REST em MVC (Express + Sequelize)
│   ├── src/
│   │   ├── controllers/   # Regras de negócio e endpoints
│   │   ├── database/      # Conexão Sequelize (PostgreSQL)
│   │   ├── models/        # Modelos Sequelize (Cliente, Categoria, Veiculo)
│   │   ├── routes/        # Rotas Express (/clientes, /categorias, /veiculos)
│   │   └── server.js      # Ponto de entrada do servidor
│   └── package.json
├── frontend/    # Telas React em JSX (Vite)
│   ├── src/
│   │   ├── api/           # Clientes HTTP (fetch) para a API
│   │   ├── components/    # Componentes reutilizáveis (Menu, etc.)
│   │   ├── pages/         # Telas (Home, Clientes, Categorias, Veículos)
│   │   ├── App.jsx        # Rotas do frontend (react-router-dom)
│   │   └── main.jsx       # Entrada Vite/React
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── database/    # Script de criação e carga inicial
    └── 01_base.sql
```

## Como executar

### 1. Banco de dados (requer PostgreSQL acessível)
```bash
psql -h localhost -U postgres -d locadora -f sistema/database/01_base.sql
```

### 2. Backend (Express + Sequelize)
```bash
cd sistema/backend
# Crie o .env a partir do exemplo (ajuste usuário/senha se necessário):
copy .env.example .env     # Windows
# ou: cp .env.example .env # Linux/Mac

npm install
npm run dev                # Roda com nodemon em http://localhost:3001
```

### 3. Frontend (Vite + React)
```bash
cd sistema/frontend
npm install
npm run dev                # Roda o Vite em http://localhost:5173 (proxy /api -> :3001)
```

## Tabelas já existentes

| Tabela | Descrição |
|---|---|
| `cliente` | Clientes da locadora. Campos sensíveis (`cpf`, `telefone`, `endereco`) armazenados criptografados via `pgcrypto`. |
| `categoria` | Categorias de veículo, com `estoque_minimo` (quantidade mínima de veículos disponíveis esperada para a categoria). |
| `veiculo` | Veículos da frota, vinculados a uma `categoria`. |
