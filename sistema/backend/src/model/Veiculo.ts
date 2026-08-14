export interface Veiculo {
  id: number;
  categoriaId: number;
  placa: string;
  marca: string;
  modelo: string;
  ano: number;
  cor: string;
  criadoEm: string;
}

export interface VeiculoComCategoria extends Veiculo {
  categoriaNome: string;
}
