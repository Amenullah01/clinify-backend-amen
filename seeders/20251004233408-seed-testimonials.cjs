'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Testimonials', [
      {
        name: 'Alice',
        role: 'Patient',
        feedback: 'Excellent service and friendly staff!',
        image: 'alice.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Bob',
        role: 'Patient',
        feedback: 'Highly recommended clinic.',
        image: 'bob.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Testimonials', null, {});
  }
};
