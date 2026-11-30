import { api } from "./client.js";

export const categoriasApi = {
  listar: () => api.get("/categorias"),
  criar: (dados) => api.post("/categorias", dados),
};