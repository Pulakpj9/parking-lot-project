'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Update the "contact" column to string type
    await queryInterface.changeColumn('cars', 'contact', {
      type: Sequelize.STRING,
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('cars', 'contact', {
      type: Sequelize.INTEGER,
    });
  },
};
