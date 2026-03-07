import { DataTypes } from "sequelize";

export const initPermissionModel = (sequelize) => {
    return sequelize.define(
        'Permission', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },

        name: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },

        description: {
            type: DataTypes.STRING
        }
  }, 
  {
    tableName: 'permissions',
    underscored: true,
    timestamps: true
  });
}