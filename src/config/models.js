import { initRoleModel, initUserRoleModel } from "../modules/auth/index.js";
import { initPasswordResetModel } from "../modules/passwordResets/passwordReset.model.js";
import { initProfileModel } from "../modules/profiles/profile.model.js";
import { initSessionModel } from "../modules/sessions/session.model.js";
import { initUserModel } from "../modules/users/index.js";

export const initModels = (sequelize) => {
    const User = initUserModel(sequelize)
    const Profile = initProfileModel(sequelize)
    const Session = initSessionModel(sequelize)
    const PasswordReset = initPasswordResetModel(sequelize)
    const Role = initRoleModel(sequelize)
    const UserRole = initUserRoleModel(sequelize)

    User.hasOne(Profile, { foreignKey: 'user_id' });
    Profile.belongsTo(User);

    User.hasMany(Session, { foreignKey: 'user_id' });
    Session.belongsTo(User);

    User.hasMany(PasswordReset, { foreignKey: 'user_id' });
    PasswordReset.belongsTo(User);

    User.belongsToMany(Role, {
        through: UserRole,
        foreignKey: 'user_id'
    });

    Role.belongsToMany(User, {
        through: UserRole,
        foreignKey: 'role_id'
    });

    return {
        User,
        Profile,
        Session,
        PasswordReset,
        Role,
        UserRole
    };
}