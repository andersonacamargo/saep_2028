import { Link } from "react-router-dom";

export default function Menu() {
  return (
    <header className="app-header">
      <Link to="/">Locadora de Veiculos</Link>
      <nav>
        <Link to="/">Tela Principal</Link>
      </nav>
    </header>
  );
}
