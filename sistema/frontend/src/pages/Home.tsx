import { Link } from "react-router-dom";

/**
 * Tela principal: exibe o menu de acesso aos recursos do sistema.
 */
export default function Home() {
  return (
    <div className="container">
      <h1>Bem-vindo ao Sistema da Locadora</h1>
      <p>Selecione um modulo para continuar.</p>
      <div className="menu-grid">
        <Link className="menu-card" to="/clientes">
          <h3>Clientes</h3>
          <p>Cadastro de clientes da locadora.</p>
        </Link>
        <Link className="menu-card" to="/categorias">
          <h3>Categorias</h3>
          <p>Categorias de veiculo e estoque minimo.</p>
        </Link>
        <Link className="menu-card" to="/veiculos">
          <h3>Veiculos</h3>
          <p>Cadastro, edicao, exclusao e busca de veiculos.</p>
        </Link>
      </div>
    </div>
  );
}
