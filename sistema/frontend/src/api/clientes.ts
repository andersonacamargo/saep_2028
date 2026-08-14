import { api } from "./client";

export interface Cliente {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  endereco: string;
  email: string | null;
}

export interface ClienteResumo {
  id: number;
  nome: string;
}

export const clientesApi = {
  listar: () => api.get<Cliente[]>("/clientes"),
  criar: (dados: Omit<Cliente, "id">) => api.post<Cliente>("/clientes", dados),
  listarResumo: () => api.get<ClienteResumo[]>("/clientes/resumo"),
};
