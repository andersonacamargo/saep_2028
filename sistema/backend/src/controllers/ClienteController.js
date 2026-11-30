import sequelize from "../database/database.js";
import Cliente from "../models/Cliente.js";

class ClienteController {
  listar = async (_req, res) => {
    try {
      const cryptoKey = process.env.CLIENTE_CRYPTO_KEY;
      const clientes = await sequelize.query(
        `SELECT id, nome,
                pgp_sym_decrypt(cpf_criptografado, :cryptoKey) AS cpf,
                pgp_sym_decrypt(telefone_criptografado, :cryptoKey) AS telefone,
                pgp_sym_decrypt(endereco_criptografado, :cryptoKey) AS endereco,
                email, criado_em AS "criadoEm"
         FROM cliente
         ORDER BY nome`,
        {
          replacements: { cryptoKey },
          type: sequelize.QueryTypes.SELECT,
        }
      );
      res.json(clientes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  buscarPorId = async (req, res) => {
    try {
      const id = Number(req.params.id);
      const cryptoKey = process.env.CLIENTE_CRYPTO_KEY;
      const clientes = await sequelize.query(
        `SELECT id, nome,
                pgp_sym_decrypt(cpf_criptografado, :cryptoKey) AS cpf,
                pgp_sym_decrypt(telefone_criptografado, :cryptoKey) AS telefone,
                pgp_sym_decrypt(endereco_criptografado, :cryptoKey) AS endereco,
                email, criado_em AS "criadoEm"
         FROM cliente WHERE id = :id`,
        {
          replacements: { id, cryptoKey },
          type: sequelize.QueryTypes.SELECT,
        }
      );

      if (!clientes || clientes.length === 0) {
        return res.status(404).json({ erro: "Cliente nao encontrado" });
      }
      res.json(clientes[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  /** DTO sem dados sensiveis, para uso por outros modulos (LGPD). */
  listarResumo = async (_req, res) => {
    try {
      const clientes = await Cliente.findAll({
        attributes: ["id", "nome"],
        order: [["nome", "ASC"]],
      });
      res.json(clientes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  criar = async (req, res) => {
    try {
      const { nome, cpf, telefone, endereco, email } = req.body;
      if (!nome?.trim()) {
        return res.status(400).json({ erro: "Nome do cliente e obrigatorio" });
      }
      const cryptoKey = process.env.CLIENTE_CRYPTO_KEY;
      const resultado = await sequelize.query(
        `INSERT INTO cliente (nome, cpf_criptografado, telefone_criptografado, endereco_criptografado, email)
         VALUES (:nome, pgp_sym_encrypt(:cpf, :cryptoKey), pgp_sym_encrypt(:telefone, :cryptoKey), pgp_sym_encrypt(:endereco, :cryptoKey), :email)
         RETURNING id, nome, email, criado_em AS "criadoEm"`,
        {
          replacements: { nome, cpf, telefone, endereco, email: email || null, cryptoKey },
          type: sequelize.QueryTypes.INSERT,
        }
      );
      
      const linhas = resultado[0] || resultado;
      const row = Array.isArray(linhas) ? linhas[0] : linhas;
      
      res.status(201).json({
        id: row.id,
        nome,
        cpf,
        telefone,
        endereco,
        email: email || null,
        criadoEm: row.criadoEm,
      });
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  };
}

export default ClienteController;