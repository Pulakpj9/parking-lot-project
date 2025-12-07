'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Billing extends Model {
    static associate(models) {
      // define association here
    }
  }
  Billing.init(
    {
      numberPlate: DataTypes.STRING,
      parkingLotId: DataTypes.INTEGER,
      entryTime: {
        type: DataTypes.DATE,
        defaultValue: new Date(),
      },
      exitTime: DataTypes.DATE,
      bill: {
        type: DataTypes.FLOAT,
        defaultValue: 0,
      },
    },
    {
      sequelize,
      modelName: 'Billing',
    },
  );
  return Billing;
};
