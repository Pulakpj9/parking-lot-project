'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.removeColumn('cars', 'intime');
    await queryInterface.removeColumn('cars', 'totalTime');
    await queryInterface.addColumn('parkinglots', 'firstHourRate',{
      type:Sequelize.FLOAT
    });
    await queryInterface.addColumn('parkinglots', 'rateAfterFirstHour',{
      type:Sequelize.FLOAT
    });
    await queryInterface.removeColumn('parkinglots', 'pricePerHour');
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.addColumn('cars', 'intime',{
      type:Sequelize.DATE
    });
    await queryInterface.addColumn('cars', 'totalTime',{
      type:Sequelize.FLOAT
    });
    await queryInterface.removeColumn('parkinglots', 'firstHourRate');
    await queryInterface.removeColumn('parkinglots', 'rateAfterFirstHour');
    await queryInterface.addColumn('parkinglots', 'pricePerHour',{
      type:Sequelize.INTEGER
    });
  }
};
