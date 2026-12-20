const express = require("express");
const router = express.Router();
const {
  createList,
  getLists,
  getListById,
  updateList,
  deleteList
} = require("../controllers/listController");
const { protect } = require("../middleware/auth");

router.use(protect);

router.route("/")
  .post(createList)
  .get(getLists);

router.route("/:id")
  .get(getListById)
  .put(updateList)
  .delete(deleteList);

module.exports = router;