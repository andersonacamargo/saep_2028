import Database from "../database/Database";
import { Veiculo, VeiculoComCategoria } from "../model/Veiculo";

class VeiculoDAO {
  private db = Database.getInstance();

  async listar(termo?: string): Promise<VeiculoComCategoria[]> {
    const params: unknown[] = [];
    let where = "";
    if (termo) {
      params.push(`%${termo}%`);
      where = `WHERE v.placa ILIKE $1 OR v.modelo ILIKE $1 OR v.marca ILIKE $1 OR c.nome ILIKE $1`;
    }
    const result = await this.db.query(
      `SELECT v.id, v.categoria_id, v.placa, v.marca, v.modelo, v.ano, v.cor, v.criado_em,
              c.nome AS categoria_nome
       FROM veiculo v
       JOIN categoria c ON c.id = v.categoria_id
       ${where}
       ORDER BY v.placa`,
      params
    );
    return result.rows.map((row) => this.mapRow(row));
  }

  async buscarPorId(id: number): Promise<VeiculoComCategoria | null> {
    const result = await this.db.query(
      `SELECT v.id, v.categoria_id, v.placa, v.marca, v.modelo, v.ano, v.cor, v.criado_em,
              c.nome AS categoria_nome
       FROM veiculo v
       JOIN categoria c ON c.id = v.categoria_id
       WHERE v.id = $1`,
      [id]
    );
    return result.rows[0] ? this.mapRow(result.rows[0]) : null;
  }

  async criar(dados: Omit<Veiculo, "id" | "criadoEm">): Promise<Veiculo> {
    const result = await this.db.query(
      `INSERT INTO veiculo (categoria_id, placa, marca, modelo, ano, cor)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, categoria_id, placa, marca, modelo, ano, cor, criado_em`,
      [dados.categoriaId, dados.placa, dados.marca, dados.modelo, dados.ano, dados.cor]
    );
    return this.mapVeiculo(result.rows[0]);
  }

  async atualizar(id: number, dados: Omit<Veiculo, "id" | "criadoEm">): Promise<Veiculo | null> {
    const result = await this.db.query(
      `UPDATE veiculo SET categoria_id=$1, placa=$2, marca=$3, modelo=$4, ano=$5, cor=$6
       WHERE id=$7
       RETURNING id, categoria_id, placa, marca, modelo, ano, cor, criado_em`,
      [dados.categoriaId, dados.placa, dados.marca, dados.modelo, dados.ano, dados.cor, id]
    );
    return result.rows[0] ? this.mapVeiculo(result.rows[0]) : null;
  }

  async excluir(id: number): Promise<boolean> {
    const result = await this.db.query(`DELETE FROM veiculo WHERE id = $1`, [id]);
    return (result.rowCount ?? 0) > 0;
  }

  private mapRow(row: any): VeiculoComCategoria {
    return { ...this.mapVeiculo(row), categoriaNome: row.categoria_nome };
  }

  private mapVeiculo(row: any): Veiculo {
    return {
      id: row.id,
      categoriaId: row.categoria_id,
      placa: row.placa,
      marca: row.marca,
      modelo: row.modelo,
      ano: row.ano,
      cor: row.cor,
      criadoEm: row.criado_em,
    };
  }
}

export default VeiculoDAO;
