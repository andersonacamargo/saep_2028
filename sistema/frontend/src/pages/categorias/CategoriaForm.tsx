import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { categoriasApi } from "../../api/categorias";

export default function CategoriaForm() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [estoqueMinimo, setEstoqueMinimo] = useState<number | "">("");
  const [erro, setErro] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    try {
      await categoriasApi.criar({
        nome,
        descricao: descricao || null,
        estoqueMinimo: Number(estoqueMinimo),
      });
      navigate("/categorias");
    } catch (err: any) {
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
