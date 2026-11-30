import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { clientesApi } from "../../api/clientes.js";

export default function ClienteList() {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    clientesApi.listar().then(setClientes);
  }, []);

  return (
    <div className="container">
      <nav className="breadcrumb">
        <Link to="/">Tela Principal</Link> / Clientes
      </nav>
      <h1>Clientes</h1>
      <p>
        <Link className="btn" to="/clientes/novo">
          + Novo Cliente
        </Link>
      </p>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.id}>
              <td>{c.nome}</td>
              <td>{c.email ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}