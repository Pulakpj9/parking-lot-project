'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ParkingLot extends Model {
    static associate(models) {
      this.hasMany(models.Block, {
        foreignKey: 'pId',
      });
    }
  }

  ParkingLot.init(
    {
      owner: DataTypes.STRING,
      address: DataTypes.STRING,
      zipCode: DataTypes.INTEGER,
      isSlotAvailable: DataTypes.BOOLEAN,
      firstHourRate: DataTypes.FLOAT,
      rateAfterFirstHour: DataTypes.FLOAT,
      totalCapacity: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      currentlyOccupied: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'ParkingLot',
      hooks: {
        afterCreate: async (parkingLot) => {
          const Block = require('./block')(sequelize, DataTypes);
          console.log(
            'Data I have to send to create entry in Block Table',
            parkingLot.dataValues,
          );
          const data = parkingLot.dataValues;
          await Block.create({
            pId: data.id,
            isSlotAvailable: 1,
            currentlyOccupied: data.currentlyOccupied,
            totalCapacity: data.totalCapacity,
          });
        },
      },
    },
  );
  return ParkingLot;
};
