'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('roles', [
      {
        name: 'president',
        description: 'Course president',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'treasurer',
        description: 'Course treasurer',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'secretary',
        description: 'Course secretary',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'executive',
        description: 'Course executive',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'parent',
        description: 'Student parent',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete('roles', {
      name: [
        'president',
        'treasurer',
        'secretary',
        'executive',
        'parent'
      ]
    });

  }
};