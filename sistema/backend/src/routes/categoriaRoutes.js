import { Router } from "express";
import CategoriaController from "../controllers/CategoriaController.js";

const router = Router();
const controller = new CategoriaController();

router.get("/", controller.listar);
router.get("/:id", controller.buscarPorId);
router.post("/", controller.criar);

export default router;