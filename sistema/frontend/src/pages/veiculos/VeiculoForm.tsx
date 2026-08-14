import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { veiculosApi } from "../../api/veiculos";
import { categoriasApi, Categoria } from "../../api/categorias";

export default function VeiculoForm() {
  const { id } = useParams();
  const editando = Boolean(id);
  const navigate = useNavigate();

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoriaId, setCategoriaId] = useState<number | "">("");
  const [placa, setPlaca] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState<number | "">("");
  const [cor, setCor] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    categoriasApi.listar().then(setCategorias);
    if (editando) {
      veiculosApi.buscarPorId(Number(id)).then((v) => {
        setCategoriaId(v.categoriaId);
        setPlaca(v.placa);
        setMarca(v.marca);
        setModelo(v.modelo);
        setAno(v.ano);
        setCor(v.cor);
      });
    }
  }, [id]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    try {
      const dados = {
        categoriaId: Number(categoriaId),
        placa,
        marca,
        modelo,
        ano: Number(ano),
        cor,
      };
      if (editando) {
        await veiculosApi.atualizar(Number(id), dados);
      } else {
        await veiculosApi.criar(dados);
      }
      navigate("/veiculos");
    } catch (err: any) {
      setErro(err.message);
    }
  }

  return (
    <div className="container">
      <nav className="breadcrumb">
        <Link to="/veiculos">Veiculos</Link> / {editando ? "Editar" : "Novo"}
      </nav>
      <h1>{editando ? "Editar Veiculo" : "Novo Veiculo"}</h1>
      {erro && <p className="erro">{erro}</p>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Categoria
          <select
            value={categoriaId}
            onChange={(e) => setCategoriaId(Number(e.target.value))}
            required
          >
            <option value="">Selecione...</option>
            {categorias.map((c) => (
              <option key={c.id} value={c.id}>
                {c.nome}
              </option>
            ))}
          </select>
        </label>
        <label>
          Placa
          <input value={placa} onChange={(e) => setPlaca(e.target.value)} required />
        </label>
        <label>
          Marca
          <input value={marca} onChange={(e) => setMarca(e.target.value)} required />
        </label>
        <label>
          Modelo
          <input value={modelo} onChange={(e) => setModelo(e.target.value)} required />
        </label>
        <label>
          Ano
          <input
            type="number"
            value={ano}
            onChange={(e) => setAno(Number(e.target.value))}
            required
          />
        </label>
        <label>
          Cor
          <input value={cor} onChange={(e) => setCor(e.target.value)} required />
        </label>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
