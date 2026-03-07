import { models } from "../../config/database.js";

export const sessionRepository = {
    findByRefreshToken : async(token) => {
        return await models.Session.findOne({
            where: { refresh_token: token }
        })
    },
    deleteById  : async(id) => {
        return await models.Session.destroy({
            where: { id }
        });
    },
};