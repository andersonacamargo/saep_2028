import Database from "../database/Database";
import { Categoria } from "../model/Categoria";

class CategoriaDAO {
  private db = Database.getInstance();

  async listar(): Promise<Categoria[]> {
    const result = await this.db.query(
      `SELECT id, nome, descricao, estoque_minimo, criado_em
       FROM categoria ORDER BY nome`
    );
    return result.rows.map((row) => this.mapRow(row));
  }

  async buscarPorId(id: number): Promise<Categoria | null> {
    const result = await this.db.query(
      `SELECT id, nome, descricao, estoque_minimo, criado_em
       FROM categoria WHERE id = $1`,
      [id]
    );
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async criar(dados: Omit<Categoria, "id" | "criadoEm">): Promise<Categoria> {
    const result = await this.db.query(
      `INSERT INTO categoria (nome, descricao, estoque_minimo)
       VALUES ($1, $2, $3)
       RETURNING id, nome, descricao, estoque_minimo, criado_em`,
      [dados.nome, dados.descricao, dados.estoqueMinimo]
    );
    return this.mapRow(result.rows[0]);
  }

  private mapRow(row: any): Categoria {
    return {
      id: row.id,
      nome: row.nome,
      descricao: row.descricao,
      estoqueMinimo: row.estoque_minimo,
      criadoEm: row.criado_em,
    };
  }
}

export default CategoriaDAO;
