import CategoriaDAO from "../dao/CategoriaDAO";
import { Categoria } from "../model/Categoria";

class CategoriaService {
  private dao = new CategoriaDAO();

  listar(): Promise<Categoria[]> {
    return this.dao.listar();
  }

  buscarPorId(id: number): Promise<Categoria | null> {
    return this.dao.buscarPorId(id);
  }

  criar(dados: Omit<Categoria, "id" | "criadoEm">): Promise<Categoria> {
    if (!dados.nome?.trim()) {
      throw new Error("Nome da categoria e obrigatorio");
    }
    if (dados.estoqueMinimo == null || dados.estoqueMinimo < 0) {
      throw new Error("Estoque minimo deve ser um numero maior ou igual a zero");
    }
    return this.dao.criar(dados);
  }
}

export default CategoriaService;
