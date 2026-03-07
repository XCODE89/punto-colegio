import { Router } from "express";
import { authController } from "./auth.controller.js";

const authRouter = Router()

authRouter.post("/login", authController.login)
authRouter.post("/forgot", authController.login)
authRouter.post("/reset", authController.login)

export { authRouter }