'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Car extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      this.belongsTo(models.Floor, {
        foreignKey: 'fId',
      });
    }
  }
  Car.init(
    {
      fId: DataTypes.INTEGER,
      carCompanyName: DataTypes.STRING,
      carColor: DataTypes.STRING,
      carNumberPlate: {
        type: DataTypes.STRING,
        unique: true,
      },
      contact: DataTypes.STRING,
    },
    {
      sequelize,  
      modelName: 'Car',
      hooks: {
        afterCreate: async (car, options) => {
          const t = options.transaction;

          const floor = await car.getFloor({ transaction: t });
          await floor.increment('currentOccupied', { by: 1, transaction: t });
          await floor.reload();

          const block = await floor.getBlock({ transaction: t });
          await block.increment('currentlyOccupied', { by: 1, transaction: t });
          await block.reload();

          const parking_lot = await block.getParkingLot({ transaction: t });
          await parking_lot.increment('currentlyOccupied', {
            by: 1,
            transaction: t,
          });
          await parking_lot.reload();

          const availableSpaceInBlock =
            block.totalCapacity === block.currentlyOccupied;
          if (availableSpaceInBlock) {
            await block.update({ isSlotAvailable: false, transaction: t });
          }

          const availableSpaceInParking_Lot =
            parking_lot.totalCapacity === parking_lot.currentlyOccupied;
          if (availableSpaceInParking_Lot) {
            await parking_lot.update({
              isSlotAvailable: false,
              transaction: t,
            });
          }
        },

        afterDestroy: async (car) => {
          // const t = options.transaction;

          try {
            const floor = await car.getFloor();
            await floor.decrement('currentOccupied', { by: 1 });
            await floor.reload();

            const block = await floor.getBlock();
            await block.decrement('currentlyOccupied', {
              by: 1,
              // transaction: t,
            });
            await block.reload();

            const parking_lot = await block.getParkingLot();
            await parking_lot.decrement('currentlyOccupied', {
              by: 1,
              // transaction: t,
            });
            await parking_lot.reload();

            const availableSpaceInBlock =
              block.totalCapacity != block.currentlyOccupied;
            if (availableSpaceInBlock) {
              await block.update({ isSlotAvailable: true});
            }

            const availableSpaceInParking_Lot =
              parking_lot.totalCapacity != parking_lot.currentlyOccupied;
            if (availableSpaceInParking_Lot) {
              await parking_lot.update({
                isSlotAvailable: true,
                // transaction: t,
              });
            }
            // await t.commit();
          } catch (error) {
            // await t.rollback();
            console.log(error);
          }
        },

        beforeCreate: async (car, options) => {
          const t = options.transaction;
          console.log(car);
          try {
            const floor = await car.getFloor({ transaction: t });
            const isSpaceAvailable =
              floor.totalCapacity - floor.currentOccupied;
            if (isSpaceAvailable <= 0) {
              throw new Error(
                'Insufficient space in the Floor for the new Car',
              );
            }
          } catch (error) {
            t.rollback();
            console.log(error);
          }
        },
      },
    },
  );
  return Car;
};
