import { Router } from "express";
import { userController } from "./user.controller.js";

const userRoute = Router()

userRoute.post("/register", userController.register)

export { userRoute }