const List = require("../models/List");
const Item = require("../models/Item");

// POST /api/lists
const createList = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "List title is required" });
    }

    const list = await List.create({
      title: title.trim(),
      description: description ? description.trim() : "",
      owner: req.user._id
    });

    res.status(201).json({
      ...list.toObject(),
      totalItems: 0,
      openItems: 0,
      doneItems: 0
    });
  } catch (error) {
    res.status(500).json({ message: "Server error creating list" });
  }
};

// GET /api/lists
const getLists = async (req, res) => {
  try {
    const lists = await List.find({ owner: req.user._id }).sort({ createdAt: -1 });

    const listsWithCounts = await Promise.all(
      lists.map(async (list) => {
        const totalItems = await Item.countDocuments({ list: list._id, owner: req.user._id });
        const doneItems = await Item.countDocuments({ list: list._id, owner: req.user._id, isDone: true });
        return {
          ...list.toObject(),
          totalItems,
          doneItems,
          openItems: totalItems - doneItems
        };
      })
    );

    res.json(listsWithCounts);
  } catch (error) {
    res.status(500).json({ message: "Server error fetching lists" });
  }
};

// GET /api/lists/:id
const getListById = async (req, res) => {
  try {
    const list = await List.findOne({ _id: req.params.id, owner: req.user._id });

    if (!list) {
      return res.status(404).json({ message: "List not found" });
    }

    const items = await Item.find({ list: list._id, owner: req.user._id }).sort({ createdAt: 1 });
    const doneItems = items.filter((item) => item.isDone).length;

    res.json({
      ...list.toObject(),
      items,
      totalItems: items.length,
      doneItems,
      openItems: items.length - doneItems
    });
  } catch (error) {
    res.status(500).json({ message: "Server error fetching list" });
  }
};

// PUT /api/lists/:id
const updateList = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: "List title is required" });
    }

    const list = await List.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { title: title.trim(), description: description ? description.trim() : "" },
      { new: true, runValidators: true }
    );

    if (!list) {
      return res.status(404).json({ message: "List not found" });
    }

    res.json(list);
  } catch (error) {
    res.status(500).json({ message: "Server error updating list" });
  }
};

// DELETE /api/lists/:id
const deleteList = async (req, res) => {
  try {
    const list = await List.findOne({ _id: req.params.id, owner: req.user._id });

    if (!list) {
      return res.status(404).json({ message: "List not found" });
    }

    await Item.deleteMany({ list: list._id, owner: req.user._id });
    await list.deleteOne();

    res.json({ message: "List and its items deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error deleting list" });
  }
};

module.exports = { createList, getLists, getListById, updateList, deleteList };