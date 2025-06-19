const express = require("express");
const {
  updateWishlist,
  getWishlist,
  removeFromWishlist,
} = require("../controllers/wishlistController");
const router = express.Router();

router.post("/", updateWishlist);
router.get("/:userId", getWishlist);
router.delete("/:userId/:plotId", removeFromWishlist);

module.exports = router;
