'use strict';

/** @type {import('sequelize-cli').Migration} */

module.exports = {
  up: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.addColumn('ParkingLots', 'totalCapacity', {
        type: Sequelize.INTEGER,
        allowNull: true,
      }),
      queryInterface.addColumn('ParkingLots', 'currentlyOccupied', {
        type: Sequelize.INTEGER,
        allowNull: true,
      }),
      queryInterface.addColumn('Blocks', 'totalCapacity', {
        type: Sequelize.INTEGER,
        allowNull: true,
      }),
      queryInterface.addColumn('Blocks', 'currentlyOccupied', {
        type: Sequelize.INTEGER,
        allowNull: true,
      }),
    ]);
  },

  down: (queryInterface, Sequelize) => {
    return Promise.all([
      queryInterface.removeColumn('ParkingLots', 'totalCapacity'),
      queryInterface.removeColumn('ParkingLots', 'currentlyOccupied'),
      queryInterface.removeColumn('Blocks', 'totalCapacity'),
      queryInterface.removeColumn('Blocks', 'currentlyOccupied'),
    ]);
  },
};
