'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('HealthRecords', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      patientId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: { model: 'Patients', key: 'id' },
        onDelete: 'CASCADE'
      },
      doctorId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'Doctors', key: 'id' },
        onDelete: 'SET NULL'
      },
      appointmentId: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: { model: 'Appointments', key: 'id' },
        onDelete: 'SET NULL'
      },
      diagnosis: { type: Sequelize.TEXT },
      prescriptions: { type: Sequelize.TEXT },
      createdAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') },
      updatedAt: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.literal('CURRENT_TIMESTAMP') }
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('HealthRecords');
  }
};
