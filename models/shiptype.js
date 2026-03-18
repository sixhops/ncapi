'use strict';
module.exports = (sequelize, DataTypes) => {
  const shipType = sequelize.define('shipType', {
    name: DataTypes.STRING
  }, {});
  shipType.associate = function(models) {
    // associations can be defined here
    models.shipType.belongsTo(models.ship);
  };
  return shipType;
};