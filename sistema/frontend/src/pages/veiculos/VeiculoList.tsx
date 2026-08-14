import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { veiculosApi, Veiculo } from "../../api/veiculos";

/**
 * Gerenciamento de veiculos: cadastro, edicao, exclusao e listagem com
 * busca por termo.
 */
export default function VeiculoList() {
  const [veiculos, setVeiculos] = useState<Veiculo[]>([]);
  const [busca, setBusca] = useState("");
  const navigate = useNavigate();

  async function carregar(termo?: string) {
    const lista = await veiculosApi.listar(termo);
    setVeiculos(lista);
  }

  useEffect(() => {
    carregar();
  }, []);

  function handleBuscar(e: FormEvent) {
    e.preventDefault();
    carregar(busca || undefined);
  }

  async function handleExcluir(id: number) {
    if (!confirm("Excluir este veiculo?")) return;
    await veiculosApi.excluir(id);
    carregar(busca || undefined);
  }

  return (
    <div className="container">
      <nav className="breadcrumb">
        <Link to="/">Tela Principal</Link> / Veiculos
      </nav>
      <h1>Veiculos</h1>
      <p>
        <Link className="btn" to="/veiculos/novo">
          + Novo Veiculo
        </Link>
      </p>
      <form className="busca-form" onSubmit={handleBuscar}>
        <input
          placeholder="Buscar por placa, modelo, marca ou categoria"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Placa</th>
            <th>Marca/Modelo</th>
            <th>Ano</th>
            <th>Categoria</th>
            <th>Acoes</th>
          </tr>
        </thead>
        <tbody>
          {veiculos.map((v) => (
            <tr key={v.id}>
              <td>{v.placa}</td>
              <td>{v.marca} {v.modelo}</td>
              <td>{v.ano}</td>
              <td>{v.categoriaNome}</td>
              <td>
                <button className="secondary" onClick={() => navigate(`/veiculos/${v.id}/editar`)}>
                  Editar
                </button>{" "}
                <button className="danger" onClick={() => handleExcluir(v.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
