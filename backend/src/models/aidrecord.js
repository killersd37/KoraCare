'use strict';
const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class AidRecord extends Model {
    static associate(models) {
      AidRecord.belongsTo(models.Beneficiary, {
        foreignKey: 'beneficiaryId',
        as: 'beneficiary'
      });
    }
  }
  AidRecord.init({
    beneficiaryId: DataTypes.INTEGER,
    type: DataTypes.STRING,
    amount: DataTypes.DECIMAL,
    date: DataTypes.DATE,
    notes: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'AidRecord',
  });
  return AidRecord;
};