'use strict';
import { v4 as uuidv4 } from "uuid";

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {

    await queryInterface.bulkInsert('users', [
      {
        id: uuidv4(),
        first_name: 'System',
        last_name: 'Admin',
        email: 'admin@school.com',
        password_hash: '$2b$10$examplehashedpassword',
        is_active: true,
        email_verified: true,
        last_login_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        first_name: 'Test',
        last_name: 'Teacher',
        email: 'teacher@school.com',
        password_hash: '$2b$10$examplehashedpassword',
        is_active: true,
        email_verified: true,
        last_login_at: null,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        first_name: 'Test',
        last_name: 'Parent',
        email: 'parent@school.com',
        password_hash: '$2b$10$examplehashedpassword',
        is_active: true,
        email_verified: true,
        last_login_at: null,
        created_at: new Date(),
        updated_at: new Date()
      }
    ]);

  },

  async down(queryInterface, Sequelize) {

    await queryInterface.bulkDelete('users', {
      email: [
        'admin@school.com',
        'teacher@school.com',
        'parent@school.com'
      ]
    });

  }
};
