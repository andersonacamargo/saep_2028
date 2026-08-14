import VeiculoDAO from "../dao/VeiculoDAO";
import { Veiculo, VeiculoComCategoria } from "../model/Veiculo";

class VeiculoService {
  private dao = new VeiculoDAO();

  listar(termo?: string): Promise<VeiculoComCategoria[]> {
    return this.dao.listar(termo);
  }

  buscarPorId(id: number): Promise<VeiculoComCategoria | null> {
    return this.dao.buscarPorId(id);
  }

  criar(dados: Omit<Veiculo, "id" | "criadoEm">): Promise<Veiculo> {
    if (!dados.placa?.trim()) {
      throw new Error("Placa e obrigatoria");
    }
    return this.dao.criar(dados);
  }

  atualizar(id: number, dados: Omit<Veiculo, "id" | "criadoEm">): Promise<Veiculo | null> {
    return this.dao.atualizar(id, dados);
  }

  excluir(id: number): Promise<boolean> {
    return this.dao.excluir(id);
  }
}

export default VeiculoService;
