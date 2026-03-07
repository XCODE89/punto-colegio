import dotenv from "dotenv";

dotenv.config()

export const env = {
    PORT : process.env.PORT || 3000,
    database : {
        HOST : process.env.DB_HOST || "localhost",
        PORT : process.env.DB_PORT || 5432,
        NAME : process.env.DB_NAME || "testdb",
        USER : process.env.DB_USER || "postgres",
        PASSWORD : process.env.DB_PASSWORD || "postgres"
    },
    jwt: {
        secret: process.env.JWT_SECRET || "changeme",
        refresh: process.env.JWT_SECRET || "changeme"
    }
}