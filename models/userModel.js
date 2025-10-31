const fs = require("fs");
const path = require("path");

const DATA_PATH = path.join(__dirname, "..", "data", "users.json");

function readData() {
  try {
    const data = fs.readFileSync(DATA_PATH, "utf8");
    return JSON.parse(data || "[]");
  } catch (err) {
    if (err.code === "ENOENT") {
      fs.writeFileSync(DATA_PATH, "[]", "utf8");
      return [];
    }
    throw err;
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2), "utf8");
}

function getAllUsers() {
  return readData();
}

function getUserById(id) {
  const users = readData();
  return users.find((u) => u.id === id);
}

function createUser(user) {
  const users = readData();
  const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
  const newUser = { id: nextId, ...user };
  users.push(newUser);
  writeData(users);
  return newUser;
}

function updateUser(id, updates) {
  const users = readData();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;
  users[index] = { ...users[index], ...updates, id };
  writeData(users);
  return users[index];
}

function deleteUser(id) {
  const users = readData();
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return false;
  users.splice(index, 1);
  writeData(users);
  return true;
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
