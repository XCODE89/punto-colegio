import { DataTypes } from "sequelize";

export const initUserRoleModel = (sequelize) => {

  const UserRole = sequelize.define('UserRole', {

    user_id: {
      type: DataTypes.UUID,
      primaryKey: true
    },

    role_id: {
      type: DataTypes.INTEGER,
      primaryKey: true
    }

  }, {
    tableName: 'user_roles',
    timestamps: false,
    underscored: true
  });

  return UserRole;
};