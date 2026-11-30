import { Router } from "express";
import clienteRoutes from "./clienteRoutes.js";
import categoriaRoutes from "./categoriaRoutes.js";
import veiculoRoutes from "./veiculoRoutes.js";

const router = Router();

router.use("/clientes", clienteRoutes);
router.use("/categorias", categoriaRoutes);
router.use("/veiculos", veiculoRoutes);

export default router;