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
    }
}