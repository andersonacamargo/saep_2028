import { Request, Response } from "express";
import VeiculoService from "../service/VeiculoService";

class VeiculoController {
  private service = new VeiculoService();

  listar = async (req: Request, res: Response) => {
    try {
      const termo = typeof req.query.busca === "string" ? req.query.busca : undefined;
      const veiculos = await this.service.listar(termo);
      res.json(veiculos);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  buscarPorId = async (req: Request, res: Response) => {
    const veiculo = await this.service.buscarPorId(Number(req.params.id));
    if (!veiculo) return res.status(404).json({ erro: "Veiculo nao encontrado" });
    res.json(veiculo);
  };

  criar = async (req: Request, res: Response) => {
    try {
      const veiculo = await this.service.criar(req.body);
      res.status(201).json(veiculo);
    } catch (err: any) {
      res.status(400).json({ erro: err.message });
    }
  };

  atualizar = async (req: Request, res: Response) => {
    const veiculo = await this.service.atualizar(Number(req.params.id), req.body);
    if (!veiculo) return res.status(404).json({ erro: "Veiculo nao encontrado" });
    res.json(veiculo);
  };

  excluir = async (req: Request, res: Response) => {
    const ok = await this.service.excluir(Number(req.params.id));
    if (!ok) return res.status(404).json({ erro: "Veiculo nao encontrado" });
    res.status(204).send();
  };
}

export default VeiculoController;
