import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categoriasApi } from "../../api/categorias.js";

export default function CategoriaForm() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [estoqueMinimo, setEstoqueMinimo] = useState("");
  const [erro, setErro] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setErro(null);
    try {
      await categoriasApi.criar({
        nome,
        descricao: descricao || null,
        estoqueMinimo: Number(estoqueMinimo),
      });
      navigate("/categorias");
    } catch (err) {
      setErro(err.message);
    }
  }

  return (
    <div className="container">
      <nav className="breadcrumb">
        <Link to="/categorias">Categorias</Link> / Nova
      </nav>
      <h1>Nova Categoria</h1>
      {erro && <p className="erro">{erro}</p>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>
        <label>
          Descricao (opcional)
          <input value={descricao} onChange={(e) => setDescricao(e.target.value)} />
        </label>
        <label>
          Estoque minimo (qtde. de veiculos disponiveis)
          <input
            type="number"
            min={0}
            value={estoqueMinimo}
            onChange={(e) => setEstoqueMinimo(Number(e.target.value))}
            required
          />
        </label>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}