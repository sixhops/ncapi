const express = require('express');
const router = express.Router();
const db = require('../models');

router.get('/game/new', (req, res) => {
  // Generate game name
  var now = new Date();
  var name = now.getFullYear() +
              now.getMonth() +
              now.getDate() +
              now.getHours() +
              now.getMinutes() +
              now.getSeconds();
  // Create a new game
  db.game.create({
    status: 1,
    name: name
  }).then(game => {
    res.json({msg: 'You dun made a game!', name: name});
  });
});

router.get('/game/:name', (req, res) => {
  // Fetch game with provided name
  db.game.findOne({
    where: {
      name: req.params.name
    }
  }).then(game => {
    res.json({game});
  })
});

router.post('/game/:name/placeships', (req, res) => {
  // Post locations of ships for human player
  let ships = req.body;
  // validate ship positions
  for (let ship in ships) {
    console.log(`${ship} is at ${ships[ship]}`);
    switch(ship) {
      case 'c':
        // Carrier 5
        let locationString = ships[ship];
        let re = /\D\d+/g; // Match 1 letter followed by 1+ numbers
        let locations = locationString.match(re);
        console.log(locations);

        break;
      case 'b':
        // Battleship 4
        break;
      case 'd':
        // Destroyer 3
        break;
      case 's':
        // Submarine 3
        break;
      case 'p':
        // Patrol boat 2
        break;
      default:
        console.log("There ain't dat ship!")
    }
  }
  // create ship
  // create locations for ship
});

router.post('/game/:name/shoot', (req, res) => {
  // Fire at a location for the human player
});

module.exports = router;
