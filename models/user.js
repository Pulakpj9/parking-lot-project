'use strict';
import { hash } from 'bcrypt';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      this.belongsToMany(models.Role, {
        through: models.User_Role,
        as: 'roles',
      });

      this.belongsToMany(models.Role, {
        through: 'User_Role',
        foreignKey: 'userId',
      });

      this.hasMany(models.Address, {
        foreignKey: 'userId',
      });
    }
  }
  User.init(
    {
      fullName: DataTypes.STRING,
      email: DataTypes.STRING,
      password: {
        type: DataTypes.STRING,
        set: async function (value) {
          const hashedPassword = await hash(value, 10);
          console.log('value', value);
          console.log('hashvalue', hashedPassword);
          this.setDataValue('password', hashedPassword);
        },
      },
      phone: DataTypes.STRING,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: 'User',
    },
  );

  return User;
};
