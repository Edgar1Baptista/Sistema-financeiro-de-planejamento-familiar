-- ============================================================
--  SFPF — Sistema Financeiro de Planeamento Familiar
--  Base de Dados MySQL 8.0
--  Grupo 15 · ISPMA · Arquitectura e Modelagem de Sistemas
-- ============================================================

CREATE DATABASE IF NOT EXISTS sfpf
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sfpf;

-- ------------------------------------------------------------
-- FAMILIA
-- ------------------------------------------------------------
CREATE TABLE familia (
    id            BIGINT       AUTO_INCREMENT PRIMARY KEY,
    nome_familia  VARCHAR(150) NOT NULL,
    moeda_padrao  VARCHAR(10)  NOT NULL DEFAULT 'AOA',
    data_criacao  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ------------------------------------------------------------
-- UTILIZADOR
-- ------------------------------------------------------------
CREATE TABLE utilizador (
    id          BIGINT       AUTO_INCREMENT PRIMARY KEY,
    nome        VARCHAR(120) NOT NULL,
    email       VARCHAR(120) NOT NULL UNIQUE,
    senha_hash  VARCHAR(255) NOT NULL,
    perfil      ENUM('ADMIN','MEMBRO','CONVIDADO') NOT NULL DEFAULT 'MEMBRO',
    ativo       BOOLEAN      NOT NULL DEFAULT TRUE,
    criado_em   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    id_familia  BIGINT       NOT NULL,
    CONSTRAINT fk_utilizador_familia
        FOREIGN KEY (id_familia) REFERENCES familia(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- CATEGORIA
-- ------------------------------------------------------------
CREATE TABLE categoria (
    id          BIGINT       AUTO_INCREMENT PRIMARY KEY,
    nome        VARCHAR(80)  NOT NULL,
    tipo        ENUM('RECEITA','DESPESA') NOT NULL,
    icone       VARCHAR(60)  DEFAULT 'tag',
    id_familia  BIGINT       NOT NULL,
    CONSTRAINT fk_categoria_familia
        FOREIGN KEY (id_familia) REFERENCES familia(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- CONTA
-- ------------------------------------------------------------
CREATE TABLE conta (
    id            BIGINT        AUTO_INCREMENT PRIMARY KEY,
    nome_conta    VARCHAR(120)  NOT NULL,
    tipo          ENUM('BANCARIA','DINHEIRO','DIGITAL') NOT NULL,
    saldo_atual   DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    id_utilizador BIGINT        NOT NULL,
    CONSTRAINT fk_conta_utilizador
        FOREIGN KEY (id_utilizador) REFERENCES utilizador(id) ON DELETE CASCADE
);

-- ------------------------------------------------------------
-- TRANSACAO
-- ------------------------------------------------------------
CREATE TABLE transacao (
    id            BIGINT        AUTO_INCREMENT PRIMARY KEY,
    descricao     VARCHAR(255)  NOT NULL,
    valor         DECIMAL(15,2) NOT NULL CHECK (valor > 0),
    tipo          ENUM('RECEITA','DESPESA') NOT NULL,
    data          DATE          NOT NULL,
    id_categoria  BIGINT        NOT NULL,
    id_conta      BIGINT        NOT NULL,
    id_utilizador BIGINT        NOT NULL,
    criado_em     DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_tx_categoria   FOREIGN KEY (id_categoria)  REFERENCES categoria(id),
    CONSTRAINT fk_tx_conta       FOREIGN KEY (id_conta)      REFERENCES conta(id),
    CONSTRAINT fk_tx_utilizador  FOREIGN KEY (id_utilizador) REFERENCES utilizador(id)
);

-- ------------------------------------------------------------
-- ORCAMENTO
-- ------------------------------------------------------------
CREATE TABLE orcamento (
    id           BIGINT        AUTO_INCREMENT PRIMARY KEY,
    valor_limite DECIMAL(15,2) NOT NULL CHECK (valor_limite > 0),
    mes          INT       NOT NULL CHECK (mes BETWEEN 1 AND 12),
    ano          INT      NOT NULL,
    id_categoria BIGINT        NOT NULL,
    id_familia   BIGINT        NOT NULL,
    CONSTRAINT uq_orcamento UNIQUE (mes, ano, id_categoria, id_familia),
    CONSTRAINT fk_orc_categoria FOREIGN KEY (id_categoria) REFERENCES categoria(id),
    CONSTRAINT fk_orc_familia   FOREIGN KEY (id_familia)   REFERENCES familia(id)
);

-- ------------------------------------------------------------
-- META_POUPANCA
-- ------------------------------------------------------------
CREATE TABLE meta_poupanca (
    id           BIGINT        AUTO_INCREMENT PRIMARY KEY,
    descricao    VARCHAR(200)  NOT NULL,
    valor_alvo   DECIMAL(15,2) NOT NULL CHECK (valor_alvo > 0),
    valor_atual  DECIMAL(15,2) NOT NULL DEFAULT 0.00,
    data_inicio  DATE          NOT NULL,
    data_fim     DATE          NOT NULL,
    id_familia   BIGINT        NOT NULL,
    CONSTRAINT fk_meta_familia FOREIGN KEY (id_familia) REFERENCES familia(id)
);

-- ------------------------------------------------------------
-- ALERTA
-- ------------------------------------------------------------
CREATE TABLE alerta (
    id            BIGINT        AUTO_INCREMENT PRIMARY KEY,
    mensagem      VARCHAR(300)  NOT NULL,
    tipo          ENUM('ORCAMENTO_80','ORCAMENTO_100','META_CONCLUIDA','INFO') NOT NULL,
    data_envio    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    lido          BOOLEAN       NOT NULL DEFAULT FALSE,
    id_utilizador BIGINT        NOT NULL,
    CONSTRAINT fk_alerta_utilizador FOREIGN KEY (id_utilizador) REFERENCES utilizador(id)
);

-- ============================================================
--  DADOS INICIAIS (seed)
-- ============================================================
INSERT INTO familia (nome_familia, moeda_padrao) VALUES ('Família Afonso', 'AOA');

-- Senha = 'admin123' (bcrypt)
-- Senha de todos os utilizadores: admin123
INSERT INTO utilizador (nome, email, senha_hash, perfil, id_familia) VALUES
('José Afonso',  'jose@sfpf.ao',  '$2a$10$NLiDxSgrWrtlzPixeHZBGu6QeHwAXO0gveFlTAakGrMOvt743FJfe', 'ADMIN',     1),
('Maria Afonso', 'maria@sfpf.ao', '$2a$10$dI4bD56Z8HVaHNv4CTtSt.oMLDGmCku2UKhbF/XjpyVkty5gGdSSK', 'MEMBRO',    1),
('Pedro Afonso', 'pedro@sfpf.ao', '$2a$10$mekfBYwpfjS8XrtyecU1m.zc0eP3vToi7IV42nhBMcnarP9WbHDxy', 'CONVIDADO', 1);

INSERT INTO categoria (nome, tipo, icone, id_familia) VALUES
('Salário',       'RECEITA',  'briefcase',    1),
('Rendas',        'RECEITA',  'home',         1),
('Alimentação',   'DESPESA',  'shopping-cart',1),
('Habitação',     'DESPESA',  'home',         1),
('Transportes',   'DESPESA',  'car',          1),
('Educação',      'DESPESA',  'book',         1),
('Saúde',         'DESPESA',  'heart',        1),
('Lazer',         'DESPESA',  'smile',        1);

INSERT INTO conta (nome_conta, tipo, saldo_atual, id_utilizador) VALUES
('BAI Conta Corrente', 'BANCARIA', 285000.00, 1),
('BPC Poupança',       'BANCARIA', 435000.00, 1),
('M-Pesa',             'DIGITAL',  12550.00,  2),
('Caixa',              'DINHEIRO', 8000.00,   1);

INSERT INTO orcamento (valor_limite, mes, ano, id_categoria, id_familia) VALUES
(90000,  5, 2026, 3, 1),
(60000,  5, 2026, 4, 1),
(25000,  5, 2026, 5, 1),
(40000,  5, 2026, 6, 1),
(45000,  5, 2026, 7, 1),
(30000,  5, 2026, 8, 1);

INSERT INTO transacao (descricao, valor, tipo, data, id_categoria, id_conta, id_utilizador) VALUES
('Salário Maio',          280000, 'RECEITA', '2026-05-05', 1, 1, 1),
('Renda recebida',         70000, 'RECEITA', '2026-05-05', 2, 1, 1),
('Supermercado Shoprite',  45000, 'DESPESA', '2026-05-12', 3, 1, 1),
('Propina escola',         35000, 'DESPESA', '2026-05-10', 6, 1, 1),
('Combustível',            18000, 'DESPESA', '2026-05-15', 5, 3, 2),
('Restaurante Safari',     22000, 'DESPESA', '2026-05-18', 8, 1, 1),
('Farmácia',                8500, 'DESPESA', '2026-05-20', 7, 3, 2),
('Cinema',                 30000, 'DESPESA', '2026-05-22', 8, 1, 1),
('Supermercado Kero',      31500, 'DESPESA', '2026-05-25', 3, 1, 1),
('Internet e telefone',    12000, 'DESPESA', '2026-05-28', 4, 1, 1),
('Consulta médica',        16450, 'DESPESA', '2026-05-29', 7, 1, 1);

INSERT INTO meta_poupanca (descricao, valor_alvo, valor_atual, data_inicio, data_fim, id_familia) VALUES
('Viagem familiar',         200000,  120000, '2026-01-01', '2026-12-31', 1),
('Fundo de emergência',     500000,  310000, '2026-01-01', '2027-06-30', 1),
('Educação universitária', 1200000,   85000, '2026-01-01', '2028-01-01', 1);

INSERT INTO alerta (mensagem, tipo, id_utilizador) VALUES
('Orçamento de Lazer excedido (115%). Gasto: 52.000 Kz / Limite: 45.000 Kz', 'ORCAMENTO_100', 1),
('Orçamento de Alimentação atingiu 85%. Gasto: 76.500 Kz / Limite: 90.000 Kz', 'ORCAMENTO_80', 1);
