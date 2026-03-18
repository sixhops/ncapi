'use strict';
module.exports = (sequelize, DataTypes) => {
  const ship = sequelize.define('ship', {
    playerId: DataTypes.INTEGER,
    shipId: DataTypes.INTEGER,
    gameId: DataTypes.INTEGER
  }, {});
  ship.associate = function(models) {
    // associations can be defined here
    models.ship.belongsTo(models.game);
    models.ship.hasMany(models.location);
    models.ship.hasOne(models.shipType);
  };
  return ship;
};