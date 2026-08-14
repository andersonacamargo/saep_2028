import ClienteDAO from "../dao/ClienteDAO";
import { Cliente, ClienteResumo } from "../model/Cliente";

class ClienteService {
  private dao = new ClienteDAO();

  listar(): Promise<Cliente[]> {
    return this.dao.listar();
  }

  listarResumo(): Promise<ClienteResumo[]> {
    return this.dao.listarResumo();
  }

  buscarPorId(id: number): Promise<Cliente | null> {
    return this.dao.buscarPorId(id);
  }

  criar(dados: Omit<Cliente, "id" | "criadoEm">): Promise<Cliente> {
    if (!dados.nome?.trim()) {
      throw new Error("Nome do cliente e obrigatorio");
    }
    return this.dao.criar(dados);
  }
}

export default ClienteService;
