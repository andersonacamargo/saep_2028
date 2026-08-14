import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { categoriasApi, Categoria } from "../../api/categorias";

export default function CategoriaList() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    categoriasApi.listar().then(setCategorias);
  }, []);

  return (
    <div className="container">
      <nav className="breadcrumb">
        <Link to="/">Tela Principal</Link> / Categorias
      </nav>
      <h1>Categorias de Veiculo</h1>
      <p>
        <Link className="btn" to="/categorias/nova">
          + Nova Categoria
        </Link>
      </p>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Descricao</th>
            <th>Estoque minimo</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((c) => (
            <tr key={c.id}>
              <td>{c.nome}</td>
              <td>{c.descricao ?? "-"}</td>
              <td>{c.estoqueMinimo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
