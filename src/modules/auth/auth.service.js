import { cryptoService } from "../../shared/utils/crypto.util.js";
import { tokenService } from "../../shared/utils/token.util.js";
import { userRepository } from "../users/index.js"

export const authService = {
    login : async(email, password) => {
        // verificar si existe
        const user = await userRepository.findByEmail(email);
        if(!user) throw new Error("Credeniales inválidas");
        // verificar password
        const valid = await cryptoService.comparePassword(password, user.password)
        if(!valid) throw new Error("Credeniales inválidas")

        const newToken = tokenService.generate({ id: user.id })

        return {newToken, user}
    },
}