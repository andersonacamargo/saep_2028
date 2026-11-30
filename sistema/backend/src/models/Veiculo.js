import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";
import Categoria from "./Categoria.js";

const Veiculo = sequelize.define(
  "Veiculo",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    categoriaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "categoria_id",
      references: {
        model: Categoria,
        key: "id",
      },
    },
    placa: {
      type: DataTypes.STRING(10),
      allowNull: false,
      unique: true,
    },
    marca: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    modelo: {
      type: DataTypes.STRING(60),
      allowNull: false,
    },
    ano: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cor: {
      type: DataTypes.STRING(30),
      allowNull: false,
    },
    criadoEm: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: "criado_em",
    },
  },
  {
    tableName: "veiculo",
    timestamps: false,
  }
);

Veiculo.belongsTo(Categoria, { foreignKey: "categoriaId", as: "categoria" });
Categoria.hasMany(Veiculo, { foreignKey: "categoriaId", as: "veiculos" });

export default Veiculo;