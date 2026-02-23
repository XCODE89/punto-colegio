import { Sequelize } from "sequelize";
import { env } from "./env.js";
import { initModels } from "./models.js";

export const sequelize = new Sequelize(
    env.database.NAME, 
    env.database.USER, 
    env.database.PASSWORD, 
    {
        host: env.database.HOST,
        port: env.database.PORT,
        dialect: 'postgres',

        pool : {
            max: 10,
            min: 0,
            acquire: 30000,
            idle: 10000
        },

        logging : false
    }
);

export let models = {};

export const connectDB = async() => {
    try {
        await sequelize.authenticate();
        console.log('Conexion a la base de datos completada');
        models = initModels(sequelize)
        // await sequelize.sync({ alter: true });
        // console.log("Modelos sincronizados")
    } catch (error) {
        console.error('Error al conectar la base de datos:', error);
        throw new Error("Error al conectar la base de datos")
    }
};
