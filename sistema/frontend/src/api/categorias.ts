import { api } from "./client";

export interface Categoria {
  id: number;
  nome: string;
  descricao: string | null;
  estoqueMinimo: number;
}

export const categoriasApi = {
  listar: () => api.get<Categoria[]>("/categorias"),
  criar: (dados: Omit<Categoria, "id">) => api.post<Categoria>("/categorias", dados),
};
