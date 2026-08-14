import { api } from "./client";

export interface Veiculo {
  id: number;
  categoriaId: number;
  categoriaNome: string;
  placa: string;
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
}

export const veiculosApi = {
  listar: (busca?: string) =>
    api.get<Veiculo[]>(`/veiculos${busca ? `?busca=${encodeURIComponent(busca)}` : ""}`),
  buscarPorId: (id: number) => api.get<Veiculo>(`/veiculos/${id}`),
  criar: (dados: Omit<Veiculo, "id" | "categoriaNome">) => api.post<Veiculo>("/veiculos", dados),
  atualizar: (id: number, dados: Omit<Veiculo, "id" | "categoriaNome">) =>
    api.put<Veiculo>(`/veiculos/${id}`, dados),
  excluir: (id: number) => api.del<void>(`/veiculos/${id}`),
};
