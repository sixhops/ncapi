'use strict';
module.exports = (sequelize, DataTypes) => {
  const shot = sequelize.define('shot', {
    playerId: DataTypes.INTEGER,
    gridIndex: DataTypes.INTEGER,
    gameId: DataTypes.INTEGER
  }, {});
  shot.associate = function(models) {
    // associations can be defined here
    models.shot.belongsTo(models.game);
  };
  return shot;
};