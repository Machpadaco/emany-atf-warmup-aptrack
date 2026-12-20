const Item = require("../models/Item");
const List = require("../models/List");

// POST /api/items/:listId
const createItem = async (req, res) => {
  try {
    const { title, notes } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Item title is required" });
    }

    const list = await List.findOne({ _id: req.params.listId, owner: req.user._id });
    if (!list) return res.status(404).json({ message: "List not found" });

    const item = await Item.create({
      title: title.trim(),
      notes: notes ? notes.trim() : "",
      list: list._id,
      owner: req.user._id
    });

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error creating item" });
  }
};

// GET /api/items/list/:listId
const getItems = async (req, res) => {
  try {
    const list = await List.findOne({ _id: req.params.listId, owner: req.user._id });
    if (!list) return res.status(404).json({ message: "List not found" });

    const items = await Item.find({ list: list._id, owner: req.user._id }).sort({ createdAt: 1 });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching items" });
  }
};

// PUT /api/items/:id
const updateItem = async (req, res) => {
  try {
    const { title, notes, isDone } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ message: "Item title is required" });
    }

    const item = await Item.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { title: title.trim(), notes: notes ? notes.trim() : "", isDone: Boolean(isDone) },
      { new: true, runValidators: true }
    );

    if (!item) return res.status(404).json({ message: "Item not found" });
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error updating item" });
  }
};

// PATCH /api/items/:id/toggle
const toggleItem = async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user._id });
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.isDone = !item.isDone;
    await item.save();
    res.json(item);
  } catch (error) {
    res.status(500).json({ message: "Server error updating item status" });
  }
};

// DELETE /api/items/:id
const deleteItem = async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, owner: req.user._id });
    if (!item) return res.status(404).json({ message: "Item not found" });

    await item.deleteOne();
    res.json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error deleting item" });
  }
};

module.exports = { createItem, getItems, updateItem, toggleItem, deleteItem };