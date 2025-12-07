'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    return queryInterface.sequelize.transaction(async (transaction) => {
      try {
        // Insert blocks
        await queryInterface.bulkInsert(
          'blocks',
          [
            {
              pId: 1, // Assuming the parking lot with id 1 exists from the previous seeder
              blockName: 'Block A',
              isSlotAvailable: true,
              totalCapacity: 45,
              currentlyOccupied: 0,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              pId: 2, // Assuming the parking lot with id 2 exists from the previous seeder
              blockName: 'Block A',
              isSlotAvailable: true,
              totalCapacity: 30,
              currentlyOccupied: 0,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            // Add more blocks as needed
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
        // Delete data from Blocks
        await queryInterface.bulkDelete('Blocks', null, { transaction });

        await transaction.commit();
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    });
  },
};
