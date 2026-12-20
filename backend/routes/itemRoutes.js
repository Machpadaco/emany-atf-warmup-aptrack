const express = require("express");
const router = express.Router();
const { createItem, getItems, updateItem, toggleItem, deleteItem } = require("../controllers/itemController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.post("/:listId", createItem);
router.get("/list/:listId", getItems);
router.put("/:id", updateItem);
router.patch("/:id/toggle", toggleItem);
router.delete("/:id", deleteItem);

module.exports = router;