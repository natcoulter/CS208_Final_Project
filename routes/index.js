var express = require('express');
var router = express.Router();

/* route to home page */
router.get('/', function(req, res) {
  res.render('index', {pageTitle: 'Downtown Donuts', activePage: 'home'});
});

/* route to menu page */
router.get('/menu', function(req, res) {
  res.render('menu', {pageTitle: 'Menu', activePage: 'menu'});
});

/* route to about page */
router.get('/about', function(req, res) {
  res.render('about', {pageTitle: 'About', activePage: 'about'});
});

/* route to comment page */
router.get('/comment', function(req, res) {
  res.render('comment', {pageTitle: 'Comment', activePage: 'comment'});
});

module.exports = router;
