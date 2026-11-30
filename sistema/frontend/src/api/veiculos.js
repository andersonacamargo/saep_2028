import { api } from "./client.js";

export const veiculosApi = {
  listar: (busca) =>
    api.get(`/veiculos${busca ? `?busca=${encodeURIComponent(busca)}` : ""}`),
  buscarPorId: (id) => api.get(`/veiculos/${id}`),
  criar: (dados) => api.post("/veiculos", dados),
  atualizar: (id, dados) => api.put(`/veiculos/${id}`, dados),
  excluir: (id) => api.del(`/veiculos/${id}`),
};