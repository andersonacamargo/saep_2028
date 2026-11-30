import Categoria from "../models/Categoria.js";

class CategoriaController {
  listar = async (_req, res) => {
    try {
      const categorias = await Categoria.findAll({
        order: [["nome", "ASC"]],
      });
      res.json(categorias);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  buscarPorId = async (req, res) => {
    try {
      const categoria = await Categoria.findByPk(Number(req.params.id));
      if (!categoria) {
        return res.status(404).json({ erro: "Categoria nao encontrada" });
      }
      res.json(categoria);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  criar = async (req, res) => {
    try {
      const { nome, descricao, estoqueMinimo } = req.body;
      if (!nome?.trim()) {
        return res.status(400).json({ erro: "Nome da categoria e obrigatorio" });
      }
      if (estoqueMinimo == null || estoqueMinimo < 0) {
        return res.status(400).json({ erro: "Estoque minimo deve ser um numero maior ou igual a zero" });
      }
      const categoria = await Categoria.create({
        nome,
        descricao,
        estoqueMinimo,
      });
      res.status(201).json(categoria);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  };
}

export default CategoriaController;