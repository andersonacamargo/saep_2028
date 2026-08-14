import Database from "../database/Database";
import { Cliente, ClienteResumo } from "../model/Cliente";

/**
 * Unica classe autorizada a ler/escrever a tabela `cliente`, incluindo os
 * campos criptografados.
 */
class ClienteDAO {
  private db = Database.getInstance();

  async listar(): Promise<Cliente[]> {
    const cryptoKey = process.env.CLIENTE_CRYPTO_KEY;
    const result = await this.db.query(
      `SELECT id, nome,
              pgp_sym_decrypt(cpf_criptografado, $1) AS cpf,
              pgp_sym_decrypt(telefone_criptografado, $1) AS telefone,
              pgp_sym_decrypt(endereco_criptografado, $1) AS endereco,
              email, criado_em
       FROM cliente
       ORDER BY nome`,
      [cryptoKey]
    );
    return result.rows.map((row) => this.mapRow(row));
  }

  async buscarPorId(id: number): Promise<Cliente | null> {
    const cryptoKey = process.env.CLIENTE_CRYPTO_KEY;
    const result = await this.db.query(
      `SELECT id, nome,
              pgp_sym_decrypt(cpf_criptografado, $2) AS cpf,
              pgp_sym_decrypt(telefone_criptografado, $2) AS telefone,
              pgp_sym_decrypt(endereco_criptografado, $2) AS endereco,
              email, criado_em
       FROM cliente WHERE id = $1`,
      [id, cryptoKey]
    );
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async criar(dados: Omit<Cliente, "id" | "criadoEm">): Promise<Cliente> {
    const cryptoKey = process.env.CLIENTE_CRYPTO_KEY;
    const result = await this.db.query(
      `INSERT INTO cliente (nome, cpf_criptografado, telefone_criptografado, endereco_criptografado, email)
       VALUES ($1, pgp_sym_encrypt($2, $6), pgp_sym_encrypt($3, $6), pgp_sym_encrypt($4, $6), $5)
       RETURNING id, nome, email, criado_em`,
      [dados.nome, dados.cpf, dados.telefone, dados.endereco, dados.email, cryptoKey]
    );
    const row = result.rows[0];
    return { ...dados, id: row.id, criadoEm: row.criado_em };
  }

  /** DTO sem dados sensiveis, para uso por outros modulos (LGPD). */
  async listarResumo(): Promise<ClienteResumo[]> {
    const result = await this.db.query(
      `SELECT id, nome FROM cliente ORDER BY nome`
    );
    return result.rows;
  }

  async buscarResumoPorId(id: number): Promise<ClienteResumo | null> {
    const result = await this.db.query(
      `SELECT id, nome FROM cliente WHERE id = $1`,
      [id]
    );
    return result.rows[0] ?? null;
  }

  private mapRow(row: any): Cliente {
    return {
      id: row.id,
      nome: row.nome,
      cpf: row.cpf,
      telefone: row.telefone,
      endereco: row.endereco,
      email: row.email,
      criadoEm: row.criado_em,
    };
  }
}

export default ClienteDAO;
