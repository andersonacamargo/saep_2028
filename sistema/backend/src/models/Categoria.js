import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const Categoria = sequelize.define(
  "Categoria",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    descricao: {
      type: DataTypes.STRING(200),
    },
    estoqueMinimo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: "estoque_minimo",
    },
    criadoEm: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: "criado_em",
    },
  },
  {
    tableName: "categoria",
    timestamps: false,
  }
);

export default Categoria;