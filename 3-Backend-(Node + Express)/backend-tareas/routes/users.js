const express = require('express');
const router = express.Router();

const {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

// CRUD
router.get('/', getUsers); // READ
router.post('/', createUser); // CREATE
router.put('/:id', updateUser); // UPDATE
router.delete('/:id', deleteUser); // DELETE

module.exports = router;
