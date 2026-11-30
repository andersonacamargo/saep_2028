import { Route, Routes } from "react-router-dom";
import Menu from "./components/Menu.jsx";
import Home from "./pages/Home.jsx";
import ClienteList from "./pages/clientes/ClienteList.jsx";
import ClienteForm from "./pages/clientes/ClienteForm.jsx";
import CategoriaList from "./pages/categorias/CategoriaList.jsx";
import CategoriaForm from "./pages/categorias/CategoriaForm.jsx";
import VeiculoList from "./pages/veiculos/VeiculoList.jsx";
import VeiculoForm from "./pages/veiculos/VeiculoForm.jsx";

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