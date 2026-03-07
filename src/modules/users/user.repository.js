import { models } from "../../config/database.js"

export const userRepository = {
    createUser: async ({ first_name,last_name, email, last_login_at, hashedPassword}) => {
        return await models.User.create({
            first_name,
            last_name,
            email,
            last_login_at,
            password_hash: hashedPassword,
        })
    },

    findByEmail: async(email) => {
        return await models.User.findOne({where:{email}})
    },

    findById: async(id) => {
        return await models.User.findByPk(id)
    },

    delete: async(id) => {
        return await models.User.destroy({where: {id}})
    },
};
