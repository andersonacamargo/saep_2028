import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { clientesApi } from "../../api/clientes";

export default function ClienteForm() {
  const navigate = useNavigate();
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErro(null);
    try {
      await clientesApi.criar({ nome, cpf, telefone, endereco, email: email || null });
      navigate("/clientes");
    } catch (err: any) {
      setErro(err.message);
    }
  }

  return (
    <div className="container">
      <nav className="breadcrumb">
        <Link to="/clientes">Clientes</Link> / Novo
      </nav>
      <h1>Novo Cliente</h1>
      {erro && <p className="erro">{erro}</p>}
      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Nome
          <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        </label>
        <label>
          CPF
          <input value={cpf} onChange={(e) => setCpf(e.target.value)} required />
        </label>
        <label>
          Telefone
          <input value={telefone} onChange={(e) => setTelefone(e.target.value)} required />
        </label>
        <label>
          Endereco
          <input value={endereco} onChange={(e) => setEndereco(e.target.value)} required />
        </label>
        <label>
          E-mail
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" />
        </label>
        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}
