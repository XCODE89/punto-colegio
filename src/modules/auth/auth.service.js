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

        const accessToken = tokenService.generate({ id: user.id })
        const refreshToken  = tokenService.refresh({ id: user.id })

        // TODO agregar el refreshtoken en la tala de sessions
        // await Session.create({
        //     user_id: user.id,
        //     refresh_token: refreshToken,
        //     expires_at: new Date(Date.now() + 30 * 86400000)
        // });

        return { accessToken, refreshToken}
    },

    refresh: (refreshToken) => {
        if (!refreshToken) {
            throw new Error('Refresh token requerido');
        }

        //TODO implementar servicio de sesiones 
        // const session = await repo.findByRefreshToken(refreshToken);
        // if (!session) {
        //     throw new Error('Sesión inválida');
        // }
        const decoded = tokenService.compareRefresh(refreshToken);
        const newAccess = tokenService.generate({
            //TODO verificar decoded.userId
            userId: decoded.userId
        })

        return {
            accessToken: newAccess
        };
    }
}