'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  up: async (queryInterface) => {
    return queryInterface.sequelize.transaction(async (transaction) => {
      try {
        // Insert addresses
        await queryInterface.bulkInsert(
          'Addresses',
          [
            {
              lineone: 'St Kabir school',
              linetwo: 'Apt 456',
              landmark: 'Near Jogers Park',
              userId: 3,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              lineone: '6A vardhan',
              linetwo: 'lakhudi circle',
              landmark: 'Ahmedabad',
              userId: 1,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              lineone: '4 A sumeru apartment',
              linetwo: 'St xavier',
              landmark: 'Navaranpura',
              userId: 1,
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              lineone: '876 Elm St',
              linetwo: 'Apt 303',
              landmark: 'City Center',
              userId: 3, // A different user
              createdAt: new Date(),
              updatedAt: new Date(),
            },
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
        // Delete data from Addresses
        await queryInterface.bulkDelete('Addresses', null, { transaction });

        await transaction.commit();
      } catch (error) {
        await transaction.rollback();
        throw error;
      }
    });
  },
};
