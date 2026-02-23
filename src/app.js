import express from "express"
import cors from "cors"
import { routes } from "./routes/routes.js"
export const createApp = () => {
    const app = express()
    app.use(express.json())
    app.use(express.urlencoded({extended:true}))

    app.use( cors ())

    app.use("/api/v1", routes)

    app.get('/health', (req, res) => {
        res.send('ok')
    })

    return app
}