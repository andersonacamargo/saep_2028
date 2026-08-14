-- =====================================================================
-- 01_base.sql
-- Sistema base da locadora de veiculos: cliente, categoria e veiculo.
-- Este e o "sistema ja existente" citado no caderno de prova — o
-- estudante deve evoluir este projeto com o Modulo de Gestao de Estoque
-- da Frota, sem alterar o que ja esta aqui.
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS cliente (
    id                      SERIAL PRIMARY KEY,
    nome                    VARCHAR(120) NOT NULL,
    cpf_criptografado       BYTEA NOT NULL,
    telefone_criptografado  BYTEA NOT NULL,
    endereco_criptografado  BYTEA NOT NULL,
    email                   VARCHAR(120),
    criado_em               TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS categoria (
    id              SERIAL PRIMARY KEY,
    nome            VARCHAR(60) NOT NULL,
    descricao       VARCHAR(200),
    estoque_minimo  INTEGER NOT NULL DEFAULT 0,
    criado_em       TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS veiculo (
    id            SERIAL PRIMARY KEY,
    categoria_id  INTEGER NOT NULL REFERENCES categoria(id),
    placa         VARCHAR(10) NOT NULL UNIQUE,
    marca         VARCHAR(60) NOT NULL,
    modelo        VARCHAR(60) NOT NULL,
    ano           INTEGER NOT NULL,
    cor           VARCHAR(30) NOT NULL,
    criado_em     TIMESTAMP NOT NULL DEFAULT now()
);

-- Chave usada apenas para popular a carga inicial local. Em producao a
-- chave real vem de CLIENTE_CRYPTO_KEY (variavel de ambiente).
-- Carga inicial: clientes (dados sensiveis criptografados via pgcrypto)
INSERT INTO cliente (nome, cpf_criptografado, telefone_criptografado, endereco_criptografado, email)
VALUES
  ('Joao Pereira da Silva', pgp_sym_encrypt('111.111.111-11', 'troque-esta-chave-em-producao'),
   pgp_sym_encrypt('(11) 91111-1111', 'troque-esta-chave-em-producao'),
   pgp_sym_encrypt('Rua das Flores, 100 - Sao Paulo/SP', 'troque-esta-chave-em-producao'),
   'joao.silva@example.com'),
  ('Maria Oliveira Santos', pgp_sym_encrypt('222.222.222-22', 'troque-esta-chave-em-producao'),
   pgp_sym_encrypt('(11) 92222-2222', 'troque-esta-chave-em-producao'),
   pgp_sym_encrypt('Av. Paulista, 900 - Sao Paulo/SP', 'troque-esta-chave-em-producao'),
   'maria.santos@example.com'),
  ('Carlos Eduardo Souza', pgp_sym_encrypt('333.333.333-33', 'troque-esta-chave-em-producao'),
   pgp_sym_encrypt('(11) 93333-3333', 'troque-esta-chave-em-producao'),
   pgp_sym_encrypt('Rua Augusta, 500 - Sao Paulo/SP', 'troque-esta-chave-em-producao'),
   NULL);

-- Carga inicial: categorias (com estoque minimo)
INSERT INTO categoria (id, nome, descricao, estoque_minimo) VALUES
  (1, 'Economico', 'Veiculos compactos, categoria de entrada', 1),
  (2, 'Executivo', 'Sedans de media/alta gama', 2),
  (3, 'SUV', 'Utilitarios esportivos', 1);
SELECT setval('categoria_id_seq', 3, true);

-- Carga inicial: veiculos da frota
INSERT INTO veiculo (id, categoria_id, placa, marca, modelo, ano, cor) VALUES
  (1, 1, 'ONX1A23', 'Chevrolet', 'Onix', 2022, 'Prata'),
  (2, 1, 'HBB2B34', 'Hyundai', 'HB20', 2023, 'Branco'),
  (3, 1, 'MOB3C45', 'Fiat', 'Mobi', 2021, 'Vermelho'),
  (4, 2, 'COR4D56', 'Toyota', 'Corolla', 2023, 'Preto'),
  (5, 2, 'CIV5E67', 'Honda', 'Civic', 2022, 'Cinza'),
  (6, 3, 'COM6F78', 'Jeep', 'Compass', 2023, 'Branco'),
  (7, 3, 'TRA7G89', 'Chevrolet', 'Tracker', 2022, 'Prata');
SELECT setval('veiculo_id_seq', 7, true);
