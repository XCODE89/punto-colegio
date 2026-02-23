import  { env } from "../src/config/env.js";

export default {
  development: {
    username: env.database.USER,
    password: env.database.PASSWORD,
    database: env.database.NAME,
    host: env.database.HOST,
    port: env.database.PORT,
    dialect: "postgres"
  },

  test: {
    username: env.database.USER,
    password: env.database.PASSWORD,
    database: env.database.NAME + "_test",
    host: env.database.HOST,
    port: env.database.PORT,
    dialect: "postgres"
  },

  production: {
    username: env.database.USER,
    password: env.database.DB_PPASSWORDASS,
    database: env.database.NAME,
    host: env.database.HOST,
    port: env.database.PORT,
    dialect: "postgres",
    ssl: true
  }
};