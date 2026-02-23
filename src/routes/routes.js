import { Router } from "express";
import { authRouter } from "../modules/auth/auth.route.js";
import { userRoute } from "../modules/users/index.js";

const routes = Router()

routes.use("/auth", authRouter)
routes.use("/user", userRoute)

export { routes };
