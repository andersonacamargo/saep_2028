import { Route, Routes } from "react-router-dom";
import Menu from "./components/Menu";
import Home from "./pages/Home";
import ClienteList from "./pages/clientes/ClienteList";
import ClienteForm from "./pages/clientes/ClienteForm";
import CategoriaList from "./pages/categorias/CategoriaList";
import CategoriaForm from "./pages/categorias/CategoriaForm";
import VeiculoList from "./pages/veiculos/VeiculoList";
import VeiculoForm from "./pages/veiculos/VeiculoForm";

export default function App() {
  return (
    <>
      <Menu />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/clientes" element={<ClienteList />} />
        <Route path="/clientes/novo" element={<ClienteForm />} />

        <Route path="/categorias" element={<CategoriaList />} />
        <Route path="/categorias/nova" element={<CategoriaForm />} />

        <Route path="/veiculos" element={<VeiculoList />} />
        <Route path="/veiculos/novo" element={<VeiculoForm />} />
        <Route path="/veiculos/:id/editar" element={<VeiculoForm />} />
      </Routes>
    </>
  );
}
