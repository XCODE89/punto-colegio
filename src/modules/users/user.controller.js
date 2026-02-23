import { userService } from "./user.service.js"

export const userController = {
    register: async(req, res, next) => {
        const { name, email, password } = req.body
        try {
            const user = await userService.create({ name, email, password })
            res.status(201).json({
                id: user.id,
                name: user.name,
                email: user.email
            });
            
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    },
    delete: async(req, res, next) => {
        const { id } = req.params
        try {
            await userService.delete(id)
            res.json('Usuario eliminado');
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }
}