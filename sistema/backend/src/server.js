import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import routes from "./routes/index.js";
import sequelize from "./database/database.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", routes);

const PORT = process.env.PORT || 3001;

async function iniciarServidor() {
  try {
    await sequelize.authenticate();
    console.log("Conectado ao banco de dados PostgreSQL com sucesso via Sequelize.");
    app.listen(PORT, () => {
      console.log(`Backend da locadora rodando em http://localhost:${PORT}`);
    });
  } catch (erro) {
    console.error("Nao foi possivel conectar ao banco de dados:", erro.message);
    app.listen(PORT, () => {
      console.log(`Backend da locadora rodando em http://localhost:${PORT} (aviso: verifique o banco de dados)`);
    });
  }
}

iniciarServidor();