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
                allowNull: false
            },

            email_verified: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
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