'use strict';
module.exports = (sequelize, DataTypes) => {
  const game = sequelize.define('game', {
    status: DataTypes.INTEGER,
    name: DataTypes.STRING
  }, {});
  game.associate = function(models) {
    // associations can be defined here
    models.game.hasMany(models.shot);
    models.game.hasMany(models.ship);
    // models.game.hasOne(models.status);
    models.game.belongsToMany(models.status, { through: 'gamesStatuses' });
  };
  return game;
};