const express = require("express");
const {
  getUserById,
  createUser,
  checkUser,
} = require("../controllers/userController");
const router = express.Router();

router.get("/:identifier", getUserById);
router.post("/", createUser);
router.get("/check/:email", checkUser);

module.exports = router;
