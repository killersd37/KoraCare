'use strict';
const {
  Model
} = require('sequelize');
const { encrypt, decrypt } = require('../utils/encryption');

module.exports = (sequelize, DataTypes) => {
  class Beneficiary extends Model {
    static associate(models) {
      Beneficiary.hasMany(models.AidRecord, {
        foreignKey: 'beneficiaryId',
        as: 'aidRecords'
      });
    }
  }
  Beneficiary.init({
    firstName: DataTypes.STRING,
    lastName: DataTypes.STRING,
    dateOfBirth: DataTypes.DATE,
    gender: DataTypes.STRING,
    address: {
      type: DataTypes.STRING,
      get() {
        const rawValue = this.getDataValue('address');
        return rawValue ? decrypt(rawValue) : null;
      },
      set(value) {
        this.setDataValue('address', encrypt(value));
      }
    },
    phone: DataTypes.STRING,
    nationalId: {
      type: DataTypes.STRING,
      unique: true,
      get() {
        const rawValue = this.getDataValue('nationalId');
        return rawValue ? decrypt(rawValue) : null;
      },
      set(value) {
        this.setDataValue('nationalId', encrypt(value));
      }
    },
    photoUrl: DataTypes.STRING,
    uniqueId: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Beneficiary',
  });
  return Beneficiary;
};