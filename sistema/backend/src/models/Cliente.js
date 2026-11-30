import { DataTypes } from "sequelize";
import sequelize from "../database/database.js";

const Cliente = sequelize.define(
  "Cliente",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nome: {
      type: DataTypes.STRING(120),
      allowNull: false,
    },
    cpfCriptografado: {
      type: DataTypes.BLOB,
      allowNull: false,
      field: "cpf_criptografado",
    },
    telefoneCriptografado: {
      type: DataTypes.BLOB,
      allowNull: false,
      field: "telefone_criptografado",
    },
    enderecoCriptografado: {
      type: DataTypes.BLOB,
      allowNull: false,
      field: "endereco_criptografado",
    },
    email: {
      type: DataTypes.STRING(120),
    },
    criadoEm: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      field: "criado_em",
    },
  },
  {
    tableName: "cliente",
    timestamps: false,
  }
);

export default Cliente;