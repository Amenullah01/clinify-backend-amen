'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Doctors', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      userId: { 
        type: Sequelize.INTEGER, 
        allowNull: false, 
        references: { model: 'Users', key: 'id' },
        onDelete: 'CASCADE'
      },
      specialization: { type: Sequelize.STRING },
      licenseNumber: { type: Sequelize.STRING },
      officeNumber: { type: Sequelize.STRING },
      salary: { type: Sequelize.FLOAT },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Doctors');
  }
};
