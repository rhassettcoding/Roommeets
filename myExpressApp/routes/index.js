var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Hatred' });
});

router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Log in' });
});

let Profiledictionary = new Object();
//Future pyut this into dictionary
router.post('/log_in', function(req, res, next) {
  res.send("Name: " + req.body.username)
  dictionary[req.body.username] = req.body.password;
  displayDict();
  console.log("GotName")
});

//Replace with database interaction function.
function displayDict(){
  console.log(dictionary);
}


router.get('/signup', function(req, res, next) {
  res.render('signup', { title: 'Sign Up' });
});

router.get('/profile', function(req, res, next) {
  res.render('profile', { title: 'Profile' });
});

router.get('/roster', function(req, res, next) {
  res.render('roster', { title: 'Roster' });
});

router.get('/settings', function(req, res, next) {
  res.render('settings', { title: 'Settings' });
});

module.exports = router;
