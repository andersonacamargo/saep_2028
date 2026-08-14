/**
 * Entidade completa, usada apenas dentro do modulo de Clientes.
 * Os campos sensiveis nunca devem ser propagados para fora desse modulo.
 */
export interface Cliente {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
  endereco: string;
  email: string | null;
  criadoEm: string;
}

/**
 * DTO seguro (sem dados sensiveis) para uso por outros modulos que
 * precisem apenas identificar o cliente (id/nome), em conformidade com a
 * LGPD.
 */
export interface ClienteResumo {
  id: number;
  nome: string;
}
