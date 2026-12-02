-- =========================================
-- BANCO DE DADOS DO PROJETO CRUD DE ALUNOS
-- =========================================
-- 1) Abra o MySQL Workbench (ou outro cliente MySQL)
-- 2) Execute este script para criar o banco e a tabela

-- Cria o banco de dados (se ainda não existir)
CREATE DATABASE IF NOT EXISTS escola_db;

-- Seleciona o banco para usar nos comandos abaixo
USE escola_db;

-- Cria a tabela de alunos
CREATE TABLE IF NOT EXISTS alunos (
    id INT NOT NULL AUTO_INCREMENT,           -- Identificador único (gerado automaticamente)
    nome VARCHAR(80) NOT NULL,                -- Nome do aluno (obrigatório)
    cpf CHAR(11) NOT NULL,                    -- CPF com 11 números (obrigatório)
    cep CHAR(8) DEFAULT NULL,                 -- CEP (opcional)
    uf CHAR(2) DEFAULT NULL,                  -- Estado, ex: SP (opcional)
    rua VARCHAR(120) DEFAULT NULL,            -- Rua (opcional)
    numero INT DEFAULT NULL,                  -- Número (opcional)
    complemento VARCHAR(120) DEFAULT NULL,    -- Complemento (opcional)
    create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,                 -- Data de criação
    update_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, -- Data de atualização
    PRIMARY KEY (id)                          -- Define "id" como chave primária
);
