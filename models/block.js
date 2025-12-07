'use strict';
const { Model } = require('sequelize');
const currentBlockDetailsForPID = {};

const alphaDict = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];

module.exports = (sequelize, DataTypes) => {
  class Block extends Model {
    static associate(models) {
      this.hasMany(models.Floor, {
        foreignKey: 'bId',
      });

      this.belongsTo(models.ParkingLot, {
        foreignKey: 'pId',
      });
    }
  }

  Block.init(
    {
      pId: DataTypes.INTEGER,
      blockName: {
        type: DataTypes.STRING,
        defaultValue: 'Block-A',
      },
      isSlotAvailable: DataTypes.BOOLEAN,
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
      modelName: 'Block',
      hooks: {
        beforeCreate: async (block) => {
          console.log(
            'Inside beforeCreate Hook Block : ',
            currentBlockDetailsForPID,
          );

          if (block.pId in currentBlockDetailsForPID) {
            currentBlockDetailsForPID[block.pId] += 1;
            if (currentBlockDetailsForPID[block.pId] > 26) {
              throw new Error('A parkingLot cannot have more than 26 blocks');
            }
            block['blockName'] =
              'Block-' + alphaDict[currentBlockDetailsForPID[block.pId] - 1];
          } else {
            currentBlockDetailsForPID[block.pId] = 1;
          }
        },
        afterCreate: async (block) => {
          const Floor = require('./floor')(sequelize, DataTypes);
          const ParkingLot = require('./parkinglot')(sequelize, DataTypes);
          const data = block.dataValues;
          await Floor.create({
            bId: data.id,
            currentOccupied: data.currentlyOccupied,
            totalCapacity: data.totalCapacity,
          });
        },
      },
    },
  );
  return Block;
};
