import { DataTypes } from "sequelize";

export const initUserModel = (sequelize) => {
    return sequelize.define(
        'User',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },

            first_name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            
            last_name: {
                type: DataTypes.STRING,
                allowNull: false
            },

            email: {
                type: DataTypes.STRING,
                unique: true
            },

            password_hash: {
                type: DataTypes.STRING,
                allowNull: false,
            },

            is_active: {
                type: DataTypes.BOOLEAN,
                defaultValue: true,
                allowNull: false,
            },

            last_login_at: {
                type: DataTypes.DATE,
            },

            email_verified: {
                type: DataTypes.BOOLEAN,
                defaultValue: true,
                allowNull: false
            }
        },
        {
            tableName: 'users',
            timestamps: true,
            paranoid: true,
            underscored: true
        }
    );
}