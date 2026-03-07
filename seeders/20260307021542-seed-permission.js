'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('permissions', [
      {
        name: 'create_user',
        description: 'Create new users',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'update_user',
        description: 'Update user information',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'delete_user',
        description: 'Delete users',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'view_users',
        description: 'View users list',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'manage_roles',
        description: 'Create and update roles',
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        name: 'assign_roles',
        description: 'Assign roles to users',
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete('permissions', {
      name: [
        'create_user',
        'update_user',
        'delete_user',
        'view_users',
        'manage_roles',
        'assign_roles'
      ]
    });

  }
};
