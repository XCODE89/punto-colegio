import { createApp } from "./app.js";
import { connectDB } from "./config/database.js";
import { env } from "./config/env.js";

const startApp = async () => {
    await connectDB()
    const server = createApp()
    
    
    server.listen(env.PORT, () => {
      console.log(`Servidor funcionando en el puerto ${env.PORT}`)
    })
}

startApp()
