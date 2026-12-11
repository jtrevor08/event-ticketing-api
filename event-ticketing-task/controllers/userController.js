const { db, nextId } = require("../data/store");

function checkUser(body) {
  if (!body || typeof body.name !== "string" || body.name.trim() === "") {
    return "name is required";
  }
  if (typeof body.email !== "string" || body.email.trim() === "") {
    return "email is required";
  }
  if (!body.email.includes("@")) {
    return "email is not valid";
  }
  return null;
}

function getAllUsers(req, res) {
  res.send(200, db.users);
}

function getUser(req, res) {
  const user = db.users.find((u) => u.id === req.params.id);
  if (!user) {
    return res.send(404, { error: "User not found" });
  }
  res.send(200, user);
}

function createUser(req, res) {
  const problem = checkUser(req.body);
  if (problem) {
    return res.send(400, { error: problem });
  }
  const newUser = {
    id: nextId(db.users),
    name: req.body.name.trim(),
    email: req.body.email.trim(),
  };
  db.users.push(newUser);
  res.send(201, newUser);
}

function updateUser(req, res) {
  const user = db.users.find((u) => u.id === req.params.id);
  if (!user) {
    return res.send(404, { error: "User not found" });
  }
  const problem = checkUser(req.body);
  if (problem) {
    return res.send(400, { error: problem });
  }
  user.name = req.body.name.trim();
  user.email = req.body.email.trim();
  res.send(200, user);
}

function deleteUser(req, res) {
  const index = db.users.findIndex((u) => u.id === req.params.id);
  if (index === -1) {
    return res.send(404, { error: "User not found" });
  }
  const removed = db.users.splice(index, 1)[0];
  res.send(200, { message: "User deleted", user: removed });
}

module.exports = { getAllUsers, getUser, createUser, updateUser, deleteUser };
