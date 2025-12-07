'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Cars', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      fId: {
        type: Sequelize.INTEGER
      },
      carCompanyName: {
        type: Sequelize.STRING
      },
      carColor: {
        type: Sequelize.STRING
      },
      carNumberPlate: {
        type: Sequelize.STRING
      },
      intime: {
        type: Sequelize.DATE
      },
      totalTime: {
        type: Sequelize.FLOAT
      },
      contact: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Cars');
  }
};