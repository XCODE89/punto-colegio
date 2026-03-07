import { cryptoService } from "../../shared/utils/crypto.util.js";
import { userRepository } from "./user.repository.js"

export const userService = {
    create: async({ first_name, last_name, email, password}) => {
        // verifica existencia
        const userExist = await userRepository.findByEmail(email);
        if(userExist) throw new Error("Ha ocurrido un error");
        const registerDate = new Date()
        const hashedPassword = await cryptoService.hashPassword(password)

        return await userRepository.createUser({
            first_name,
            last_name,
            email,
            last_login_at: registerDate,
            hashedPassword: hashedPassword
        })
    },

    getUserById: async(id) => {
        const user = userRepository.findById(id)
        if(!user) throw new Error("Usuario no encontrado")
        
        return user 
    },

    delete: async(id) => {
        const user = userRepository.findById(id)
        if(!user) throw new Error("Usuario no encontrado")
        
        return userRepository.delete(id) 
    },
};
