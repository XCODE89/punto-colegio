import { DataTypes } from "sequelize";

export const initStudentModel = (sequelize) => {
    return sequelize.define(
        'Student',
        {
            first_name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            last_name: {
                type: DataTypes.STRING,
                allowNull: false
            },
            rut: {
                type: DataTypes.STRING,
                allowNull: false
            },
            birthdate: {
                type: DataTypes.DATE,
                allowNull: false
            }
        },
        {
            tableName: 'students',
            timestamps: true,
            paranoid: true,
            underscored: true
        }
    );
}