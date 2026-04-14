const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');
const validateMiddleware = require('../middlewares/validate.middleware');
const asyncHandler = require('../utils/asyncHandler');
const auth = require('../middlewares/auth.middleware');


router.get('/', asyncHandler(userController.getAllUser));
router.post('/login', asyncHandler(userController.loginUser));
router.post('/', auth , validateMiddleware, asyncHandler(userController.createUser));

module.exports = router;
