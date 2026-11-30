import { Op } from "sequelize";
import Veiculo from "../models/Veiculo.js";
import Categoria from "../models/Categoria.js";

class VeiculoController {
  listar = async (req, res) => {
    try {
      const termo = typeof req.query.busca === "string" ? req.query.busca.trim() : "";
      const where = termo
        ? {
            [Op.or]: [
              { placa: { [Op.iLike]: `%${termo}%` } },
              { modelo: { [Op.iLike]: `%${termo}%` } },
              { marca: { [Op.iLike]: `%${termo}%` } },
              { "$categoria.nome$": { [Op.iLike]: `%${termo}%` } },
            ],
          }
        : undefined;

      const veiculos = await Veiculo.findAll({
        where,
        include: [
          {
            model: Categoria,
            as: "categoria",
            attributes: ["nome"],
          },
        ],
        order: [["placa", "ASC"]],
      });

      const resultado = veiculos.map((v) => ({
        id: v.id,
        categoriaId: v.categoriaId,
        placa: v.placa,
        marca: v.marca,
        modelo: v.modelo,
        ano: v.ano,
        cor: v.cor,
        criadoEm: v.criadoEm,
        categoriaNome: v.categoria ? v.categoria.nome : "",
      }));

      res.json(resultado);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  buscarPorId = async (req, res) => {
    try {
      const veiculo = await Veiculo.findByPk(Number(req.params.id), {
        include: [
          {
            model: Categoria,
            as: "categoria",
            attributes: ["nome"],
          },
        ],
      });

      if (!veiculo) {
        return res.status(404).json({ erro: "Veiculo nao encontrado" });
      }

      res.json({
        id: veiculo.id,
        categoriaId: veiculo.categoriaId,
        placa: veiculo.placa,
        marca: veiculo.marca,
        modelo: veiculo.modelo,
        ano: veiculo.ano,
        cor: veiculo.cor,
        criadoEm: veiculo.criadoEm,
        categoriaNome: veiculo.categoria ? veiculo.categoria.nome : "",
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  criar = async (req, res) => {
    try {
      const { categoriaId, placa, marca, modelo, ano, cor } = req.body;
      if (!placa?.trim()) {
        return res.status(400).json({ erro: "Placa e obrigatoria" });
      }
      const veiculo = await Veiculo.create({
        categoriaId,
        placa,
        marca,
        modelo,
        ano,
        cor,
      });
      res.status(201).json(veiculo);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  };

  atualizar = async (req, res) => {
    try {
      const id = Number(req.params.id);
      const veiculo = await Veiculo.findByPk(id);
      if (!veiculo) {
        return res.status(404).json({ erro: "Veiculo nao encontrado" });
      }

      const { categoriaId, placa, marca, modelo, ano, cor } = req.body;
      await veiculo.update({
        categoriaId,
        placa,
        marca,
        modelo,
        ano,
        cor,
      });

      res.json(veiculo);
    } catch (err) {
      res.status(400).json({ erro: err.message });
    }
  };

  excluir = async (req, res) => {
    try {
      const id = Number(req.params.id);
      const total = await Veiculo.destroy({ where: { id } });
      if (!total) {
        return res.status(404).json({ erro: "Veiculo nao encontrado" });
      }
      res.status(204).send();
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };
}

export default VeiculoController;