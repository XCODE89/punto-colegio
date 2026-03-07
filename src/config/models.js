import { initUserRoleModel } from "../modules/auth/index.js";
import { initPasswordResetModel } from "../modules/passwordResets/index.js";
import { initProfileModel } from "../modules/profiles/index.js";
import { initPermissionModel, initRoleModel, initRolePermissionModel } from "../modules/role/index.js";
import { initSessionModel } from "../modules/sessions/index.js";
import { initUserModel } from "../modules/users/index.js";

export const initModels = (sequelize) => {
    const User = initUserModel(sequelize)
    const Profile = initProfileModel(sequelize)
    const Session = initSessionModel(sequelize)
    const PasswordReset = initPasswordResetModel(sequelize)
    const Role = initRoleModel(sequelize)
    const UserRole = initUserRoleModel(sequelize)
    const Permission = initPermissionModel(sequelize)
    const RolePermission = initRolePermissionModel(sequelize)

    User.hasOne(Profile, { foreignKey: 'user_id' });
    Profile.belongsTo(User);

    User.hasMany(Session, { foreignKey: 'user_id' });
    Session.belongsTo(User);

    User.hasMany(PasswordReset, { foreignKey: 'user_id' });
    PasswordReset.belongsTo(User);
//! revisar estas relaciones
    User.belongsToMany(Role, {
        through: UserRole,
        foreignKey: 'user_id'
    });
    Role.belongsToMany(User, {
        through: UserRole,
        foreignKey: 'role_id'
    });

    Role.belongsToMany(Permission, {
        through: RolePermission,
        foreignKey: "role_id"
    });

    // modules/roles/permission.model.js
    Permission.belongsToMany(Role, {
        through: RolePermission,
        foreignKey: "permission_id"
    });

    

    return {
        User,
        Profile,
        Session,
        PasswordReset,
        Role,
        UserRole,
        Permission
    };
}