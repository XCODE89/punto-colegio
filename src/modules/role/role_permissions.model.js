// modules/roles/role_permission.model.js
import { DataTypes } from "sequelize";

export const initRolePermissionModel = (sequelize) => {
  return sequelize.define(
    "RolePermission",
    {
      role_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: "roles", key: "id" },
        onDelete: "CASCADE",
        primaryKey: true
      },
      permission_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: "permissions", key: "id" },
        onDelete: "CASCADE",
        primaryKey: true
      }
    },
    {
      tableName: "role_permissions",
      underscored: true,
      timestamps: true
    }
  );
};