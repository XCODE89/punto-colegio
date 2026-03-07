import { userService } from "./user.service.js"

export const userController = {
    register: async(req, res, next) => {
        const { first_name, last_name, email, password } = req.body
        try {
            const user = await userService.create({ first_name, last_name, email, password })
            res.status(201).json({
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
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