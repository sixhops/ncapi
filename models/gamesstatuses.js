'use strict';
module.exports = (sequelize, DataTypes) => {
  const gamesStatuses = sequelize.define('gamesStatuses', {
    gameId: DataTypes.INTEGER,
    statusId: DataTypes.INTEGER
  }, {});
  gamesStatuses.associate = function(models) {
    // associations can be defined here
  };
  return gamesStatuses;
};