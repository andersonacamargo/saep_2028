import { Request, Response } from "express";
import CategoriaService from "../service/CategoriaService";

class CategoriaController {
  private service = new CategoriaService();

  listar = async (_req: Request, res: Response) => {
    try {
      const categorias = await this.service.listar();
      res.json(categorias);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  buscarPorId = async (req: Request, res: Response) => {
    const categoria = await this.service.buscarPorId(Number(req.params.id));
    if (!categoria) return res.status(404).json({ erro: "Categoria nao encontrada" });
    res.json(categoria);
  };

  criar = async (req: Request, res: Response) => {
    try {
      const categoria = await this.service.criar(req.body);
      res.status(201).json(categoria);
    } catch (err: any) {
      res.status(400).json({ erro: err.message });
    }
  };
}

export default CategoriaController;
