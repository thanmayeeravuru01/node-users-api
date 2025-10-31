const userModel = require("../models/userModel");

// GET /users
function getUsers(req, res) {
  const users = userModel.getAllUsers();
  res.json(users);
}

// POST /users
function createUser(req, res) {
  const { name, email } = req.body;

  // Basic validation
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }

  const newUser = userModel.createUser({ name, email });
  res.status(201).json(newUser);
}

// PUT /users/:id
function updateUser(req, res) {
  const id = parseInt(req.params.id);
  const { name, email } = req.body;

  const updatedUser = userModel.updateUser(id, { name, email });
  if (!updatedUser) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(updatedUser);
}

// DELETE /users/:id
function deleteUser(req, res) {
  const id = parseInt(req.params.id);
  const success = userModel.deleteUser(id);

  if (!success) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json({ message: "User deleted successfully" });
}

module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
};
