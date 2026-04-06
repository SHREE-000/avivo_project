const express = require("express");
const router = express.Router();
const { getUsers, getUserById } = require("../controllers/usersController");

// GET /users        — full list with optional ?search=&limit=&skip=
router.get("/", getUsers);

// GET /users/:id    — single user
router.get("/:id", getUserById);

module.exports = router;
