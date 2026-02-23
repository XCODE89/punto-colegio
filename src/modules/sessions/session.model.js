import { DataTypes } from "sequelize";

export const initSessionModel = (sequelize) => {
    return sequelize.define(
        'Session',
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },

            refresh_token: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            device: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            ip: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            expires_at: {
                type: DataTypes.DATE,
                allowNull: false,
            },
        },
        {
            tableName: 'sessions',
            timestamps: true,
            underscored: true
        }
    );
}