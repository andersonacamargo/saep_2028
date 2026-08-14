export interface Categoria {
  id: number;
  nome: string;
  descricao: string | null;
  estoqueMinimo: number;
  criadoEm: string;
}
