'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    return queryInterface.sequelize.transaction(async (transaction) => {
      try {
        // Insert floors
        await queryInterface.bulkInsert(
          'floors',
          [
            {
              bId: 1,
              currentOccupied: 0,
              totalCapacity: 45,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              bId: 2,
              currentOccupied: 0,
              totalCapacity: 30,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            // Add more floors as needed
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
        // Delete data from Floors
        await queryInterface.bulkDelete('Floors', null, { transaction });

        await transaction.commit();
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    });
  },
};
