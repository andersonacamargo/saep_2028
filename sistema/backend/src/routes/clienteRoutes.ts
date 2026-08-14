import { Router } from "express";
import ClienteController from "../controller/ClienteController";

const router = Router();
const controller = new ClienteController();

router.get("/", controller.listar);
router.get("/resumo", controller.listarResumo);
router.get("/:id", controller.buscarPorId);
router.post("/", controller.criar);

export default router;
