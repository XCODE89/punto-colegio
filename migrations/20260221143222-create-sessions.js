'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('sessions', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },

      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE'
      },

      refresh_token: {
        type: Sequelize.STRING,
        allowNull: false
      },

      device: Sequelize.STRING,
      ip: Sequelize.STRING,

      expires_at: {
        type: Sequelize.DATE,
        allowNull: false
      },

      created_at: Sequelize.DATE
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('sessions');
  }
};