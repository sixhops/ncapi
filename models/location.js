'use strict';
module.exports = (sequelize, DataTypes) => {
  const location = sequelize.define('location', {
    gridIndex: DataTypes.INTEGER,
    hit: DataTypes.BOOLEAN
  }, {});
  location.associate = function(models) {
    // associations can be defined here
    models.location.belongsTo(models.ship);
  };
  return location;
};