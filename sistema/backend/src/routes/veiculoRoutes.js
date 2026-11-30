import { Router } from "express";
import VeiculoController from "../controllers/VeiculoController.js";

const router = Router();
const controller = new VeiculoController();

router.get("/", controller.listar);
router.get("/:id", controller.buscarPorId);
router.post("/", controller.criar);
router.put("/:id", controller.atualizar);
router.delete("/:id", controller.excluir);

export default router;