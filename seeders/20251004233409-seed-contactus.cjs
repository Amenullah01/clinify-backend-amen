'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('ContactUs', [
      {
        name: 'Charlie',
        email: 'charlie@example.com',
        subject: 'Inquiry',
        message: 'I would like to know more about your services.',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Dana',
        email: 'dana@example.com',
        subject: 'Support',
        message: 'I need help booking an appointment.',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('ContactUs', null, {});
  }
};
