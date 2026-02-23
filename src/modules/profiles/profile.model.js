import { DataTypes } from "sequelize";

export const initProfileModel = (sequelize) => {
    return sequelize.define(
        'Profile',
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
            phone: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            tableName: 'profiles',
            timestamps: true,
            underscored: true
        }
    );
}