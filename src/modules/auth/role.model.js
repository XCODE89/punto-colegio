import { DataTypes } from "sequelize";

export const initRoleModel = (sequelize) => {
  const Role = sequelize.define('Role', {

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

  }, {
    tableName: 'roles',
    underscored: true,
    timestamps: true
  });

  return Role;
};