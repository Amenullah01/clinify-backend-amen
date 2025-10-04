'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('Blogs', [
      {
        title: 'How to Stay Healthy',
        content: 'Eating healthy and exercising regularly is essential...',
        author: 'Admin',
        image: 'healthy.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        title: 'Mental Health Tips',
        content: 'Meditation and good sleep improve mental well-being...',
        author: 'Dr. John Doe',
        image: 'mental_health.jpg',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Blogs', null, {});
  }
};
