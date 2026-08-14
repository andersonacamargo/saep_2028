import { Request, Response } from "express";
import ClienteService from "../service/ClienteService";

class ClienteController {
  private service = new ClienteService();

  listar = async (_req: Request, res: Response) => {
    try {
      const clientes = await this.service.listar();
      res.json(clientes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  buscarPorId = async (req: Request, res: Response) => {
    const cliente = await this.service.buscarPorId(Number(req.params.id));
    if (!cliente) return res.status(404).json({ erro: "Cliente nao encontrado" });
    res.json(cliente);
  };

  /** DTO sem dados sensiveis, para uso por outros modulos (LGPD). */
  listarResumo = async (_req: Request, res: Response) => {
    try {
      const clientes = await this.service.listarResumo();
      res.json(clientes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ erro: "Erro interno" });
    }
  };

  criar = async (req: Request, res: Response) => {
    try {
      const cliente = await this.service.criar(req.body);
      res.status(201).json(cliente);
    } catch (err: any) {
      res.status(400).json({ erro: err.message });
    }
  };
}

export default ClienteController;
