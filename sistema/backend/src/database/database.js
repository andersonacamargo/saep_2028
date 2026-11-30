import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

/**
 * Conexao com o PostgreSQL via Sequelize, utilizada pelos Models e Controllers.
 */
const sequelize = new Sequelize(
  process.env.PGDATABASE || "locadora",
  process.env.PGUSER || "postgres",
  process.env.PGPASSWORD || "postgres",
  {
    host: process.env.PGHOST || "localhost",
    port: Number(process.env.PGPORT) || 5432,
    dialect: "postgres",
    logging: false,
    define: {
      timestamps: false,
    },
  }
);

export default sequelize;