import { authService } from "./auth.service.js"

export const authController = {
    login: async(req,res) => {
        const {email, password} = req.body
        try {
            const result = await authService.login(email, password)
            res.json({
                token : result.newToken,
                user: {
                    name: result.user.name,
                    email: result.user.email,
                    createdAt: result.user.createdAt
                }
            })
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    },

    refresh: async(req, res, next) => {
        try {
            const { refreshToken } = req.body;
            const result = await authService.refresh(refreshToken);
            //TODO verificar la session
            // const session = await Session.findOne({
            //     where: { refresh_token: refreshToken }
            // });
            res.json(result);
        } catch (error) {
            res.status(401).json({ message: error.message });
        }

    },
}