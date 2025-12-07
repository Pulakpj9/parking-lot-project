'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    return queryInterface.sequelize.transaction(async (transaction) => {
      try {
        // Insert parking lots
        await queryInterface.bulkInsert(
          'parkinglots',
          [
            {
              owner: 'John Doe',
              address: '123 Main St',
              zipCode: 12345,
              isSlotAvailable: true,
              pricePerHour: 5,
              totalCapacity: 45,
              currentlyOccupied: 0,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              owner: 'Jane Smith',
              address: '456 Elm St',
              zipCode: 67890,
              isSlotAvailable: true,
              pricePerHour: 7,
              totalCapacity: 30,
              currentlyOccupied: 0,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            // Add more parking lots as needed
          ],
          { transaction },
        );

        await transaction.commit();
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    });
  },

  down: async (queryInterface) => {
    return queryInterface.sequelize.transaction(async (transaction) => {
      try {
        // Delete data from ParkingLots
        await queryInterface.bulkDelete('ParkingLots', null, { transaction });

        await transaction.commit();
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    });
  },
};
