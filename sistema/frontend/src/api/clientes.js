import { api } from "./client.js";

export const clientesApi = {
  listar: () => api.get("/clientes"),
  criar: (dados) => api.post("/clientes", dados),
  listarResumo: () => api.get("/clientes/resumo"),
};