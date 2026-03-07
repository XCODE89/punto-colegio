'use strict';
import { v4 as uuidv4 } from "uuid";

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('students', [
      {
        id: uuidv4(),
        first_name: 'Pedro',
        last_name: 'González',
        rut: '12.345.678-5',
        birthdate: new Date('2012-05-14'),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        first_name: 'Martina',
        last_name: 'Rojas',
        rut: '13.456.789-2',
        birthdate: new Date('2013-08-21'),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        first_name: 'Sofía',
        last_name: 'Muñoz',
        rut: '14.567.890-1',
        birthdate: new Date('2011-11-03'),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        first_name: 'Tomás',
        last_name: 'Pérez',
        rut: '15.678.901-7',
        birthdate: new Date('2012-02-10'),
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete('students', {
      rut: [
        '12.345.678-5',
        '13.456.789-2',
        '14.567.890-1',
        '15.678.901-7'
      ]
    });

  }
};
