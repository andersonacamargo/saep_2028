import { Router } from "express";
import clienteRoutes from "./clienteRoutes";
import categoriaRoutes from "./categoriaRoutes";
import veiculoRoutes from "./veiculoRoutes";

const router = Router();

router.use("/clientes", clienteRoutes);
router.use("/categorias", categoriaRoutes);
router.use("/veiculos", veiculoRoutes);

export default router;
