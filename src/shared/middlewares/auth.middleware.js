import { userRepository } from "../../modules/users/user.repository.js";
import { tokenService } from "../utils/token.util.js";

export const authMiddleware = async(req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if(!authHeader) throw new Error("Se requiere token")

        const [, token] = authHeader.split(' ');
        if (!token) throw new Error("Token inválido")

        const payload = tokenService.compare(token);
        const user = await userRepository.findById(payload.id);

        if (!user) throw new Error("Usuario no encontrado")

        req.user = {
            id: user.id,
            email: user.email
        };

        next();
    } catch (error) {
        res.status(401).json({ message: error.message });
    }
}