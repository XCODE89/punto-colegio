import { DataTypes } from "sequelize";

export const initPasswordResetModel = (sequelize) => {
    return sequelize.define(
        'PasswordReset ',
        {
            token: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            expires_at: {
                type: DataTypes.DATE,
                allowNull: false
            },
            used: {
                type: DataTypes.BOOLEAN,
                allowNull: false
            }
        },
        {
            tableName: 'password_resets',
            timestamps: true,
            underscored: true
        }
    );
}