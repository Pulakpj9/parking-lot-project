'use strict';
const { Model } = require('sequelize');
const currentFloorDetailsForBID = {};
module.exports = (sequelize, DataTypes) => {
  class Floor extends Model {
    static associate(models) {
      this.belongsTo(models.Block, {
        foreignKey: 'bId',
      });
      this.hasMany(models.Car, {
        foreignKey: 'fId',
      });
      this.hasMany(models.Car, {
        foreignKey: 'fId',
      });
    }
  }

  Floor.init(
    {
      bId: DataTypes.INTEGER,
      floorNumber: {
        type: DataTypes.INTEGER,
        defaultValue: 1,
      },
      currentOccupied: DataTypes.INTEGER,
      totalCapacity: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: 'Floor',
      hooks: {
        beforeCreate: async (floor) => {
          if (floor.bId in currentFloorDetailsForBID) {
            currentFloorDetailsForBID[floor.bId] += 1;
            floor['floorNumber'] = currentFloorDetailsForBID[floor.bId];
          } else {
            currentFloorDetailsForBID[floor.bId] = 1;
          }
        },
      },
    },
  );
  return Floor;
};
