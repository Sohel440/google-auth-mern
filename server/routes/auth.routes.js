const express = require('express');
const { googleLogin } = require('../controllers/user.controller');
const Router = express.Router();


Router.get("/google", googleLogin);

module.exports = Router;