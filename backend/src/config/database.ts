import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  "login_db",
  "root",
  "root123",
  {
    host: "localhost",
    dialect: "mysql",
  }
);
